const appendixText=[{"id":"A","title":"How Much Air Is Left?","html":"<p>Density tells us how much air the wing meets. Pressure tells us the weight of the whole column still overhead. Both come from the <em>U.S. Standard Atmosphere</em>.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"18\">[18]</a></sup></p>\n<table>\n<thead>\n<tr>\n<th>Altitude (km)</th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ρ</mi></mrow><annotation encoding=\"application/x-tex\">\\rho</annotation></semantics></math></span> (kg/m³)</th>\n<th>% of sea-level density</th>\n<th>Cumulative mass above (%)</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>0 (sea level)</td>\n<td>1.225</td>\n<td>100%</td>\n<td>100%</td>\n</tr>\n<tr>\n<td>10</td>\n<td>0.414</td>\n<td>33.8%</td>\n<td>~26%</td>\n</tr>\n<tr>\n<td>20</td>\n<td>0.089</td>\n<td>7.3%</td>\n<td>~5.5%</td>\n</tr>\n<tr>\n<td>25</td>\n<td>0.039</td>\n<td>3.2%</td>\n<td>~2.5%</td>\n</tr>\n<tr>\n<td>30</td>\n<td>0.018</td>\n<td>1.5%</td>\n<td>~1.2%</td>\n</tr>\n</tbody></table>\n<p>About 94.5% of the mass of the atmosphere lies below 20 km and 97.5% below 25 km. A simple approximation is <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>P</mi><mo stretchy=\"false\">(</mo><mi>h</mi><mo stretchy=\"false\">)</mo><mo>=</mo><msub><mi>P</mi><mn>0</mn></msub><mtext> </mtext><msup><mi>e</mi><mrow><mo>−</mo><mi>h</mi><mi mathvariant=\"normal\">/</mi><mi>H</mi></mrow></msup></mrow><annotation encoding=\"application/x-tex\">P(h) = P_0 \\, e^{-h/H}</annotation></semantics></math></span>, where <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>P</mi><mn>0</mn></msub></mrow><annotation encoding=\"application/x-tex\">P_0</annotation></semantics></math></span> is sea-level pressure and <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>H</mi></mrow><annotation encoding=\"application/x-tex\">H</annotation></semantics></math></span> the scale height. The table uses the standard atmosphere, since <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>H</mi></mrow><annotation encoding=\"application/x-tex\">H</annotation></semantics></math></span> varies with temperature.</p>\n<p>What the vehicle feels also depends on its speed <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">v</annotation></semantics></math></span>. In air of density <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ρ</mi></mrow><annotation encoding=\"application/x-tex\">\\rho</annotation></semantics></math></span>, the dynamic pressure is <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>q</mi><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mi>ρ</mi><msup><mi>v</mi><mn>2</mn></msup></mrow><annotation encoding=\"application/x-tex\">q = \\tfrac{1}{2}\\rho v^2</annotation></semantics></math></span>.</p>\n<table>\n<thead>\n<tr>\n<th>Exit altitude</th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ρ</mi></mrow><annotation encoding=\"application/x-tex\">\\rho</annotation></semantics></math></span> (kg/m³)</th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">v</annotation></semantics></math></span> = 2.5 km/s</th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">v</annotation></semantics></math></span> = 3.0 km/s</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>20 km</td>\n<td>0.089</td>\n<td>278 kPa</td>\n<td>401 kPa</td>\n</tr>\n<tr>\n<td>25 km</td>\n<td>0.039</td>\n<td>122 kPa</td>\n<td>176 kPa</td>\n</tr>\n<tr>\n<td>30 km</td>\n<td>0.018</td>\n<td>56 kPa</td>\n<td>81 kPa</td>\n</tr>\n</tbody></table>\n<p>At 20 km, the passenger flight at 700 m/s meets about 22 kPa, below a typical rocket&#39;s 30–40 kPa maximum. Fast cargo meets 401 kPa. The same air that gives the wing purchase also loads it. C2 estimates the turn and C3 the price the structure pays.</p>"},{"id":"B","title":"Where the Speed Goes","html":"<p>Consider a flight to a circular orbit 200 km above Earth. The values below are an illustrative budget. The actual losses depend on the flight path.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"1\">[1]</a></sup> I use 9.2 km/s as the round comparison case throughout.</p>\n<table>\n<thead>\n<tr>\n<th>Component</th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">\\Delta v</annotation></semantics></math></span> (km/s)</th>\n<th>Notes</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Ideal surface-to-orbit</td>\n<td>8.03</td>\n<td>7.97 onto an ellipse grazing Earth, then 0.06 to circularise</td>\n</tr>\n<tr>\n<td>Earth rotation credit</td>\n<td>−0.41</td>\n<td>At 28.5° latitude (Cape Canaveral class)</td>\n</tr>\n<tr>\n<td>Gravity loss</td>\n<td>+1.10</td>\n<td>Propellant spent fighting gravity during ascent</td>\n</tr>\n<tr>\n<td>Drag loss</td>\n<td>+0.50</td>\n<td>Propellant spent overcoming aerodynamic drag</td>\n</tr>\n<tr>\n<td>Steering loss</td>\n<td>+0.10</td>\n<td>Trajectory shaping and guidance corrections</td>\n</tr>\n<tr>\n<td><strong>Total rocket <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">\\Delta v</annotation></semantics></math></span></strong></td>\n<td><strong>9.32</strong></td>\n<td></td>\n</tr>\n</tbody></table>\n<p>Earth&#39;s gravitational parameter <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>μ</mi></mrow><annotation encoding=\"application/x-tex\">\\mu</annotation></semantics></math></span> and radius <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>R</mi><mi>E</mi></msub></mrow><annotation encoding=\"application/x-tex\">R_E</annotation></semantics></math></span> give the circular speed at altitude <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>h</mi></mrow><annotation encoding=\"application/x-tex\">h</annotation></semantics></math></span>, <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>v</mi><mrow><mi>c</mi><mi>i</mi><mi>r</mi><mi>c</mi></mrow></msub><mo>=</mo><msqrt><mrow><mi>μ</mi><mi mathvariant=\"normal\">/</mi><mo stretchy=\"false\">(</mo><msub><mi>R</mi><mi>E</mi></msub><mo>+</mo><mi>h</mi><mo stretchy=\"false\">)</mo></mrow></msqrt><mo>≈</mo><mn>7.79</mn></mrow><annotation encoding=\"application/x-tex\">v_{circ} = \\sqrt{\\mu / (R_E + h)} \\approx 7.79</annotation></semantics></math></span> km/s at 200 km.</p>\n<p><strong>What Meridian takes on.</strong> Give cargo a 1.5 km/s allowance for the climb and a further 500 m/s for the bank. That leaves the engine 7.2 km/s. Give the slower passenger flight 1.3 km/s for the climb and about 100 m/s for the bank. That leaves 7.8 km/s (<a href=\"#\" data-ref=\"C2\">Appendix C2</a>).</p>\n<p>These are assumptions about the whole flight. A powered trajectory has to show what is left of the vertical speed after the turn and how much the stage loses to gravity and drag. Counting the lift impulse alone gives too much credit to the wing.</p>\n<p>How much does height alone change the circular speed? Even at 30 km the difference is small. With distances in kilometres,</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><msub><mi>v</mi><mrow><mi>a</mi><mi>l</mi><mi>t</mi></mrow></msub><mo>=</mo><msub><mi>v</mi><mrow><mi>c</mi><mi>i</mi><mi>r</mi><mi>c</mi></mrow></msub><mo stretchy=\"false\">(</mo><mn>0</mn><mo stretchy=\"false\">)</mo><mo>−</mo><msub><mi>v</mi><mrow><mi>c</mi><mi>i</mi><mi>r</mi><mi>c</mi></mrow></msub><mo stretchy=\"false\">(</mo><mn>30</mn><mtext> km</mtext><mo stretchy=\"false\">)</mo><mo>=</mo><msqrt><mfrac><mi>μ</mi><msub><mi>R</mi><mi>E</mi></msub></mfrac></msqrt><mo>−</mo><msqrt><mfrac><mi>μ</mi><mrow><msub><mi>R</mi><mi>E</mi></msub><mo>+</mo><mn>30</mn></mrow></mfrac></msqrt><mo>≈</mo><mn>19</mn><mtext> m/s</mtext></mrow><annotation encoding=\"application/x-tex\">\\Delta v_{alt} = v_{circ}(0) - v_{circ}(30\\text{ km}) = \\sqrt{\\frac{\\mu}{R_E}} - \\sqrt{\\frac{\\mu}{R_E + 30}} \\approx 19 \\text{ m/s}</annotation></semantics></math></span></p>\n<p>Compare those 19 m/s with the 1,500 m/s attributed to the climb.</p>"},{"id":"C","title":"Ballistic Arc and Burn Window","html":"<p>If the engine never lit, how long would the stage have above the exit? Ignore air and treat gravity as constant for a first estimate. The intended flight starts turning almost at once.</p>\n<p>Starting at altitude <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>h</mi><mn>0</mn></msub></mrow><annotation encoding=\"application/x-tex\">h_0</annotation></semantics></math></span> with vertical speed <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>v</mi><mn>0</mn></msub></mrow><annotation encoding=\"application/x-tex\">v_0</annotation></semantics></math></span>, the vehicle gains an additional height</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><mi>h</mi><mo>=</mo><mfrac><msubsup><mi>v</mi><mn>0</mn><mn>2</mn></msubsup><mrow><mn>2</mn><mi>g</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\Delta h = \\frac{v_0^2}{2g}</annotation></semantics></math></span></p>\n<p>where <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mo>≈</mo><mn>9.8</mn></mrow><annotation encoding=\"application/x-tex\">g \\approx 9.8</annotation></semantics></math></span> m/s² at 20 km (negligibly less than surface <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>g</mi><mn>0</mn></msub></mrow><annotation encoding=\"application/x-tex\">g_0</annotation></semantics></math></span>).</p>\n<table>\n<thead>\n<tr>\n<th>Exit altitude</th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>v</mi><mn>0</mn></msub></mrow><annotation encoding=\"application/x-tex\">v_0</annotation></semantics></math></span> (km/s)</th>\n<th>Additional height</th>\n<th>Apogee altitude</th>\n<th>Time to apogee</th>\n<th>Total time above exit</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>20 km</td>\n<td>0.7 (human)</td>\n<td>25 km</td>\n<td>45 km</td>\n<td>71 s (1.2 min)</td>\n<td>~2.4 min</td>\n</tr>\n<tr>\n<td>20 km</td>\n<td>2.5</td>\n<td>319 km</td>\n<td>339 km</td>\n<td>255 s (4.3 min)</td>\n<td>~9 min</td>\n</tr>\n<tr>\n<td>20 km</td>\n<td>3.0 (cargo)</td>\n<td>459 km</td>\n<td>479 km</td>\n<td>306 s (5.1 min)</td>\n<td>~10 min</td>\n</tr>\n<tr>\n<td>25 km</td>\n<td>3.0</td>\n<td>459 km</td>\n<td>484 km</td>\n<td>306 s (5.1 min)</td>\n<td>~10 min</td>\n</tr>\n<tr>\n<td>30 km</td>\n<td>3.0</td>\n<td>459 km</td>\n<td>489 km</td>\n<td>306 s (5.1 min)</td>\n<td>~10 min</td>\n</tr>\n</tbody></table>\n<p>Cargo has roughly ten minutes above the exit in this approximation. Supplying 7.2 km/s in a five-minute burn requires an average acceleration of <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mover accent=\"true\"><mi>a</mi><mo>ˉ</mo></mover><mo>=</mo><mn>7200</mn><mi mathvariant=\"normal\">/</mi><mn>300</mn><mo>=</mo><mn>24</mn></mrow><annotation encoding=\"application/x-tex\">\\bar{a} = 7200 / 300 = 24</annotation></semantics></math></span> m/s², about 2.4 g.</p>\n<p>The passenger case is harder. The opening ride assumes roughly eleven seconds of banking, then a seven-minute burn from 0.9 to 5 g. The unpowered arc gives only 2.4 minutes. Lift, thrust and the growing horizontal speed must keep the vehicle aloft for the rest of the climb. Establishing that trajectory remains an open question. See <a href=\"#\" data-ref=\"E\">Appendix E</a>. At constant thrust and exhaust speed, burning the passenger propellant in 420 seconds gives 0.91 g at ignition and 5.02 g at cutoff, before gravity and drag.</p>"},{"id":"C2","title":"How Far Can a Wing Turn the Climb?","html":"<p>The wing has only a few seconds in useful air. How much sideways speed can it gain before the air thins? The cargo case starts at 3 km/s and assumes it needs some 500–700 m/s of vertical speed in reserve.</p>\n<p><strong>Closed-form solution.</strong> Air density falls exponentially with altitude: <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ρ</mi><mo stretchy=\"false\">(</mo><mi>h</mi><mo stretchy=\"false\">)</mo><mo>=</mo><msub><mi>ρ</mi><mn>0</mn></msub><mtext> </mtext><msup><mi>e</mi><mrow><mo>−</mo><mo stretchy=\"false\">(</mo><mi>h</mi><mo>−</mo><msub><mi>h</mi><mn>0</mn></msub><mo stretchy=\"false\">)</mo><mi mathvariant=\"normal\">/</mi><mi>H</mi></mrow></msup></mrow><annotation encoding=\"application/x-tex\">\\rho(h) = \\rho_0 \\, e^{-(h - h_0)/H}</annotation></semantics></math></span> where <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>H</mi><mo>≈</mo><mn>7.5</mn></mrow><annotation encoding=\"application/x-tex\">H \\approx 7.5</annotation></semantics></math></span> km is the scale height. For a vehicle climbing at velocity <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>v</mi><mn>0</mn></msub></mrow><annotation encoding=\"application/x-tex\">v_0</annotation></semantics></math></span>, altitude increases as <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>h</mi><mo stretchy=\"false\">(</mo><mi>t</mi><mo stretchy=\"false\">)</mo><mo>≈</mo><msub><mi>h</mi><mn>0</mn></msub><mo>+</mo><msub><mi>v</mi><mn>0</mn></msub><mi>t</mi></mrow><annotation encoding=\"application/x-tex\">h(t) \\approx h_0 + v_0 t</annotation></semantics></math></span>, so <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ρ</mi><mo stretchy=\"false\">(</mo><mi>t</mi><mo stretchy=\"false\">)</mo><mo>=</mo><msub><mi>ρ</mi><mn>0</mn></msub><mtext> </mtext><msup><mi>e</mi><mrow><mo>−</mo><msub><mi>v</mi><mn>0</mn></msub><mi>t</mi><mi mathvariant=\"normal\">/</mi><mi>H</mi></mrow></msup></mrow><annotation encoding=\"application/x-tex\">\\rho(t) = \\rho_0 \\, e^{-v_0 t / H}</annotation></semantics></math></span>.</p>\n<p>Let <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>S</mi></mrow><annotation encoding=\"application/x-tex\">S</annotation></semantics></math></span> be wing area, <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>C</mi><mi>L</mi></msub></mrow><annotation encoding=\"application/x-tex\">C_L</annotation></semantics></math></span> the lift coefficient and <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>m</mi></mrow><annotation encoding=\"application/x-tex\">m</annotation></semantics></math></span> the vehicle&#39;s mass, including propellant. The lateral acceleration due to lift is</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>a</mi><mo stretchy=\"false\">(</mo><mi>t</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mfrac><mrow><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>1</mn><mn>2</mn></mfrac></mstyle><mi>ρ</mi><mo stretchy=\"false\">(</mo><mi>t</mi><mo stretchy=\"false\">)</mo><mtext> </mtext><msubsup><mi>v</mi><mn>0</mn><mn>2</mn></msubsup><mtext> </mtext><mi>S</mi><mtext> </mtext><msub><mi>C</mi><mi>L</mi></msub></mrow><mi>m</mi></mfrac><mo>=</mo><mfrac><mrow><msub><mi>ρ</mi><mn>0</mn></msub><mtext> </mtext><msubsup><mi>v</mi><mn>0</mn><mn>2</mn></msubsup><mtext> </mtext><mi>S</mi><mtext> </mtext><msub><mi>C</mi><mi>L</mi></msub></mrow><mrow><mn>2</mn><mi>m</mi></mrow></mfrac><mtext> </mtext><msup><mi>e</mi><mrow><mo>−</mo><msub><mi>v</mi><mn>0</mn></msub><mi>t</mi><mi mathvariant=\"normal\">/</mi><mi>H</mi></mrow></msup></mrow><annotation encoding=\"application/x-tex\">a(t) = \\frac{\\tfrac{1}{2}\\rho(t) \\, v_0^2 \\, S \\, C_L}{m} = \\frac{\\rho_0 \\, v_0^2 \\, S \\, C_L}{2m} \\, e^{-v_0 t / H}</annotation></semantics></math></span></p>\n<p>Integrating over the entire climb (the exponential decay makes the integral converge):</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><menclose notation=\"box\"><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow><mi mathvariant=\"normal\">Δ</mi><msub><mi>v</mi><mtext>aero</mtext></msub><mo>=</mo><mfrac><mrow><msub><mi>ρ</mi><mn>0</mn></msub><mtext> </mtext><msub><mi>v</mi><mn>0</mn></msub><mtext> </mtext><mi>H</mi><mtext> </mtext><mi>S</mi><mtext> </mtext><msub><mi>C</mi><mi>L</mi></msub></mrow><mrow><mn>2</mn><mi>m</mi></mrow></mfrac></mrow></mstyle></mstyle></mstyle></menclose></mrow><annotation encoding=\"application/x-tex\">\\boxed{\\Delta v_{\\text{aero}} = \\frac{\\rho_0 \\, v_0 \\, H \\, S \\, C_L}{2m}}</annotation></semantics></math></span></p>\n<p>With constant speed and lift coefficient, the sideways impulse per kilogram grows in proportion to the density at exit. In this approximation, lowering the exit by <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>H</mi><mi>ln</mi><mo>⁡</mo><mn>2</mn><mo>≈</mo><mn>5</mn></mrow><annotation encoding=\"application/x-tex\">H\\ln 2 \\approx 5</annotation></semantics></math></span> km doubles the gain. It also doubles the initial load.</p>\n<p><strong>What does a larger vehicle gain?</strong> It needs a larger wing to land. The question is how much weight each square metre must carry.</p>\n<p>Let <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>W</mi><mi>L</mi></msub><mo>=</mo><msub><mi>m</mi><mtext>final</mtext></msub><mi>g</mi><mi mathvariant=\"normal\">/</mi><mi>S</mi></mrow><annotation encoding=\"application/x-tex\">W_L=m_{\\text{final}}g/S</annotation></semantics></math></span> be the wing loading just after the burn, with the cargo still aboard. An empty return will be lighter. With <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>m</mi><mtext>exit</mtext></msub><mo>=</mo><mi>R</mi><mtext> </mtext><msub><mi>m</mi><mtext>final</mtext></msub></mrow><annotation encoding=\"application/x-tex\">m_{\\text{exit}}=R\\,m_{\\text{final}}</annotation></semantics></math></span>, substitution gives</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><menclose notation=\"box\"><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow><mi mathvariant=\"normal\">Δ</mi><msub><mi>v</mi><mtext>aero</mtext></msub><mo>=</mo><mfrac><mrow><msub><mi>ρ</mi><mn>0</mn></msub><mtext> </mtext><msub><mi>v</mi><mn>0</mn></msub><mtext> </mtext><mi>H</mi><mtext> </mtext><msub><mi>C</mi><mi>L</mi></msub><mtext> </mtext><mi>g</mi></mrow><mrow><mn>2</mn><mtext> </mtext><mi>R</mi><mtext> </mtext><msub><mi>W</mi><mi>L</mi></msub></mrow></mfrac></mrow></mstyle></mstyle></mstyle></menclose></mrow><annotation encoding=\"application/x-tex\">\\boxed{\\Delta v_{\\text{aero}} = \\frac{\\rho_0 \\, v_0 \\, H \\, C_L \\, g}{2 \\, R \\, W_L}}</annotation></semantics></math></span></p>\n<p>The absolute mass cancels. Double the mass and double the wing, keeping the mass ratio and lift coefficient fixed, and the turn is the same.</p>\n<p>Take 100 t after the burn, about half of it cargo. With <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>W</mi><mi>L</mi></msub><mo>=</mo><mn>2,000</mn></mrow><annotation encoding=\"application/x-tex\">W_L = 2{,}000</annotation></semantics></math></span> N/m², the wing covers 490 m². The 7.2 km/s case in D puts 485 t at the exit. With <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>C</mi><mi>L</mi></msub><mo>=</mo><mn>0.5</mn></mrow><annotation encoding=\"application/x-tex\">C_L = 0.5</annotation></semantics></math></span> and <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>R</mi><mo>=</mo><mn>4.85</mn></mrow><annotation encoding=\"application/x-tex\">R = 4.85</annotation></semantics></math></span>, the air at 20 km gives the vehicle about half a kilometre per second sideways.</p>\n<p><strong>Sensitivity to altitude.</strong> Hold the cargo mass ratio fixed. For these estimates and the tables that follow, I use standard gravity of 9.80665 m/s² and round at the end.</p>\n<table>\n<thead>\n<tr>\n<th>Exit altitude</th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>ρ</mi><mn>0</mn></msub></mrow><annotation encoding=\"application/x-tex\">\\rho_0</annotation></semantics></math></span> (kg/m³)</th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>q</mi><mn>0</mn></msub></mrow><annotation encoding=\"application/x-tex\">q_0</annotation></semantics></math></span> (kPa)</th>\n<th>Aero <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">\\Delta v</annotation></semantics></math></span> (conservative)</th>\n<th>Aero <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">\\Delta v</annotation></semantics></math></span> (purpose-built)</th>\n<th>Peak lateral <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi></mrow><annotation encoding=\"application/x-tex\">g</annotation></semantics></math></span> (conservative)</th>\n<th>Peak lateral <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi></mrow><annotation encoding=\"application/x-tex\">g</annotation></semantics></math></span> (purpose-built)</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>15 km</td>\n<td>0.195</td>\n<td>878</td>\n<td>444 m/s</td>\n<td>1,109 m/s</td>\n<td>18.1 g</td>\n<td>45.2 g</td>\n</tr>\n<tr>\n<td>18 km</td>\n<td>0.122</td>\n<td>549</td>\n<td>278 m/s</td>\n<td>694 m/s</td>\n<td>11.3 g</td>\n<td>28.3 g</td>\n</tr>\n<tr>\n<td>20 km</td>\n<td>0.089</td>\n<td>401</td>\n<td>202 m/s</td>\n<td>506 m/s</td>\n<td>8.3 g</td>\n<td>20.6 g</td>\n</tr>\n<tr>\n<td>22 km</td>\n<td>0.065</td>\n<td>293</td>\n<td>148 m/s</td>\n<td>370 m/s</td>\n<td>6.0 g</td>\n<td>15.1 g</td>\n</tr>\n<tr>\n<td>25 km</td>\n<td>0.039</td>\n<td>176</td>\n<td>89 m/s</td>\n<td>222 m/s</td>\n<td>3.6 g</td>\n<td>9.0 g</td>\n</tr>\n<tr>\n<td>28 km</td>\n<td>0.024</td>\n<td>108</td>\n<td>55 m/s</td>\n<td>136 m/s</td>\n<td>2.2 g</td>\n<td>5.6 g</td>\n</tr>\n<tr>\n<td>30 km</td>\n<td>0.018</td>\n<td>81</td>\n<td>41 m/s</td>\n<td>102 m/s</td>\n<td>1.7 g</td>\n<td>4.2 g</td>\n</tr>\n</tbody></table>\n<p>The conservative case assumes <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>W</mi><mi>L</mi></msub><mo>=</mo><mn>3,000</mn></mrow><annotation encoding=\"application/x-tex\">W_L = 3{,}000</annotation></semantics></math></span> N/m², <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>C</mi><mi>L</mi></msub><mo>=</mo><mn>0.3</mn></mrow><annotation encoding=\"application/x-tex\">C_L = 0.3</annotation></semantics></math></span> and a lift-to-drag ratio <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>L</mi><mi mathvariant=\"normal\">/</mi><mi>D</mi><mo>=</mo><mn>2.0</mn></mrow><annotation encoding=\"application/x-tex\">L/D = 2.0</annotation></semantics></math></span>. The larger wing uses <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2,000</mn></mrow><annotation encoding=\"application/x-tex\">2{,}000</annotation></semantics></math></span> N/m², <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>C</mi><mi>L</mi></msub><mo>=</mo><mn>0.5</mn></mrow><annotation encoding=\"application/x-tex\">C_L = 0.5</annotation></semantics></math></span> and <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>L</mi><mi mathvariant=\"normal\">/</mi><mi>D</mi><mo>=</mo><mn>1.5</mn></mrow><annotation encoding=\"application/x-tex\">L/D = 1.5</annotation></semantics></math></span>. The columns extrapolate the two reference gains at 20 km. Large changes in speed or direction require a new trajectory calculation.</p>\n<p>Peak lateral <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi></mrow><annotation encoding=\"application/x-tex\">g</annotation></semantics></math></span> is the instantaneous load at exit, decaying to 37% within 2.5 seconds (<span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>H</mi><mi mathvariant=\"normal\">/</mi><msub><mi>v</mi><mn>0</mn></msub></mrow><annotation encoding=\"application/x-tex\">H/v_0</annotation></semantics></math></span>) as the vehicle climbs into thinner air. These are <em>brief</em> pulses, not sustained loads.</p>\n<p><strong>G-load constraints and optimal exit altitude.</strong> The peak lateral acceleration at exit is:</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>a</mi><mtext>peak</mtext></msub><mo>=</mo><mfrac><mrow><msub><mi>q</mi><mn>0</mn></msub><mtext> </mtext><mi>S</mi><mtext> </mtext><msub><mi>C</mi><mi>L</mi></msub></mrow><mi>m</mi></mfrac><mo>=</mo><mfrac><mrow><msub><mi>ρ</mi><mn>0</mn></msub><mtext> </mtext><msubsup><mi>v</mi><mn>0</mn><mn>2</mn></msubsup><mtext> </mtext><mi>S</mi><mtext> </mtext><msub><mi>C</mi><mi>L</mi></msub></mrow><mrow><mn>2</mn><mi>m</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">a_{\\text{peak}} = \\frac{q_0 \\, S \\, C_L}{m} = \\frac{\\rho_0 \\, v_0^2 \\, S \\, C_L}{2m}</annotation></semantics></math></span></p>\n<p>Setting this equal to a g-limit and solving for the maximum density (minimum altitude):</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>ρ</mi><mrow><mn>0</mn><mo separator=\"true\">,</mo><mtext>max</mtext></mrow></msub><mo>=</mo><mfrac><mrow><mn>2</mn><mtext> </mtext><mi>m</mi><mtext> </mtext><msub><mi>a</mi><mtext>limit</mtext></msub></mrow><mrow><msubsup><mi>v</mi><mn>0</mn><mn>2</mn></msubsup><mtext> </mtext><mi>S</mi><mtext> </mtext><msub><mi>C</mi><mi>L</mi></msub></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\rho_{0,\\text{max}} = \\frac{2 \\, m \\, a_{\\text{limit}}}{v_0^2 \\, S \\, C_L}</annotation></semantics></math></span></p>\n<table>\n<thead>\n<tr>\n<th>Payload class</th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi></mrow><annotation encoding=\"application/x-tex\">g</annotation></semantics></math></span>-limit</th>\n<th>Min exit altitude (conservative)</th>\n<th>Min exit altitude (purpose-built)</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Bulk cargo</td>\n<td>30 g</td>\n<td>~12 km</td>\n<td>~18 km</td>\n</tr>\n<tr>\n<td>Rugged cargo</td>\n<td>20 g</td>\n<td>~14 km</td>\n<td>~20 km</td>\n</tr>\n<tr>\n<td>Sensitive cargo</td>\n<td>10 g</td>\n<td>~19 km</td>\n<td>~24 km</td>\n</tr>\n<tr>\n<td>Hypothetical lower limit</td>\n<td>5–7 g</td>\n<td>~21–23 km</td>\n<td>~27–29 km</td>\n</tr>\n</tbody></table>\n<p>I interpolated the logarithm of density between rows of the table above, adding 0.414 kg/m³ at 10 km and 0.0082 at 35 km. These are approximate limits on lift alone at 3 km/s. They exclude drag and any load in the tunnel.</p>\n<p><strong>The human vehicle exits at ~700 m/s.</strong> At that speed, exit dynamic pressure is only ~22 kPa. The peak lateral g at full bank (<span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>C</mi><mi>L</mi></msub><mo>=</mo><mn>0.5</mn></mrow><annotation encoding=\"application/x-tex\">C_L = 0.5</annotation></semantics></math></span>) is:</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>a</mi><mtext>peak</mtext></msub><mo>=</mo><mfrac><mrow><msub><mi>ρ</mi><mn>0</mn></msub><mtext> </mtext><msubsup><mi>v</mi><mn>0</mn><mn>2</mn></msubsup><mtext> </mtext><msub><mi>C</mi><mi>L</mi></msub><mtext> </mtext><mi>g</mi></mrow><mrow><mn>2</mn><mtext> </mtext><mi>R</mi><mtext> </mtext><msub><mi>W</mi><mi>L</mi></msub></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>0.089</mn><mo>×</mo><mn>490,000</mn><mo>×</mo><mn>0.5</mn><mo>×</mo><mn>9.81</mn></mrow><mrow><mn>2</mn><mo>×</mo><mn>5.53</mn><mo>×</mo><mn>2,000</mn></mrow></mfrac><mo>≈</mo><mn>1.0</mn><mi>g</mi></mrow><annotation encoding=\"application/x-tex\">a_{\\text{peak}} = \\frac{\\rho_0 \\, v_0^2 \\, C_L \\, g}{2 \\, R \\, W_L} = \\frac{0.089 \\times 490{,}000 \\times 0.5 \\times 9.81}{2 \\times 5.53 \\times 2{,}000} \\approx 1.0g</annotation></semantics></math></span></p>\n<p>The same lift coefficient gives the following estimate of horizontal speed gained over the full idealised climb.</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><msub><mi>v</mi><mtext>aero</mtext></msub><mo>=</mo><mfrac><mrow><msub><mi>ρ</mi><mn>0</mn></msub><mtext> </mtext><msub><mi>v</mi><mn>0</mn></msub><mtext> </mtext><mi>H</mi><mtext> </mtext><msub><mi>C</mi><mi>L</mi></msub><mtext> </mtext><mi>g</mi></mrow><mrow><mn>2</mn><mtext> </mtext><mi>R</mi><mtext> </mtext><msub><mi>W</mi><mi>L</mi></msub></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>0.089</mn><mo>⋅</mo><mn>700</mn><mo>⋅</mo><mn>7500</mn><mo>⋅</mo><mn>0.5</mn><mo>⋅</mo><mn>9.81</mn></mrow><mrow><mn>2</mn><mo>⋅</mo><mn>5.53</mn><mo>⋅</mo><mn>2000</mn></mrow></mfrac><mo>≈</mo><mn>104</mn><mtext> m/s</mtext></mrow><annotation encoding=\"application/x-tex\">\\Delta v_{\\text{aero}} = \\frac{\\rho_0 \\, v_0 \\, H \\, C_L \\, g}{2 \\, R \\, W_L} = \\frac{0.089 \\cdot 700 \\cdot 7500 \\cdot 0.5 \\cdot 9.81}{2 \\cdot 5.53 \\cdot 2000} \\approx 104 \\text{ m/s}</annotation></semantics></math></span></p>\n<p>The wing has gained only about 66 m/s when the engine lights eleven seconds into the turn. The fraction by time <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi></mrow><annotation encoding=\"application/x-tex\">t</annotation></semantics></math></span> is <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>−</mo><msup><mi>e</mi><mrow><mo>−</mo><msub><mi>v</mi><mn>0</mn></msub><mi>t</mi><mi mathvariant=\"normal\">/</mi><mi>H</mi></mrow></msup></mrow><annotation encoding=\"application/x-tex\">1-e^{-v_0t/H}</annotation></semantics></math></span>. Most of the passenger saving rests on the allowance for the climb.</p>\n<p><strong>The height of the pylon.</strong> A higher summit means a shorter structure for the same exit altitude. The 23 km row uses 0.055 kg/m³.</p>\n<table>\n<thead>\n<tr>\n<th>Summit altitude</th>\n<th>Pylon height</th>\n<th>Exit altitude</th>\n<th>Aero <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">\\Delta v</annotation></semantics></math></span> (cargo 3 km/s, purpose-built)</th>\n<th>Aero <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">\\Delta v</annotation></semantics></math></span> (human 700 m/s, full bank)</th>\n<th>Human peak g</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>5 km</td>\n<td>10 km</td>\n<td>15 km</td>\n<td>1,109 m/s</td>\n<td>227 m/s</td>\n<td>2.2 g</td>\n</tr>\n<tr>\n<td>5 km</td>\n<td>15 km</td>\n<td>20 km</td>\n<td>506 m/s</td>\n<td>104 m/s</td>\n<td>1.0 g</td>\n</tr>\n<tr>\n<td><strong>8 km</strong></td>\n<td><strong>12 km</strong></td>\n<td><strong>20 km</strong></td>\n<td><strong>506 m/s</strong></td>\n<td><strong>104 m/s</strong></td>\n<td><strong>1.0 g</strong></td>\n</tr>\n<tr>\n<td>8 km</td>\n<td>10 km</td>\n<td>18 km</td>\n<td>694 m/s</td>\n<td>142 m/s</td>\n<td>1.4 g</td>\n</tr>\n<tr>\n<td>8 km</td>\n<td>15 km</td>\n<td>23 km</td>\n<td>313 m/s</td>\n<td>64 m/s</td>\n<td>0.6 g</td>\n</tr>\n</tbody></table>\n<p>Lower the exit from 20 km to 15 km and the passenger flight gains about 227 m/s instead of 104. Cargo could gain about 1,110 m/s, at the price of a 45 g peak.</p>\n<p><strong>Propellant savings across the design envelope.</strong> Round the cargo turn to a speed allowance and vary the engine duty. The first row gives the wing no credit. Each row is a separate budget for 100 t after the burn. Changing the propellant changes the exit mass and would require a fresh calculation of the turn. First try hydrolox at 465 s.</p>\n<table>\n<thead>\n<tr>\n<th>Exit altitude</th>\n<th>Aero <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">\\Delta v</annotation></semantics></math></span> (cargo)</th>\n<th>Engine duty</th>\n<th>Mass ratio</th>\n<th>Propellant (t)</th>\n<th>Savings vs 9.2 km/s kerolox</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>30 km (launcher only)</td>\n<td>~0</td>\n<td>7.7 km/s</td>\n<td>5.41</td>\n<td>441</td>\n<td>59%</td>\n</tr>\n<tr>\n<td>25 km</td>\n<td>~220 m/s</td>\n<td>7.5 km/s</td>\n<td>5.18</td>\n<td>418</td>\n<td>61%</td>\n</tr>\n<tr>\n<td>20 km</td>\n<td>~500 m/s</td>\n<td>7.2 km/s</td>\n<td>4.85</td>\n<td>385</td>\n<td>64%</td>\n</tr>\n<tr>\n<td>18 km</td>\n<td>~690 m/s</td>\n<td>7.0 km/s</td>\n<td>4.64</td>\n<td>364</td>\n<td>66%</td>\n</tr>\n<tr>\n<td>15 km</td>\n<td>~1,100 m/s</td>\n<td>6.6 km/s</td>\n<td>4.25</td>\n<td>325</td>\n<td>70%</td>\n</tr>\n</tbody></table>\n<p>For NTP (<span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>I</mi><mrow><mi>s</mi><mi>p</mi></mrow></msub></mrow><annotation encoding=\"application/x-tex\">I_{sp}</annotation></semantics></math></span> = 900 s):</p>\n<table>\n<thead>\n<tr>\n<th>Exit altitude</th>\n<th>Aero <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">\\Delta v</annotation></semantics></math></span> (cargo)</th>\n<th>Engine duty</th>\n<th>Mass ratio</th>\n<th>Propellant (t)</th>\n<th>Savings vs 9.2 km/s kerolox</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>30 km (launcher only)</td>\n<td>~0</td>\n<td>7.7 km/s</td>\n<td>2.39</td>\n<td>139</td>\n<td>87%</td>\n</tr>\n<tr>\n<td>20 km</td>\n<td>~500 m/s</td>\n<td>7.2 km/s</td>\n<td>2.26</td>\n<td>126</td>\n<td>88%</td>\n</tr>\n<tr>\n<td>15 km</td>\n<td>~1,100 m/s</td>\n<td>6.6 km/s</td>\n<td>2.11</td>\n<td>111</td>\n<td>90%</td>\n</tr>\n</tbody></table>\n<p><strong>What drag takes.</strong> At <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>L</mi><mi mathvariant=\"normal\">/</mi><mi>D</mi><mo>=</mo><mn>2</mn></mrow><annotation encoding=\"application/x-tex\">L/D = 2</annotation></semantics></math></span> the drag impulse is half the lift impulse. At <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>L</mi><mi mathvariant=\"normal\">/</mi><mi>D</mi><mo>=</mo><mn>1.5</mn></mrow><annotation encoding=\"application/x-tex\">L/D = 1.5</annotation></semantics></math></span> it is two thirds. Neither the sideways gain nor the simple geometry below accounts for that loss of speed or for gravity during the turn.</p>\n<p><strong>Five flights through one bore.</strong> For each proposed engine duty, use its own hydrolox mass ratio to estimate lift at 20 km. The curve loads are design allowances. The propellant column counts tonnes per 100 t after the burn.</p>\n<table>\n<thead>\n<tr>\n<th>Vehicle class</th>\n<th>Peak g in curve</th>\n<th>Exit velocity</th>\n<th>Aero Δv</th>\n<th>Engine duty (hydrolox)</th>\n<th>Propellant per 100 t</th>\n<th>Savings</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Human-rated</td>\n<td>7 g</td>\n<td>700 m/s</td>\n<td>~104 m/s</td>\n<td>7.8 km/s</td>\n<td>453 t</td>\n<td>58%</td>\n</tr>\n<tr>\n<td>Sensitive cargo (electronics, optics)</td>\n<td>15 g</td>\n<td>~1.1 km/s</td>\n<td>~170 m/s</td>\n<td>7.6 km/s</td>\n<td>429 t</td>\n<td>60%</td>\n</tr>\n<tr>\n<td>Standard cargo (machinery, tanks)</td>\n<td>30 g</td>\n<td>~1.6 km/s</td>\n<td>~253 m/s</td>\n<td>7.5 km/s</td>\n<td>418 t</td>\n<td>61%</td>\n</tr>\n<tr>\n<td>Ruggedised cargo (bulk metal, water)</td>\n<td>50 g</td>\n<td>~2.1 km/s</td>\n<td>~339 m/s</td>\n<td>7.4 km/s</td>\n<td>407 t</td>\n<td>62%</td>\n</tr>\n<tr>\n<td>Hardened cargo (aggregate, probes)</td>\n<td>100 g</td>\n<td>~3.0 km/s</td>\n<td>~506 m/s</td>\n<td>7.2 km/s</td>\n<td>385 t</td>\n<td>64%</td>\n</tr>\n</tbody></table>\n<p>The same thirty kilometres of tunnel serve all five loads. Each gets a different acceleration programme (E).</p>\n<p><strong>The Pythagorean Dividend.</strong> In an ideal constant-speed bank, <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mi>v</mi><mtext>total</mtext><mn>2</mn></msubsup><mo>=</mo><msubsup><mi>v</mi><mi>v</mi><mn>2</mn></msubsup><mo>+</mo><msubsup><mi>v</mi><mi>h</mi><mn>2</mn></msubsup></mrow><annotation encoding=\"application/x-tex\">v_{\\text{total}}^2=v_v^2+v_h^2</annotation></semantics></math></span>. A modest horizontal gain consumes a small part of the larger vertical component:</p>\n<table>\n<thead>\n<tr>\n<th>Case</th>\n<th>Initial vertical</th>\n<th>Horizontal gain</th>\n<th>Vertical after bank</th>\n<th>Vertical speed lost</th>\n<th>Share lost</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Cargo (3 km/s exit)</td>\n<td>3,000 m/s</td>\n<td>500 m/s</td>\n<td><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mrow><msup><mn>3000</mn><mn>2</mn></msup><mo>−</mo><msup><mn>500</mn><mn>2</mn></msup></mrow></msqrt><mo>≈</mo><mn>2,958</mn></mrow><annotation encoding=\"application/x-tex\">\\sqrt{3000^2 - 500^2} \\approx 2{,}958</annotation></semantics></math></span> m/s</td>\n<td>42 m/s</td>\n<td>1.4%</td>\n</tr>\n<tr>\n<td>Human (700 m/s exit)</td>\n<td>700 m/s</td>\n<td>100 m/s</td>\n<td><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mrow><msup><mn>700</mn><mn>2</mn></msup><mo>−</mo><msup><mn>100</mn><mn>2</mn></msup></mrow></msqrt><mo>≈</mo><mn>693</mn></mrow><annotation encoding=\"application/x-tex\">\\sqrt{700^2 - 100^2} \\approx 693</annotation></semantics></math></span> m/s</td>\n<td>7 m/s</td>\n<td>1.0%</td>\n</tr>\n</tbody></table>\n<p>These seven and forty-two metres per second are the geometric cost alone. A real bank costs more.</p>"},{"id":"C3","title":"Cargo Structural and Thermal Survivability at Exit","html":"<p><em>The cargo vehicle exits at 3 km/s and 20 km altitude, near Mach 10. What happens in the first few seconds?</em></p>\n<p><strong>Reference vehicle.</strong> The 485 t at exit includes about 385 t of propellant, 48.5 t of vehicle and 51.5 t of payload. The wing covers about 490 m².</p>\n<h4>1. Aerodynamic Loads</h4>\n<p>Speed of sound at 20 km: <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>c</mi><mo>=</mo><msqrt><mrow><mi>γ</mi><mi>R</mi><mi>T</mi></mrow></msqrt><mo>=</mo><msqrt><mrow><mn>1.4</mn><mo>×</mo><mn>287</mn><mo>×</mo><mn>216.65</mn></mrow></msqrt><mo>≈</mo><mn>295</mn></mrow><annotation encoding=\"application/x-tex\">c = \\sqrt{\\gamma R T} = \\sqrt{1.4 \\times 287 \\times 216.65} \\approx 295</annotation></semantics></math></span> m/s. Mach number at exit: <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>M</mi><mo>=</mo><mn>3000</mn><mi mathvariant=\"normal\">/</mi><mn>295</mn><mo>≈</mo><mn>10.2</mn></mrow><annotation encoding=\"application/x-tex\">M = 3000/295 \\approx 10.2</annotation></semantics></math></span>.</p>\n<p>Dynamic pressure: <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>q</mi><mn>0</mn></msub><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><msub><mi>ρ</mi><mn>0</mn></msub><msubsup><mi>v</mi><mn>0</mn><mn>2</mn></msubsup><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>×</mo><mn>0.089</mn><mo>×</mo><mn>9</mn><mo>×</mo><msup><mn>10</mn><mn>6</mn></msup><mo>=</mo><mn>401</mn></mrow><annotation encoding=\"application/x-tex\">q_0 = \\tfrac{1}{2} \\rho_0 v_0^2 = \\tfrac{1}{2} \\times 0.089 \\times 9 \\times 10^6 = 401</annotation></semantics></math></span> kPa.</p>\n<p>Stagnation (total) pressure at the nose: Using the normal-shock Rayleigh Pitot formula at <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>M</mi><mo>=</mo><mn>10.2</mn></mrow><annotation encoding=\"application/x-tex\">M = 10.2</annotation></semantics></math></span>:</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mfrac><msub><mi>P</mi><mtext>stag</mtext></msub><msub><mi>P</mi><mtext>static</mtext></msub></mfrac><mo>≈</mo><mfrac><msub><mi>P</mi><mn>2</mn></msub><msub><mi>P</mi><mn>1</mn></msub></mfrac><mo>×</mo><mfrac><msub><mi>P</mi><msub><mn>0</mn><mn>2</mn></msub></msub><msub><mi>P</mi><mn>2</mn></msub></mfrac><mo>≈</mo><mn>121.2</mn><mo>×</mo><mn>1.109</mn><mo>≈</mo><mn>134.4</mn></mrow><annotation encoding=\"application/x-tex\">\\frac{P_{\\text{stag}}}{P_{\\text{static}}} \\approx \\frac{P_2}{P_1} \\times \\frac{P_{0_2}}{P_2} \\approx 121.2 \\times 1.109 \\approx 134.4</annotation></semantics></math></span></p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>P</mi><mtext>stag</mtext></msub><mo>=</mo><mn>134.4</mn><mo>×</mo><mn>5,475</mn><mtext> Pa</mtext><mo>≈</mo><mn>736</mn><mtext> kPa</mtext><mo>=</mo><mn>7.36</mn><mtext> bar</mtext></mrow><annotation encoding=\"application/x-tex\">P_{\\text{stag}} = 134.4 \\times 5{,}475 \\text{ Pa} \\approx 736 \\text{ kPa} = 7.36 \\text{ bar}</annotation></semantics></math></span></p>\n<p>The peak pressure lasts only part of the climb. To estimate the total impulse we need to know how quickly the load falls.</p>\n<p><strong>Force decomposition during the aero bank</strong> (<span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>C</mi><mi>L</mi></msub><mo>=</mo><mn>0.5</mn></mrow><annotation encoding=\"application/x-tex\">C_L = 0.5</annotation></semantics></math></span>, <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>L</mi><mi mathvariant=\"normal\">/</mi><mi>D</mi><mo>=</mo><mn>1.5</mn></mrow><annotation encoding=\"application/x-tex\">L/D = 1.5</annotation></semantics></math></span>):</p>\n<ul>\n<li>Lift is <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><mi>L</mi></msub><mo>=</mo><msub><mi>C</mi><mi>L</mi></msub><msub><mi>q</mi><mn>0</mn></msub><mi>S</mi><mo>≈</mo><mn>98.2</mn></mrow><annotation encoding=\"application/x-tex\">F_L=C_L q_0 S \\approx 98.2</annotation></semantics></math></span> MN, or about 20.6 g.</li>\n<li>Drag is <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><mi>D</mi></msub><mo>=</mo><msub><mi>F</mi><mi>L</mi></msub><mi mathvariant=\"normal\">/</mi><mo stretchy=\"false\">(</mo><mi>L</mi><mi mathvariant=\"normal\">/</mi><mi>D</mi><mo stretchy=\"false\">)</mo><mo>≈</mo><mn>65.5</mn></mrow><annotation encoding=\"application/x-tex\">F_D=F_L/(L/D)\\approx65.5</annotation></semantics></math></span> MN, or about 13.8 g.</li>\n<li>Together they give <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mrow><msup><mn>20.6</mn><mn>2</mn></msup><mo>+</mo><msup><mn>13.8</mn><mn>2</mn></msup></mrow></msqrt><mo>≈</mo><mn>24.8</mn></mrow><annotation encoding=\"application/x-tex\">\\sqrt{20.6^2+13.8^2}\\approx24.8</annotation></semantics></math></span> g.</li>\n</ul>\n<p><strong>Duration.</strong> The aerodynamic forces decay exponentially as the vehicle climbs into thinning air. The e-folding time is <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>τ</mi><mo>=</mo><mi>H</mi><mi mathvariant=\"normal\">/</mi><msub><mi>v</mi><mn>0</mn></msub><mo>=</mo><mn>7500</mn><mi mathvariant=\"normal\">/</mi><mn>3000</mn><mo>=</mo><mn>2.5</mn></mrow><annotation encoding=\"application/x-tex\">\\tau = H/v_0 = 7500/3000 = 2.5</annotation></semantics></math></span> s.</p>\n<table>\n<thead>\n<tr>\n<th>Time after exit</th>\n<th>Force as % of peak</th>\n<th>Cumulative impulse</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>0 s</td>\n<td>100%</td>\n<td>0%</td>\n</tr>\n<tr>\n<td>1.7 s</td>\n<td>50%</td>\n<td>50%</td>\n</tr>\n<tr>\n<td>2.5 s</td>\n<td>37%</td>\n<td>63%</td>\n</tr>\n<tr>\n<td>5.0 s</td>\n<td>14%</td>\n<td>86%</td>\n</tr>\n<tr>\n<td>7.5 s</td>\n<td>5%</td>\n<td>95%</td>\n</tr>\n</tbody></table>\n<h4>2. Thermal Loading</h4>\n<p>Take a nose radius <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>R</mi><mi>n</mi></msub><mo>=</mo><mn>1.0</mn></mrow><annotation encoding=\"application/x-tex\">R_n=1.0</annotation></semantics></math></span> m and use the <a href=\"https://ntrs.nasa.gov/api/citations/20060004824/downloads/20060004824.pdf#page=4\" target=\"_blank\" rel=\"noopener noreferrer\">Sutton–Graves estimate</a> for convective heating at the nose.</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mover accent=\"true\"><mi>q</mi><mo>˙</mo></mover><mtext>stag</mtext></msub><mo>=</mo><mn>1.83</mn><mo>×</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>4</mn></mrow></msup><mo>×</mo><msup><mrow><mo fence=\"true\">(</mo><mfrac><msub><mi>ρ</mi><mn>0</mn></msub><msub><mi>R</mi><mi>n</mi></msub></mfrac><mo fence=\"true\">)</mo></mrow><mn>0.5</mn></msup><mo>×</mo><msubsup><mi>v</mi><mn>0</mn><mn>3</mn></msubsup><mo>=</mo><mn>1.83</mn><mo>×</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>4</mn></mrow></msup><mo>×</mo><mo stretchy=\"false\">(</mo><mn>0.089</mn><msup><mo stretchy=\"false\">)</mo><mn>0.5</mn></msup><mo>×</mo><mo stretchy=\"false\">(</mo><mn>3000</mn><msup><mo stretchy=\"false\">)</mo><mn>3</mn></msup><mo>≈</mo><mn>1.47</mn><msup><mtext> MW/m</mtext><mn>2</mn></msup></mrow><annotation encoding=\"application/x-tex\">\\dot{q}_{\\text{stag}} = 1.83 \\times 10^{-4} \\times \\left(\\frac{\\rho_0}{R_n}\\right)^{0.5} \\times v_0^3 = 1.83 \\times 10^{-4} \\times (0.089)^{0.5} \\times (3000)^3 \\approx 1.47 \\text{ MW/m}^2</annotation></semantics></math></span></p>\n<p>Since density decays as <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>e</mi><mrow><mo>−</mo><msub><mi>v</mi><mn>0</mn></msub><mi>t</mi><mi mathvariant=\"normal\">/</mi><mi>H</mi></mrow></msup></mrow><annotation encoding=\"application/x-tex\">e^{-v_0 t / H}</annotation></semantics></math></span>, heating rate decays as <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>e</mi><mrow><mo>−</mo><msub><mi>v</mi><mn>0</mn></msub><mi>t</mi><mi mathvariant=\"normal\">/</mi><mn>2</mn><mi>H</mi></mrow></msup></mrow><annotation encoding=\"application/x-tex\">e^{-v_0 t / 2H}</annotation></semantics></math></span>. Integrating:</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>Q</mi><mtext>total</mtext></msub><mo>=</mo><msubsup><mo>∫</mo><mn>0</mn><mi mathvariant=\"normal\">∞</mi></msubsup><msub><mover accent=\"true\"><mi>q</mi><mo>˙</mo></mover><mn>0</mn></msub><mtext> </mtext><msup><mi>e</mi><mrow><mo>−</mo><msub><mi>v</mi><mn>0</mn></msub><mi>t</mi><mi mathvariant=\"normal\">/</mi><mn>2</mn><mi>H</mi></mrow></msup><mtext> </mtext><mi>d</mi><mi>t</mi><mo>=</mo><msub><mover accent=\"true\"><mi>q</mi><mo>˙</mo></mover><mn>0</mn></msub><mo>⋅</mo><mfrac><mrow><mn>2</mn><mi>H</mi></mrow><msub><mi>v</mi><mn>0</mn></msub></mfrac><mo>=</mo><mn>1.47</mn><mo>×</mo><msup><mn>10</mn><mn>6</mn></msup><mo>×</mo><mfrac><mrow><mn>2</mn><mo>×</mo><mn>7500</mn></mrow><mn>3000</mn></mfrac><mo>≈</mo><mrow><mn mathvariant=\"bold\">7.4</mn><msup><mtext> MJ/m</mtext><mn mathvariant=\"bold\">2</mn></msup></mrow></mrow><annotation encoding=\"application/x-tex\">Q_{\\text{total}} = \\int_0^\\infty \\dot{q}_0 \\, e^{-v_0 t / 2H} \\, dt = \\dot{q}_0 \\cdot \\frac{2H}{v_0} = 1.47 \\times 10^6 \\times \\frac{2 \\times 7500}{3000} \\approx \\mathbf{7.4 \\text{ MJ/m}^2}</annotation></semantics></math></span></p>\n<p><strong>Why duration matters.</strong> The heat flux falls half as fast as the force in the exponent. A five-second exposure at peak flux delivers as much heat as the whole idealised climb. A returning vehicle follows a different path. We would need its heating history to size the shield.</p>\n<h4>3. Structural Analysis</h4>\n<p><strong>Bending at the wing root.</strong> Put half the 98.2 MN of lift on each wing. With an assumed four-metre moment arm on each side, the bending moment is</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>M</mi><mtext>bend</mtext></msub><mo>=</mo><mfrac><mn>98.2</mn><mn>2</mn></mfrac><mo>×</mo><mn>4</mn><mo>≈</mo><mn>196</mn><mtext> MN</mtext><mo>⋅</mo><mtext>m</mtext></mrow><annotation encoding=\"application/x-tex\">M_{\\text{bend}} = \\frac{98.2}{2} \\times 4 \\approx 196\\ \\text{MN}\\cdot\\text{m}</annotation></semantics></math></span></p>\n<p>Take a simplified carbon-fibre box section. The root chord is 16 m, the depth 7% of the chord and the assumed structural area 25% of the section. With the resisting material idealised at a distance <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>c</mi><mo>=</mo><mn>0.56</mn></mrow><annotation encoding=\"application/x-tex\">c = 0.56</annotation></semantics></math></span> m from the neutral axis,</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>A</mi><mtext>struct</mtext></msub><mo>≈</mo><mn>16</mn><mo>×</mo><mn>1.12</mn><mo>×</mo><mn>0.25</mn><mo>≈</mo><mn>4.5</mn><msup><mtext> m</mtext><mn>2</mn></msup><mo separator=\"true\">,</mo><mspace width=\"1em\"/><mi>σ</mi><mo>=</mo><mfrac><msub><mi>M</mi><mtext>bend</mtext></msub><mrow><msub><mi>A</mi><mtext>struct</mtext></msub><mo>⋅</mo><mi>c</mi></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>196</mn><mo>×</mo><msup><mn>10</mn><mn>6</mn></msup></mrow><mrow><mn>4.5</mn><mo>×</mo><mn>0.56</mn></mrow></mfrac><mo>≈</mo><mrow><mn mathvariant=\"bold\">78</mn><mtext> MPa</mtext></mrow></mrow><annotation encoding=\"application/x-tex\">A_{\\text{struct}} \\approx 16 \\times 1.12 \\times 0.25 \\approx 4.5 \\text{ m}^2, \\quad \\sigma = \\frac{M_{\\text{bend}}}{A_{\\text{struct}} \\cdot c} = \\frac{196 \\times 10^6}{4.5 \\times 0.56} \\approx \\mathbf{78 \\text{ MPa}}</annotation></semantics></math></span></p>\n<p>This gives the scale of the stress in an ideal section. Real joints, buckling, heating and repeated flights determine how much load a wing can carry.</p>\n<p><strong>Noise and vibration.</strong> Suppose pressure fluctuations have a root mean square of 0.5–1% of the dynamic pressure. At <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>q</mi><mo>=</mo><mn>401</mn></mrow><annotation encoding=\"application/x-tex\">q = 401</annotation></semantics></math></span> kPa that is 2–4 kPa, roughly 160–166 dB relative to 20 µPa. How that pulse reaches the cargo depends on the structure around it.</p>\n<h4>4. Integrated Stress Comparison: Exit vs Re-entry</h4>\n<p>The freight vehicle faces its sharpest acceleration on the way out. On the return it has to shed nearly eight kilometres per second. The two journeys ask different things of the same structure.</p>\n<p>In the fixed-direction approximation, the exit pulse delivers about 506 m/s of lift impulse and 337 m/s of drag impulse per kilogram, about 608 m/s in combination. That much drag would change the climb itself. A constant-speed calculation cannot settle whether the vehicle reaches orbit.</p>\n<h4>5. Design Requirements Summary</h4>\n<p>The test is a complete round trip. Can the vehicle hold its bank through the pressure pulse, protect its load, survive the return and fly again within the mass allowance? The 25 g estimate concerns the air at exit. The separate load in the curved tunnel reaches up to 100 g for hardened freight (E). Both count.</p>"},{"id":"D","title":"How Much Propellant Stays on the Ground?","html":"<p>Hold the final mass <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>m</mi><mi>f</mi></msub></mrow><annotation encoding=\"application/x-tex\">m_f</annotation></semantics></math></span> at 100 tonnes, including the empty vehicle and its payload. Let <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>m</mi><mn>0</mn></msub></mrow><annotation encoding=\"application/x-tex\">m_0</annotation></semantics></math></span> be the initial mass. The engine&#39;s specific impulse <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>I</mi><mrow><mi>s</mi><mi>p</mi></mrow></msub></mrow><annotation encoding=\"application/x-tex\">I_{sp}</annotation></semantics></math></span> times standard gravity <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>g</mi><mn>0</mn></msub></mrow><annotation encoding=\"application/x-tex\">g_0</annotation></semantics></math></span> gives the effective exhaust speed <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>v</mi><mi>e</mi></msub></mrow><annotation encoding=\"application/x-tex\">v_e</annotation></semantics></math></span>.</p>\n<p>Tsiolkovsky&#39;s equation <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi><mo>=</mo><msub><mi>v</mi><mi>e</mi></msub><mi>ln</mi><mo>⁡</mo><mo stretchy=\"false\">(</mo><msub><mi>m</mi><mn>0</mn></msub><mi mathvariant=\"normal\">/</mi><msub><mi>m</mi><mi>f</mi></msub><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">\\Delta v = v_e \\ln(m_0 / m_f)</annotation></semantics></math></span> gives a mass ratio <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>m</mi><mn>0</mn></msub><mi mathvariant=\"normal\">/</mi><msub><mi>m</mi><mi>f</mi></msub><mo>=</mo><msup><mi>e</mi><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi><mi mathvariant=\"normal\">/</mi><msub><mi>v</mi><mi>e</mi></msub></mrow></msup></mrow><annotation encoding=\"application/x-tex\">m_0/m_f = e^{\\Delta v / v_e}</annotation></semantics></math></span> and a propellant fraction <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>−</mo><msub><mi>m</mi><mi>f</mi></msub><mi mathvariant=\"normal\">/</mi><msub><mi>m</mi><mn>0</mn></msub><mo>=</mo><mn>1</mn><mo>−</mo><msup><mi>e</mi><mrow><mo>−</mo><mi mathvariant=\"normal\">Δ</mi><mi>v</mi><mi mathvariant=\"normal\">/</mi><msub><mi>v</mi><mi>e</mi></msub></mrow></msup></mrow><annotation encoding=\"application/x-tex\">1 - m_f/m_0 = 1 - e^{-\\Delta v / v_e}</annotation></semantics></math></span>. <a href=\"#\" data-ref=\"K\">Appendix K</a> counts only the cargo when pricing a delivery.</p>\n<p>Kerolox burns kerosene with oxygen. Hydrolox burns hydrogen with oxygen. Nuclear thermal propulsion (NTP) heats hydrogen in a reactor. The first two rows are optimistic assumptions at fixed specific impulse. Q uses different, trajectory-averaged values for launch from the ground.</p>\n<table>\n<thead>\n<tr>\n<th>Scenario</th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">\\Delta v</annotation></semantics></math></span> (km/s)</th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>I</mi><mrow><mi>s</mi><mi>p</mi></mrow></msub></mrow><annotation encoding=\"application/x-tex\">I_{sp}</annotation></semantics></math></span> (s)</th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>v</mi><mi>e</mi></msub></mrow><annotation encoding=\"application/x-tex\">v_e</annotation></semantics></math></span> (km/s)</th>\n<th>Mass ratio</th>\n<th>Propellant (t)</th>\n<th>Savings</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>All-rocket, kerolox</td>\n<td>9.2</td>\n<td>380</td>\n<td>3.73</td>\n<td>11.81</td>\n<td>1,081</td>\n<td>—</td>\n</tr>\n<tr>\n<td>All-rocket, hydrolox</td>\n<td>9.2</td>\n<td>465</td>\n<td>4.56</td>\n<td>7.52</td>\n<td>652</td>\n<td>40%</td>\n</tr>\n<tr>\n<td><strong>Launcher + aero (20 km human, 700 m/s) + hydrolox</strong></td>\n<td><strong>7.8</strong></td>\n<td><strong>465</strong></td>\n<td><strong>4.56</strong></td>\n<td><strong>5.53</strong></td>\n<td><strong>453</strong></td>\n<td><strong>58%</strong></td>\n</tr>\n<tr>\n<td>Launcher only + hydrolox</td>\n<td>7.7</td>\n<td>465</td>\n<td>4.56</td>\n<td>5.41</td>\n<td>441</td>\n<td>59%</td>\n</tr>\n<tr>\n<td>Launcher + aero (25 km) + hydrolox</td>\n<td>7.5</td>\n<td>465</td>\n<td>4.56</td>\n<td>5.18</td>\n<td>418</td>\n<td>61%</td>\n</tr>\n<tr>\n<td>Launcher + aero (20 km cargo) + hydrolox</td>\n<td>7.2</td>\n<td>465</td>\n<td>4.56</td>\n<td>4.85</td>\n<td>385</td>\n<td>64%</td>\n</tr>\n<tr>\n<td>Launcher + aero (18 km) + hydrolox</td>\n<td>7.0</td>\n<td>465</td>\n<td>4.56</td>\n<td>4.64</td>\n<td>364</td>\n<td>66%</td>\n</tr>\n<tr>\n<td>Launcher + aero (15 km) + hydrolox</td>\n<td>6.6</td>\n<td>465</td>\n<td>4.56</td>\n<td>4.25</td>\n<td>325</td>\n<td>70%</td>\n</tr>\n<tr>\n<td>Launcher only + NTP</td>\n<td>7.7</td>\n<td>900</td>\n<td>8.83</td>\n<td>2.39</td>\n<td>139</td>\n<td>87%</td>\n</tr>\n<tr>\n<td>Launcher + aero (20 km cargo) + NTP</td>\n<td>7.2</td>\n<td>900</td>\n<td>8.83</td>\n<td>2.26</td>\n<td>126</td>\n<td>88%</td>\n</tr>\n<tr>\n<td>Launcher + aero (18 km) + NTP</td>\n<td>7.0</td>\n<td>900</td>\n<td>8.83</td>\n<td>2.21</td>\n<td>121</td>\n<td>89%</td>\n</tr>\n<tr>\n<td>Launcher + aero (15 km) + NTP</td>\n<td>6.6</td>\n<td>900</td>\n<td>8.83</td>\n<td>2.11</td>\n<td>111</td>\n<td>90%</td>\n</tr>\n</tbody></table>\n<p>Savings use the all-rocket kerolox baseline. Cargo rows borrow <a href=\"#\" data-ref=\"C2\">Appendix C2</a>&#39;s turn allowances at 3 km/s (<span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>W</mi><mi>L</mi></msub><mo>≈</mo><mn>2,000</mn></mrow><annotation encoding=\"application/x-tex\">W_L\\approx2{,}000</annotation></semantics></math></span> N/m², <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>C</mi><mi>L</mi></msub><mo>=</mo><mn>0.5</mn></mrow><annotation encoding=\"application/x-tex\">C_L=0.5</annotation></semantics></math></span>; about 490 m² planform for a 50 t payload). The human row uses 700 m/s at 20 km, about 104 m/s credit, and 1 g peak. C2 derives the mass cancellation and load limits.</p>\n<p><a href=\"#\" data-ref=\"D2\">Appendix D2</a> separates the savings into engine choice, avoided losses, and aerodynamic credit.</p>"},{"id":"D2","title":"Savings Decomposition","html":"<p>The cargo flight saves 696 tonnes in the comparison above. How much comes from the mountain, how much from the engine and how much from the wing? Change one assumption at a time. The shares depend on the order.</p>\n<table>\n<thead>\n<tr>\n<th>Step</th>\n<th>Change</th>\n<th>Isp (s)</th>\n<th>Δv (km/s)</th>\n<th>Propellant (t)</th>\n<th>Incremental saving</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Baseline: all-rocket kerolox</td>\n<td>—</td>\n<td>380</td>\n<td>9.2</td>\n<td>1,081</td>\n<td>—</td>\n</tr>\n<tr>\n<td>1. Switch to vacuum hydrolox</td>\n<td>Isp 380→465</td>\n<td>465</td>\n<td>9.2</td>\n<td>652</td>\n<td>429 t (62% of total)</td>\n</tr>\n<tr>\n<td>2. Reduce ascent losses</td>\n<td>Δv 9.2→7.7</td>\n<td>465</td>\n<td>7.7</td>\n<td>441</td>\n<td>211 t (30% of total)</td>\n</tr>\n<tr>\n<td>3. Aerodynamic turn</td>\n<td>Δv 7.7→7.2</td>\n<td>465</td>\n<td>7.2</td>\n<td>385</td>\n<td>56 t (8% of total)</td>\n</tr>\n</tbody></table>\n<p>The largest saving in this order comes from the engine. The reason the gains compound is visible in <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>m</mi><mrow><mi>p</mi><mi>r</mi><mi>o</mi><mi>p</mi><mi>e</mi><mi>l</mi><mi>l</mi><mi>a</mi><mi>n</mi><mi>t</mi></mrow></msub><mo>=</mo><msub><mi>m</mi><mrow><mi>f</mi><mi>i</mi><mi>n</mi><mi>a</mi><mi>l</mi></mrow></msub><mo>×</mo><mo stretchy=\"false\">(</mo><msup><mi>e</mi><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi><mi mathvariant=\"normal\">/</mi><msub><mi>v</mi><mi>e</mi></msub></mrow></msup><mo>−</mo><mn>1</mn><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">m_{propellant} = m_{final} \\times (e^{\\Delta v / v_e} - 1)</annotation></semantics></math></span>. The launcher reduces the speed the engine must supply. Hydrogen raises the exhaust speed. Together they bring the exponent from <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>9.2</mn><mi mathvariant=\"normal\">/</mi><mn>3.73</mn><mo>=</mo><mn>2.47</mn></mrow><annotation encoding=\"application/x-tex\">9.2/3.73=2.47</annotation></semantics></math></span> to <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>7.2</mn><mi mathvariant=\"normal\">/</mi><mn>4.56</mn><mo>=</mo><mn>1.58</mn></mrow><annotation encoding=\"application/x-tex\">7.2/4.56=1.58</annotation></semantics></math></span>. The mass ratio falls 59% and the propellant mass 64%.</p>\n<p><strong>Other engines.</strong> These comparisons use the same 7.2 km/s cargo budget and the same 100 t final mass. The 348 s kerolox example here differs from D&#39;s 380 s reference.</p>\n<table>\n<thead>\n<tr>\n<th>Propellant</th>\n<th>Sea-level Isp (s)</th>\n<th>Vacuum Isp (s)</th>\n<th>Propellant at 7.2 km/s duty (t)</th>\n<th>Savings vs kerolox baseline</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Kerolox (RP-1/LOX)</td>\n<td>~282</td>\n<td>~348</td>\n<td>725</td>\n<td>33%</td>\n</tr>\n<tr>\n<td>Methalox (CH₄/LOX)</td>\n<td>~327</td>\n<td>~363</td>\n<td>656</td>\n<td>39%</td>\n</tr>\n<tr>\n<td>Hydrolox (H₂/LOX)</td>\n<td>~366</td>\n<td>~465</td>\n<td>385</td>\n<td>64%</td>\n</tr>\n<tr>\n<td>NTP (H₂ expander)</td>\n<td>—</td>\n<td>~900</td>\n<td>126</td>\n<td>88%</td>\n</tr>\n</tbody></table>\n<p>The tabulated vacuum values for kerolox and methalox differ by about 4% (348 and 363 s). Hydrolox at 465 s is 28% above methalox, reducing the modelled propellant from 656 to 385 t. The lifting body offers volume for hydrogen&#39;s larger tanks.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"6\">[6]</a></sup> <sup><a href=\"#\" data-ref=\"Refs\" data-num=\"19\">[19]</a></sup></p>"},{"id":"E","title":"Launcher Acceleration and Path Length","html":"<p><em>The mountain provides the structure; the bore provides the path.</em></p>\n<p>Required acceleration track length: <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>s</mi><mo>=</mo><msup><mi>v</mi><mn>2</mn></msup><mi mathvariant=\"normal\">/</mi><mo stretchy=\"false\">(</mo><mn>2</mn><mi>a</mi><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">s = v^2 / (2a)</annotation></semantics></math></span></p>\n<table>\n<thead>\n<tr>\n<th>Exit speed</th>\n<th>3 g (human ref)</th>\n<th>5 g (crew peak)</th>\n<th>10 g (cargo gentle)</th>\n<th>20 g (cargo ref)</th>\n<th>30 g (cargo max)</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>1.5 km/s</td>\n<td>38.2 km</td>\n<td>22.9 km</td>\n<td>11.5 km</td>\n<td>5.7 km</td>\n<td>3.8 km</td>\n</tr>\n<tr>\n<td>2.0 km/s</td>\n<td>68.0 km</td>\n<td>40.8 km</td>\n<td>20.4 km</td>\n<td>10.2 km</td>\n<td>6.8 km</td>\n</tr>\n<tr>\n<td>2.5 km/s</td>\n<td>106.2 km</td>\n<td>63.7 km</td>\n<td>31.9 km</td>\n<td>15.9 km</td>\n<td>10.6 km</td>\n</tr>\n<tr>\n<td>3.0 km/s</td>\n<td>153.0 km</td>\n<td>91.8 km</td>\n<td>45.9 km</td>\n<td>22.9 km</td>\n<td>15.3 km</td>\n</tr>\n</tbody></table>\n<p>The reference bore allows about 12 km in a straight line and 18 km in a curve. Net acceleration of 3 g for 12 km gives 840 m/s. The passenger ride uses 852 m/s, which needs 12.34 km at that rate. To reach 3,039 m/s over the full 30 km, freight needs an average net acceleration along the track of about 15.7 g. The push from the coils must also cover gravity.</p>\n<p>The <a href=\"https://www.newsd.admin.ch/newsd/message/attachments/39644.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">57 km Gotthard Base Tunnel</a> puts the distance in perspective. The harder question is where a curve that tall would fit.</p>\n<p><strong>Vacuum loading.</strong> At a rock density of 2,300 kg/m³, each metre of overburden adds about 23 kPa. Five metres already outweigh one atmosphere. Two kilometres would give 45 MPa. Local stresses, faulting and ground movement matter to the seal.</p>\n<p>The launcher needs millimetre coil alignment over tens of kilometres, tolerance of thermal cycling during multi-gigawatt pulses, and vacuum-tight joints and transitions.</p>\n<p><strong>Curvilinear section.</strong> The coils hold the passenger vehicle at constant speed against gravity in the turn. Freight keeps accelerating. For comparison, the table gives the radius <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><msup><mi>v</mi><mn>2</mn></msup><mi mathvariant=\"normal\">/</mi><mi>a</mi></mrow><annotation encoding=\"application/x-tex\">r=v^2/a</annotation></semantics></math></span> and arc length at constant speed.</p>\n<table>\n<thead>\n<tr>\n<th>Vehicle</th>\n<th>Summit velocity</th>\n<th>Centripetal g</th>\n<th>Turn radius</th>\n<th>Arc for 70° turn</th>\n<th>Arc for 10° turn</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Cargo</td>\n<td>3,039 m/s</td>\n<td>20 g</td>\n<td>47 km</td>\n<td>~58 km</td>\n<td>~8 km</td>\n</tr>\n<tr>\n<td>Cargo</td>\n<td>3,039 m/s</td>\n<td>30 g</td>\n<td>31 km</td>\n<td>~38 km</td>\n<td>~5 km</td>\n</tr>\n<tr>\n<td>Human</td>\n<td>852 m/s</td>\n<td>5 g</td>\n<td>15 km</td>\n<td>~18 km</td>\n<td>—</td>\n</tr>\n<tr>\n<td>Human</td>\n<td>852 m/s</td>\n<td>7 g</td>\n<td>11 km</td>\n<td>~13 km</td>\n<td>—</td>\n</tr>\n</tbody></table>\n<p>The passenger turn takes about 21 seconds. There is a difficulty hidden in that number. An 18 km circular arc from 20° to vertical has a radius of 14.7 km and rises nearly 14 km. Add the straight approach and the entrance would sit about ten kilometres below sea level for an 8 km summit. A gentler entry angle, a different curve or a different site would change the loads. The proposed 7 g passenger peak and 100 g freight limit still need a path that fits the mountain.</p>\n<p><strong>Load distribution in the curve.</strong> Turning a 500-tonne vehicle at 50 g takes about 245 MN. Uniform pressure all the way round a cylinder would give zero net force. A magnetic cradle must push harder on one side than the other.</p>\n<p>The hull has to carry that uneven load. The tunnel lining and bedrock carry the reaction.</p>\n<p><strong>Terminal pylon.</strong> Vehicles coast through 12 km of added height. Cargo near 3 km/s loses about 39 m/s in four seconds; humans entering near 852 m/s lose about 152 m/s in sixteen seconds and exit near 700 m/s. The mountain carries launch reactions. The pylon carries its own structural, alignment, and vacuum duties.</p>\n<p><strong>What do the passengers feel?</strong> The direction and duration of acceleration matter as much as the peak. NASA sets different exposure limits for forces acting along the spine and across the chest.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"20\">[20]</a></sup></p>\n<p>In the opening ride, the seat turns with the curve. These are proposed accelerations and seat orientations. A passenger would feel the vector sum of the forces from the seat and restraints, which will differ from the net accelerations quoted for the track.</p>\n<table>\n<thead>\n<tr>\n<th>Phase</th>\n<th>Duration</th>\n<th>Peak g</th>\n<th>Force axis</th>\n<th>Seat position</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Linear bore</td>\n<td>~29 s</td>\n<td>3 g</td>\n<td>Longitudinal (forward)</td>\n<td>Reclined ~15–20° from horizontal; force is +G<span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mrow></mrow><mi>x</mi></msub></mrow><annotation encoding=\"application/x-tex\">_x</annotation></semantics></math></span></td>\n</tr>\n<tr>\n<td>Curvilinear section</td>\n<td>~21 s</td>\n<td>7 g (3 s)</td>\n<td>Centripetal (radially inward)</td>\n<td>Seats pivot to flat; centripetal load acts chest-to-back, +G<span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mrow></mrow><mi>x</mi></msub></mrow><annotation encoding=\"application/x-tex\">_x</annotation></semantics></math></span></td>\n</tr>\n<tr>\n<td>Pylon coast</td>\n<td>~16 s</td>\n<td>~0 g</td>\n<td>None</td>\n<td>Seats return upright</td>\n</tr>\n<tr>\n<td>Aerodynamic bank</td>\n<td>~11 s</td>\n<td>~1 g</td>\n<td>Lateral (banking)</td>\n<td>Upright</td>\n</tr>\n<tr>\n<td>Engine burn (0.9–5 g)</td>\n<td>~7 min</td>\n<td>5 g</td>\n<td>Longitudinal (rearward)</td>\n<td>Reclined again; seats tilt further as acceleration builds to 5 g at burnout</td>\n</tr>\n<tr>\n<td>Re-entry glide</td>\n<td>~30 min</td>\n<td>~1.5 g</td>\n<td>Longitudinal (braking)</td>\n<td>Seated</td>\n</tr>\n</tbody></table>\n<p>The critical interval includes the turn into the curve and the roughly three seconds near 7 g. The full acceleration history, seat motion and restraints would need to be tested together before drawing a conclusion about passenger safety.</p>"},{"id":"F","title":"What Holds Up the Pylon?","html":"<p><em>The terminal pylon remains the weakest engineering link in the architecture.</em></p>\n<p>It is much easier to pull on a carbon nanotube (CNT) fibre than to stand it on end. The distinction between tension and compression shapes the whole proposal.</p>\n<table>\n<thead>\n<tr>\n<th>Property</th>\n<th>Value</th>\n<th>Basis</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>CNT fibre in tension</td>\n<td>4–7 GPa assumed for comparison</td>\n<td>The reported 14 GPa is a dynamic test result.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"21\">[21]</a></sup></td>\n</tr>\n<tr>\n<td>CNT fibre in compression</td>\n<td>416 MPa pure, 573 MPa with epoxy</td>\n<td>Tensile recoil measurements.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"21\">[21]</a></sup></td>\n</tr>\n<tr>\n<td>Carbon fibre (T1000G) in tension</td>\n<td>6.4 GPa</td>\n<td>Nominal comparison</td>\n</tr>\n<tr>\n<td>High-strength steel in tension</td>\n<td>1.0–2.0 GPa</td>\n<td>Illustrative range</td>\n</tr>\n<tr>\n<td>Kevlar 49 in tension</td>\n<td>3.0 GPa</td>\n<td>Nominal comparison</td>\n</tr>\n</tbody></table>\n<p>Picture a guyed radio mast. The stays run out to bedrock and work in tension. The mast carries its own weight and the compression the stays put on it. The vehicle coasts through the pylon, leaving the main launch reaction in the mountain.</p>\n<p>There is an immense distance between a strong fibre and a twelve-kilometre vacuum tube that stays straight. Wind, uneven solar heating, vibration and the movement of joints all matter. Two questions go together. Can we build it? How useful is the mountain if we can&#39;t?</p>"},{"id":"F2","title":"Phase Zero: Angled Exit Without Pylon","html":"<p>For water, metals and shielding, a shorter route might suffice. Let the vehicle leave an 8 km summit at an angle, without a pylon. The air there is about 43% as dense as at sea level. At 3 km/s the dynamic pressure is roughly 2,400 kPa, six times the reference case.</p>\n<p>The denser air also offers more lift. The vertical approximation in C2 gives a reference scale at 30 g.</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><msub><mi>v</mi><mtext>aero</mtext></msub><mo>=</mo><mfrac><mrow><msub><mi>a</mi><mtext>peak</mtext></msub><mo>⋅</mo><mi>H</mi></mrow><msub><mi>v</mi><mn>0</mn></msub></mfrac><mo>=</mo><mfrac><mrow><mn>30</mn><mo>×</mo><mn>9.81</mn><mo>×</mo><mn>7500</mn></mrow><mn>3000</mn></mfrac><mo>≈</mo><mn>735</mn><mrow><mtext> m/s (at 30</mtext><mtext> </mtext><mtext>g)</mtext></mrow></mrow><annotation encoding=\"application/x-tex\">\\Delta v_{\\text{aero}} = \\frac{a_{\\text{peak}} \\cdot H}{v_0} = \\frac{30 \\times 9.81 \\times 7500}{3000} \\approx 735 \\text{ m/s (at 30\\,g)}</annotation></semantics></math></span></p>\n<p>At 60° above horizontal, a speed of 3 km/s already includes 1,500 m/s sideways. At 45° it includes about 2,120 m/s. A turn of comparable size violates the small-turn assumption. Treat the large values below as indications of where the approximation breaks down. They cannot simply be added to the horizontal speed.</p>\n<p>The shorter lengths refer to the acceleration run alone. The shared bore includes the curve.</p>\n<table>\n<thead>\n<tr>\n<th>Configuration</th>\n<th>Tunnel g</th>\n<th>Tunnel length</th>\n<th>Exit altitude</th>\n<th>Aero Δv</th>\n<th>Vehicle type</th>\n<th>Pylon</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Expendable probe (100 g)</td>\n<td>100 g</td>\n<td>~4.6 km</td>\n<td>~8 km</td>\n<td>~2,450 m/s</td>\n<td>Disposable shell</td>\n<td>No</td>\n</tr>\n<tr>\n<td>Expendable probe (50 g)</td>\n<td>50 g</td>\n<td>~9.2 km</td>\n<td>~8 km</td>\n<td>~1,225 m/s</td>\n<td>Disposable shell</td>\n<td>No</td>\n</tr>\n<tr>\n<td>Ruggedised drone (30 g)</td>\n<td>30 g</td>\n<td>~15.3 km</td>\n<td>~8 km</td>\n<td>~735 m/s</td>\n<td>Reusable drone-bus</td>\n<td>No</td>\n</tr>\n<tr>\n<td>Reference cargo (20+ g, 3 km/s)</td>\n<td>20+ g</td>\n<td>~30 km (shared)</td>\n<td>20 km</td>\n<td>~500 m/s</td>\n<td>Reusable lifting body</td>\n<td>Yes (12 km)</td>\n</tr>\n<tr>\n<td>Reference human (3 g, 700 m/s)</td>\n<td>3 g</td>\n<td>~30 km (shared)</td>\n<td>20 km</td>\n<td>~104 m/s</td>\n<td>Crewed space-plane</td>\n<td>Yes (12 km)</td>\n</tr>\n</tbody></table>\n<p>The angled route could carry bulk freight first and keep carrying it after a pylon opens a gentler route for instruments and people. The early case stands or falls on whether the cargo can survive that first encounter with the air.</p>"},{"id":"G","title":"From One Flight to a Timetable","html":"<p>A daily service has a day to collect its electricity and seconds to spend it.</p>\n<p><strong>Energy per departure.</strong> For a total launched mass <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>M</mi></mrow><annotation encoding=\"application/x-tex\">M</annotation></semantics></math></span>, including propellant, the kinetic energy at speed <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">v</annotation></semantics></math></span> is</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>E</mi><mrow><mi>l</mi><mi>a</mi><mi>u</mi><mi>n</mi><mi>c</mi><mi>h</mi></mrow></msub><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mi>M</mi><msup><mi>v</mi><mn>2</mn></msup></mrow><annotation encoding=\"application/x-tex\">E_{launch} = \\frac{1}{2}Mv^2</annotation></semantics></math></span></p>\n<table>\n<thead>\n<tr>\n<th>Post-burn mass</th>\n<th>Propellant</th>\n<th>Total launched mass</th>\n<th>Exit speed</th>\n<th>Kinetic energy</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>100 t</td>\n<td>~441 t (hydrolox, 7.7 km/s)</td>\n<td>~541 t</td>\n<td>3 km/s</td>\n<td>2.44 TJ (0.68 GWh)</td>\n</tr>\n<tr>\n<td>100 t</td>\n<td>~139 t (NTP, 7.7 km/s)</td>\n<td>~239 t</td>\n<td>3 km/s</td>\n<td>1.08 TJ (0.30 GWh)</td>\n</tr>\n</tbody></table>\n<p>Allow for losses in the coils, electronics and cooling. The next table assumes 60% of the electricity becomes kinetic energy. At 70% the electricity bill falls by a seventh. M adds the energy of the climb.</p>\n<table>\n<thead>\n<tr>\n<th>Case</th>\n<th>Gross energy per shot</th>\n<th>At daily cadence</th>\n<th>At 6-hour cadence</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Hydrolox</td>\n<td>~1.13 GWh</td>\n<td>~47 MW avg</td>\n<td>~188 MW avg</td>\n</tr>\n<tr>\n<td>NTP</td>\n<td>~0.50 GWh</td>\n<td>~21 MW avg</td>\n<td>~83 MW avg</td>\n</tr>\n</tbody></table>\n<p><strong>Power during launch.</strong> Delivering 2.44 TJ in fifteen seconds takes about 160 GW on average during that pulse. The daily average is small by comparison. The engineering question is how to store energy over hours and release it in seconds. Smaller systems establish the principle.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"22\">[22]</a></sup><sup><a href=\"#\" data-ref=\"Refs\" data-num=\"23\">[23]</a></sup><sup><a href=\"#\" data-ref=\"Refs\" data-num=\"24\">[24]</a></sup></p>\n<p><strong>Freight delivered.</strong> The table illustrates a service with 100 t reaching orbit on each trip, half vehicle and half cargo, running every day. The fifty-tonne load is a round example close to the cargo case in Q. In 2024 the world launched 2,171 t of spacecraft.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"8\">[8]</a></sup></p>\n<table>\n<thead>\n<tr>\n<th>Departures</th>\n<th>Vehicle plus cargo per year</th>\n<th>Cargo per year</th>\n<th>Cargo compared with 2024 spacecraft mass</th>\n<th>Share of world electricity</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Daily</td>\n<td>36,500 t</td>\n<td>18,250 t</td>\n<td>8.4×</td>\n<td>~0.01%</td>\n</tr>\n<tr>\n<td>Every six hours</td>\n<td>146,000 t</td>\n<td>73,000 t</td>\n<td>34×</td>\n<td>~0.03%</td>\n</tr>\n<tr>\n<td>Hourly</td>\n<td>876,000 t</td>\n<td>438,000 t</td>\n<td>202×</td>\n<td>~0.2%</td>\n</tr>\n</tbody></table>\n<p>K allows 115–155 kWh per delivered kilogram, including propellant production. At hourly service that&#39;s 50–68 TWh a year, against world generation of roughly <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mn>10</mn><mn>20</mn></msup></mrow><annotation encoding=\"application/x-tex\">10^{20}</annotation></semantics></math></span> joules, or 28,000 TWh.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"25\">[25]</a></sup> L separately considers a larger service delivering 100 t of cargo per flight.</p>"},{"id":"H","title":"Why the Moon Supplies the Bricks","html":"<p>Compare what it takes to lift the same mass clear of each world.</p>\n<table>\n<thead>\n<tr>\n<th>Body</th>\n<th>Surface gravity</th>\n<th>Escape velocity</th>\n<th>Specific energy to escape (MJ/kg)</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Earth</td>\n<td>9.81 m/s²</td>\n<td>11.2 km/s</td>\n<td>62.7</td>\n</tr>\n<tr>\n<td>Moon</td>\n<td>1.62 m/s²</td>\n<td>2.38 km/s</td>\n<td>2.83</td>\n</tr>\n</tbody></table>\n<p>Escaping the Moon takes 4.5% of the energy per kilogram. For a different destination, high Earth orbit, the National Commission on Space estimated the lunar journey would take less than a twentieth of the energy from Earth.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"10\">[10]</a></sup></p>\n<p>O&#39;Neill proposed sending construction materials up from the Moon by mass driver.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"26\">[26]</a></sup> J estimates the cost.</p>\n<p><strong>What is in the soil?</strong> The rounded composition below illustrates one mix. Apollo samples vary by site.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"12\">[12]</a></sup></p>\n<table>\n<thead>\n<tr>\n<th>Element</th>\n<th>Mass fraction</th>\n<th>Primary use</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Oxygen</td>\n<td>~45%</td>\n<td>Propellant oxidiser, life support, water production</td>\n</tr>\n<tr>\n<td>Silicon</td>\n<td>~21%</td>\n<td>Solar cells, glass, ceramics</td>\n</tr>\n<tr>\n<td>Aluminium</td>\n<td>~11%</td>\n<td>Structural metal, conductors</td>\n</tr>\n<tr>\n<td>Iron</td>\n<td>~6%</td>\n<td>Structural steel, magnetic materials</td>\n</tr>\n<tr>\n<td>Calcium</td>\n<td>~11%</td>\n<td>Cement, ceramics</td>\n</tr>\n<tr>\n<td>Magnesium</td>\n<td>~5%</td>\n<td>Structural alloys</td>\n</tr>\n<tr>\n<td>Other elements, including titanium</td>\n<td>~1%</td>\n<td>Specialised alloys</td>\n</tr>\n</tbody></table>\n<p>Most of that oxygen is bound up in minerals. P asks what it costs to get it out.</p>"},{"id":"I","title":"What Reaches the Stratosphere?","html":"<p>Maloney and colleagues modelled the effect of increasing the soot from rocket launches to ten times their baseline. The stratosphere warmed and ozone fell.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"3\">[3]</a></sup> A NASA review also calls for better measurements of what comes back down.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"27\">[27]</a></sup></p>\n<p>Meridian removes combustion from the first stage. What happens higher up depends on the second. Here are three of D&#39;s cases, each ending with 100 t in orbit.</p>\n<table>\n<thead>\n<tr>\n<th>Flight</th>\n<th>Where the engine runs</th>\n<th>Principal exhaust concern</th>\n<th>Propellant used</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Kerosene rocket</td>\n<td>From the ground</td>\n<td>Soot in the stratosphere</td>\n<td>~1,081 t</td>\n</tr>\n<tr>\n<td>Meridian and hydrolox</td>\n<td>Above the bank</td>\n<td>Water vapour</td>\n<td>~385 t</td>\n</tr>\n<tr>\n<td>Meridian and NTP</td>\n<td>Above the bank</td>\n<td>Hydrogen</td>\n<td>~126 t</td>\n</tr>\n</tbody></table>\n<p>Propellant mass tells us how much the engine consumes. The fraction deposited at each altitude depends on the trajectory. In the stratosphere, water can linger and affect ozone through hydroxyl chemistry. Higher still, water can contribute to the formation of polar mesospheric clouds.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"27\">[27]</a></sup></p>\n<p>A smaller plume repeated often enough can add up to a larger annual burden. The test is what happens to the atmosphere over a year of flights, including returns. N considers the rest of the cost.</p>"},{"id":"J","title":"Four Cents to Leave the Moon","html":"<p>What does it cost in electricity to launch a kilogram already mined, refined and loaded? Use lunar escape speed, 2.38 km/s, as the reference.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"10\">[10]</a></sup><sup><a href=\"#\" data-ref=\"Refs\" data-num=\"11\">[11]</a></sup></p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>E</mi><mrow><mi>k</mi><mi>i</mi><mi>n</mi></mrow></msub><mo>=</mo><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>1</mn><mn>2</mn></mfrac></mstyle><mo stretchy=\"false\">(</mo><mn>2380</mn><msup><mo stretchy=\"false\">)</mo><mn>2</mn></msup><mo>=</mo><mn>2.83</mn><mtext> MJ/kg</mtext><mo>=</mo><mn>0.787</mn><mtext> kWh/kg</mtext></mrow><annotation encoding=\"application/x-tex\">E_{kin} = \\tfrac{1}{2}(2380)^2 = 2.83 \\text{ MJ/kg} = 0.787 \\text{ kWh/kg}</annotation></semantics></math></span></p>\n<p>At 60–70% efficiency that takes 1.12–1.31 kWh from the power supply. At three cents per kilowatt-hour the range is 3.4–3.9 cents. The table uses 70% efficiency.</p>\n<table>\n<thead>\n<tr>\n<th>Power price</th>\n<th>Energy cost per kg launched</th>\n<th>Cost per tonne</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>$0.05/kWh (grid industrial)</td>\n<td>$0.056/kg</td>\n<td>$56/t</td>\n</tr>\n<tr>\n<td>$0.03/kWh (cheap solar/nuclear)</td>\n<td>$0.034/kg</td>\n<td>$34/t</td>\n</tr>\n<tr>\n<td>$0.01/kWh (future lunar solar)</td>\n<td>$0.011/kg</td>\n<td>$11/t</td>\n</tr>\n</tbody></table>\n<p>The price of lunar electricity is an assumption. These figures leave out extraction, processing, capture at the destination and the cost of the equipment.</p>\n<p><strong>Track length for lunar mass driver.</strong></p>\n<p>Using <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>s</mi><mo>=</mo><msup><mi>v</mi><mn>2</mn></msup><mi mathvariant=\"normal\">/</mi><mo stretchy=\"false\">(</mo><mn>2</mn><mi>a</mi><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">s = v^2/(2a)</annotation></semantics></math></span> for <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>v</mi><mo>=</mo><mn>2.38</mn></mrow><annotation encoding=\"application/x-tex\">v = 2.38</annotation></semantics></math></span> km/s:</p>\n<table>\n<thead>\n<tr>\n<th>Acceleration</th>\n<th>Track length</th>\n<th>Duration</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>10 g</td>\n<td>28.9 km</td>\n<td>24.3 s</td>\n</tr>\n<tr>\n<td>20 g</td>\n<td>14.4 km</td>\n<td>12.1 s</td>\n</tr>\n<tr>\n<td>30 g</td>\n<td>9.6 km</td>\n<td>8.1 s</td>\n</tr>\n<tr>\n<td>50 g (bulk raw ore)</td>\n<td>5.8 km</td>\n<td>4.9 s</td>\n</tr>\n</tbody></table>\n<p>The lunar driver avoids a vacuum tube, terminal pylon, and atmospheric exit. Manufacturing, deployment, alignment, and teleoperated maintenance still have to be established at scale.</p>\n<p><strong>Polar solar power.</strong></p>\n<p>One spot near the lunar south pole received sunlight about 86% of the time in a study using Kaguya topography.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"28\">[28]</a></sup> A solar plant there would still need a plan for the dark hours.</p>\n<p><strong>The two mass drivers compared.</strong></p>\n<table>\n<thead>\n<tr>\n<th>System</th>\n<th>Exit velocity</th>\n<th>Track length</th>\n<th>Atmosphere</th>\n<th>Power source</th>\n<th>Energy cost/kg</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Terrestrial launcher</td>\n<td>3.0 km/s (assist)</td>\n<td>~30 km (shared bore)</td>\n<td>Dense—requires vacuum tube + terminal</td>\n<td>Grid + pulsed storage</td>\n<td>$3.45–7.75/kg to orbit (K, including propellant)</td>\n</tr>\n<tr>\n<td>Lunar mass driver</td>\n<td>2.38 km/s (escape)</td>\n<td>~14 km (20g)</td>\n<td>None</td>\n<td>Polar solar (site-dependent)</td>\n<td>~$0.03–0.07/kg to escape</td>\n</tr>\n</tbody></table>\n<p>At the same electricity price, 115–155 kWh/kg from Earth is about 90–140 times the Moon&#39;s 1.12–1.31 kWh/kg. The Moon&#39;s figure starts with refined cargo and stops at escape. Neither figure prices delivery to the building site.</p>"},{"id":"K","title":"What Would a Customer Pay?","html":"<p><em>With few flights per vehicle, the cost of the ship can dwarf the electricity bill.</em></p>\n<p><strong>How much vehicle travels with a tonne of cargo?</strong> Allow the hydrogen–oxygen engine 7.7 km/s. The mass ratio is <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>m</mi><mn>0</mn></msub><mi mathvariant=\"normal\">/</mi><msub><mi>m</mi><mi>f</mi></msub><mo>=</mo><msup><mi>e</mi><mrow><mn>7700</mn><mi mathvariant=\"normal\">/</mi><mn>4560</mn></mrow></msup><mo>≈</mo><mn>5.4</mn></mrow><annotation encoding=\"application/x-tex\">m_0/m_f = e^{7700/4560} \\approx 5.4</annotation></semantics></math></span>. Let <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>f</mi><mi>d</mi></msub></mrow><annotation encoding=\"application/x-tex\">f_d</annotation></semantics></math></span> be the dry vehicle mass divided by the total at launch. As the vehicle gets heavier, the small fraction left for payload shrinks quickly. For a mass ratio <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>R</mi></mrow><annotation encoding=\"application/x-tex\">R</annotation></semantics></math></span>, each tonne of cargo requires <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi mathvariant=\"normal\">/</mi><mo stretchy=\"false\">(</mo><mn>1</mn><mi mathvariant=\"normal\">/</mi><mi>R</mi><mo>−</mo><msub><mi>f</mi><mi>d</mi></msub><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">1/(1/R-f_d)</annotation></semantics></math></span> tonnes at launch.</p>\n<table>\n<thead>\n<tr>\n<th>Dry fraction</th>\n<th>Mass ratio</th>\n<th>Launched mass per t delivered</th>\n<th>Notes</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>8% (aggressive drone-bus)</td>\n<td>5.4</td>\n<td>9.5 t/t</td>\n<td>Minimal structure, no crew systems</td>\n</tr>\n<tr>\n<td>10% (lean drone-bus)</td>\n<td>5.4</td>\n<td>11.8 t/t</td>\n<td>Reference cargo vehicle</td>\n</tr>\n<tr>\n<td>12% (robust drone-bus)</td>\n<td>5.4</td>\n<td>15.4 t/t</td>\n<td>Heavier TPS, wider margins</td>\n</tr>\n<tr>\n<td>15% (human-rated shuttle)</td>\n<td>5.4</td>\n<td>28.7 t/t</td>\n<td>Life support, redundancy, runway landing gear</td>\n</tr>\n</tbody></table>\n<p>At 15% dry mass, delivering one tonne takes nearly 29 tonnes at launch. That is why the proposal separates crew and freight.</p>\n<p><strong>Energy per delivered tonne.</strong> Take the 10% row. Each kilogram of cargo needs 9.62 kg of propellant. At 5.5 parts oxygen to one of hydrogen, that means 1.48 kg of hydrogen and 8.14 kg of oxygen. Apply M&#39;s launch efficiencies, 55.2–57.5 kWh/kg for electrolysis, 10–13 for liquefying hydrogen and an assumed 0.25 for oxygen.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"32\">[32]</a></sup></p>\n<table>\n<thead>\n<tr>\n<th>Component</th>\n<th>Energy (MWh/t)</th>\n<th>Cost at $0.05/kWh</th>\n<th>Cost at $0.03/kWh</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Launcher electricity</td>\n<td>22.0–25.6</td>\n<td>$1.10–1.28/kg</td>\n<td>$0.66–0.77/kg</td>\n</tr>\n<tr>\n<td>H₂ electrolysis<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"29\">[29]</a></sup></td>\n<td>81.7–85.1</td>\n<td>$4.08–4.25/kg</td>\n<td>$2.45–2.55/kg</td>\n</tr>\n<tr>\n<td>H₂ and O₂ liquefaction<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"30\">[30]</a></sup></td>\n<td>16.8–21.3</td>\n<td>$0.84–1.06/kg</td>\n<td>$0.50–0.64/kg</td>\n</tr>\n<tr>\n<td><strong>Calculated total</strong></td>\n<td><strong>120.5–132.0</strong></td>\n<td><strong>$6.02–6.60/kg</strong></td>\n<td><strong>$3.61–3.96/kg</strong></td>\n</tr>\n<tr>\n<td>Wider planning range for G and L</td>\n<td>115–155</td>\n<td>$5.75–7.75/kg</td>\n<td>$3.45–4.65/kg</td>\n</tr>\n</tbody></table>\n<p><strong>Infrastructure amortisation.</strong> Start with two assumed prices for a freight facility and spread each over thirty years, before interest. StarTram is an earlier proposal with a different design.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"22\">[22]</a></sup></p>\n<table>\n<thead>\n<tr>\n<th>Annual throughput</th>\n<th>$20B facility (30-yr)</th>\n<th>$50B facility (30-yr)</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>100,000 t/yr</td>\n<td>$6.7/kg</td>\n<td>$16.7/kg</td>\n</tr>\n<tr>\n<td>300,000 t/yr</td>\n<td>$2.2/kg</td>\n<td>$5.6/kg</td>\n</tr>\n</tbody></table>\n<p><strong>How many times can we use a vehicle?</strong> Consider a larger vehicle delivering 100 t of cargo on every flight. Divide its purchase price by all the kilograms it delivers over its life, before financing or maintenance.</p>\n<table>\n<thead>\n<tr>\n<th>Vehicle build cost</th>\n<th>50 flights</th>\n<th>100 flights</th>\n<th>500 flights</th>\n<th>2,000 flights</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>$200M</td>\n<td>$40/kg</td>\n<td>$20/kg</td>\n<td>$4/kg</td>\n<td>$1/kg</td>\n</tr>\n<tr>\n<td>$500M</td>\n<td>$100/kg</td>\n<td>$50/kg</td>\n<td>$10/kg</td>\n<td>$2.50/kg</td>\n</tr>\n<tr>\n<td>$1B</td>\n<td>$200/kg</td>\n<td>$100/kg</td>\n<td>$20/kg</td>\n<td>$5/kg</td>\n</tr>\n</tbody></table>\n<p>A real fare must also cover inspection of the heat shield, engine overhaul, handling, loading and labour. I allow $50–250/kg for the vehicle and operations in the early years.</p>\n<p><strong>A fare to orbit.</strong> Adding the first three rows independently gives $60–295/kg. I would budget roughly $100–300/kg for the first generation. The later figures are targets for other fleets and reuse rates.</p>\n<table>\n<thead>\n<tr>\n<th>Component</th>\n<th>Estimated range ($/kg)</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Energy (electricity + propellant)</td>\n<td>$5–15</td>\n</tr>\n<tr>\n<td>Launcher amortisation</td>\n<td>$5–30</td>\n</tr>\n<tr>\n<td>Bridge vehicle + operations</td>\n<td>$50–250</td>\n</tr>\n<tr>\n<td><strong>Total to LEO (first generation)</strong></td>\n<td><strong>$100–300</strong></td>\n</tr>\n<tr>\n<td><strong>Mature operations (500+ reuses)</strong></td>\n<td><strong>$20–80</strong></td>\n</tr>\n<tr>\n<td><strong>Long-run asymptote (2,000+ reuses)</strong></td>\n<td><strong>$20–50</strong></td>\n</tr>\n</tbody></table>\n<p>The $100–300/kg estimate assumes small fleets and few reuses. The $20–50/kg target needs thousands of flights per vehicle, days between flights, vehicle capital costs around $2–10/kg and launcher costs below a dollar per kilogram. Those last figures depend on the volume of paying freight. Our weakest evidence is what it will cost to get a vehicle ready to fly again.</p>"},{"id":"L","title":"How Fast Could a City Fill?","html":"<p>There are three separate journeys here. Lunar material becomes housing. Earth supplies the things the new workshops cannot yet make. People need passage. A room can be ready years before anyone can afford to live in it.</p>\n<p>The UN&#39;s 2022 medium projection, with world population near 10.4 billion in the 2080s, provides a sense of scale.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"31\">[31]</a></sup> The following settlement scenario is mine.</p>\n<p><strong>Inputs.</strong></p>\n<ul>\n<li>Lunar escape velocity: 2,376 m/s; specific launch energy <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mfrac><mn>1</mn><mn>2</mn></mfrac><msubsup><mi>v</mi><mrow><mi>e</mi><mi>s</mi><mi>c</mi></mrow><mn>2</mn></msubsup><mo>=</mo><mn>2.82</mn></mrow><annotation encoding=\"application/x-tex\">\\tfrac{1}{2}v_{esc}^2 = 2.82</annotation></semantics></math></span> MJ/kg = 0.784 kWh/kg.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"9\">[9]</a></sup></li>\n<li>Earth solar intercept: ~173,000 TW continuously.</li>\n<li>Hydrolox model using a 465 s vacuum specific impulse<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"6\">[6]</a></sup> and an assumed 5.5 parts oxygen per part hydrogen by mass. See also the RL10.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"19\">[19]</a></sup></li>\n<li>DOE electrolysis: 55.2–57.5 kWh/kg H₂; liquefaction: 10–13 kWh/kg H₂.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"29\">[29]</a></sup><sup><a href=\"#\" data-ref=\"Refs\" data-num=\"30\">[30]</a></sup><sup><a href=\"#\" data-ref=\"Refs\" data-num=\"32\">[32]</a></sup></li>\n<li>Bridge planning range: ~115–155 kWh/kg delivered to LEO (launcher electricity + electrolysis + liquefaction).</li>\n<li>NREL 2024 utility PV capacity factor: 21.4–34.0%.</li>\n</ul>\n<p><strong>Housing.</strong> A building in the essay uses 135,000 t of lunar material for ten thousand people. Here I allow 225,000 t for the same number, or 22.5 t per place. That heavier assumption gives the construction rates below. Start by holding imports from Earth at 1.5 t per person.</p>\n<table>\n<thead>\n<tr>\n<th>Year</th>\n<th>Lunar exports</th>\n<th>Habitats/yr</th>\n<th>New places/yr</th>\n<th>Cargo from Earth at 1.5 t per place</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>2070</td>\n<td>0.5 Mt/yr</td>\n<td>2.2</td>\n<td>22,000</td>\n<td>33,000 t/yr</td>\n</tr>\n<tr>\n<td>2090</td>\n<td>10 Mt/yr</td>\n<td>44</td>\n<td>444,000</td>\n<td>667,000 t/yr</td>\n</tr>\n<tr>\n<td>2100</td>\n<td>50 Mt/yr</td>\n<td>222</td>\n<td>2.22 M</td>\n<td>3.33 Mt/yr</td>\n</tr>\n<tr>\n<td>2120</td>\n<td>200 Mt/yr</td>\n<td>889</td>\n<td>8.89 M</td>\n<td>13.3 Mt/yr</td>\n</tr>\n<tr>\n<td>2150</td>\n<td>500 Mt/yr</td>\n<td>2,222</td>\n<td>22.2 M</td>\n<td>33.3 Mt/yr</td>\n</tr>\n</tbody></table>\n<p>At that rate the spacecraft leaving Earth would have to carry 33.3 million tonnes in 2150. The assumed service can carry ten million.</p>\n<p><strong>What can the city make for itself?</strong> Suppose the amount imported per new resident, <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>c</mi><mi>E</mi></msub></mrow><annotation encoding=\"application/x-tex\">c_E</annotation></semantics></math></span>, falls as annual lunar exports <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>L</mi></mrow><annotation encoding=\"application/x-tex\">L</annotation></semantics></math></span> rise. I use <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>c</mi><mn>0</mn></msub></mrow><annotation encoding=\"application/x-tex\">c_0</annotation></semantics></math></span> for the starting cargo per person, <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>c</mi><mi>min</mi><mo>⁡</mo></msub></mrow><annotation encoding=\"application/x-tex\">c_{\\min}</annotation></semantics></math></span> for the floor, <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>L</mi><mo>∗</mo></msup></mrow><annotation encoding=\"application/x-tex\">L^*</annotation></semantics></math></span> for the halfway point and <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>α</mi></mrow><annotation encoding=\"application/x-tex\">\\alpha</annotation></semantics></math></span> for the steepness of the decline.</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>c</mi><mi>E</mi></msub><mo stretchy=\"false\">(</mo><mi>L</mi><mo stretchy=\"false\">)</mo><mo>=</mo><msub><mi>c</mi><mi>min</mi><mo>⁡</mo></msub><mo>+</mo><mfrac><mrow><msub><mi>c</mi><mn>0</mn></msub><mo>−</mo><msub><mi>c</mi><mi>min</mi><mo>⁡</mo></msub></mrow><mrow><mn>1</mn><mo>+</mo><mo stretchy=\"false\">(</mo><mi>L</mi><mi mathvariant=\"normal\">/</mi><msup><mi>L</mi><mo>∗</mo></msup><msup><mo stretchy=\"false\">)</mo><mi>α</mi></msup></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">c_E(L) = c_{\\min} + \\frac{c_0 - c_{\\min}}{1 + (L/L^*)^\\alpha}</annotation></semantics></math></span></p>\n<p>with <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>c</mi><mn>0</mn></msub><mo>=</mo><mn>1.5</mn></mrow><annotation encoding=\"application/x-tex\">c_0 = 1.5</annotation></semantics></math></span> t/person, <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>c</mi><mi>min</mi><mo>⁡</mo></msub><mo>=</mo><mn>0.25</mn></mrow><annotation encoding=\"application/x-tex\">c_{\\min} = 0.25</annotation></semantics></math></span> t/person, <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>L</mi><mo>∗</mo></msup><mo>=</mo><mn>100</mn></mrow><annotation encoding=\"application/x-tex\">L^* = 100</annotation></semantics></math></span> Mt/yr, <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>α</mi><mo>=</mo><mn>1.5</mn></mrow><annotation encoding=\"application/x-tex\">\\alpha = 1.5</annotation></semantics></math></span>:</p>\n<table>\n<thead>\n<tr>\n<th>Lunar exports</th>\n<th>Cargo from Earth per new resident</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>10 Mt/yr</td>\n<td>1.46 t</td>\n</tr>\n<tr>\n<td>50 Mt/yr</td>\n<td>1.17 t</td>\n</tr>\n<tr>\n<td>200 Mt/yr</td>\n<td>0.58 t</td>\n</tr>\n<tr>\n<td>500 Mt/yr</td>\n<td>0.35 t</td>\n</tr>\n</tbody></table>\n<p><strong>Can the ships keep up?</strong> Multiply that cargo by the number of new places. A ratio of one means the service can just meet demand.</p>\n<table>\n<thead>\n<tr>\n<th>Year</th>\n<th>Cargo needed from Earth</th>\n<th>Assumed carrying capacity</th>\n<th>Capacity / demand</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>2090</td>\n<td>0.65 Mt/yr</td>\n<td>0.75 Mt/yr</td>\n<td>1.15× (over)</td>\n</tr>\n<tr>\n<td>2100</td>\n<td>2.61 Mt/yr</td>\n<td>2.0 Mt/yr</td>\n<td>0.77×</td>\n</tr>\n<tr>\n<td>2120</td>\n<td>5.12 Mt/yr</td>\n<td>5.0 Mt/yr</td>\n<td><strong>0.98×</strong> (near match)</td>\n</tr>\n<tr>\n<td>2150</td>\n<td>7.84 Mt/yr</td>\n<td>10.0 Mt/yr</td>\n<td>1.28× (over)</td>\n</tr>\n</tbody></table>\n<p>By 2120 the two flows nearly balance. In 2150 there is room to spare for goods, provided the workshops have learned to make as much as assumed.</p>\n<p><strong>How many launchers?</strong> Here a flight carries 100 t of <em>net cargo</em>, twice the illustration in G. A departure every hour for a year means 876,000 t delivered at full availability.</p>\n<table>\n<thead>\n<tr>\n<th>Year</th>\n<th>Cargo from Earth</th>\n<th>Launchers at one flight per hour</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>2100</td>\n<td>2.61 Mt/yr</td>\n<td>~3</td>\n</tr>\n<tr>\n<td>2120</td>\n<td>5.12 Mt/yr</td>\n<td>~6</td>\n</tr>\n<tr>\n<td>2150</td>\n<td>7.84 Mt/yr</td>\n<td>~9</td>\n</tr>\n</tbody></table>\n<p>These flights carry goods. Passenger flights come later in the calculation.</p>\n<p><strong>Power on Earth.</strong> Use K&#39;s 115–155 kWh/kg delivered. The last column compares that electricity with the sunlight reaching the whole planet.</p>\n<table>\n<thead>\n<tr>\n<th>Year</th>\n<th>Earth export</th>\n<th>Average power</th>\n<th>Share of Earth&#39;s intercepted solar</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>2100</td>\n<td>2.61 Mt/yr</td>\n<td>34–46 GW</td>\n<td>0.000020–0.000027%</td>\n</tr>\n<tr>\n<td>2120</td>\n<td>5.12 Mt/yr</td>\n<td>67–91 GW</td>\n<td>0.000039–0.000052%</td>\n</tr>\n<tr>\n<td>2150</td>\n<td>7.84 Mt/yr</td>\n<td>103–139 GW</td>\n<td>0.000059–0.000080%</td>\n</tr>\n</tbody></table>\n<p>O translates average power into installed PV capacity using site capacity factors. Conversion efficiency instead determines the collector area; the two quantities should remain separate.</p>\n<p><strong>Moon-side energy budget (launch only).</strong></p>\n<p>Using <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>E</mi><mrow><mi>l</mi><mi>a</mi><mi>u</mi><mi>n</mi><mi>c</mi><mi>h</mi></mrow></msub><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><msubsup><mi>v</mi><mrow><mi>e</mi><mi>s</mi><mi>c</mi></mrow><mn>2</mn></msubsup><mi mathvariant=\"normal\">/</mi><msub><mi>η</mi><mrow><mi>l</mi><mi>a</mi><mi>u</mi><mi>n</mi><mi>c</mi><mi>h</mi><mi>e</mi><mi>r</mi></mrow></msub></mrow><annotation encoding=\"application/x-tex\">E_{launch} = \\tfrac{1}{2}v_{esc}^2 / \\eta_{launcher}</annotation></semantics></math></span> at <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>η</mi><mo>=</mo><mn>70</mn><mi mathvariant=\"normal\">%</mi></mrow><annotation encoding=\"application/x-tex\">\\eta = 70\\%</annotation></semantics></math></span>:</p>\n<table>\n<thead>\n<tr>\n<th>Lunar export</th>\n<th>Launch power only</th>\n<th>Share of Moon&#39;s intercepted solar (~12.9 PW)</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>50 Mt/yr</td>\n<td>6.4 GW</td>\n<td>0.000050%</td>\n</tr>\n<tr>\n<td>200 Mt/yr</td>\n<td>25.6 GW</td>\n<td>0.000198%</td>\n</tr>\n<tr>\n<td>500 Mt/yr</td>\n<td>63.9 GW</td>\n<td>0.000496%</td>\n</tr>\n</tbody></table>\n<p>The launch costs less energy than making the material. <a href=\"#\" data-ref=\"P\">P</a> gives the processing estimates.</p>\n<p><strong>How many people might want a home?</strong> Take the following population targets as a test of the building programme. Natural growth of 1.5% a year alone would turn 16 million people in 2100 into about 71 million by 2200. The larger numbers require migration as well.</p>\n<table>\n<thead>\n<tr>\n<th>Year</th>\n<th>Illustrative population off Earth</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>2100</td>\n<td>~16 million</td>\n</tr>\n<tr>\n<td>2120</td>\n<td>~132 million</td>\n</tr>\n<tr>\n<td>2150</td>\n<td>~780 million</td>\n</tr>\n<tr>\n<td>~2157</td>\n<td>~1 billion</td>\n</tr>\n<tr>\n<td>2200</td>\n<td>~3.3 billion</td>\n</tr>\n</tbody></table>\n<p>Start with no homes in 2070 and let annual exports rise in straight lines between the dates above. Even with enough parts from Earth, that gives room for 18 million people by 2100, 129 million by 2120 and 596 million by 2150. Already we are short.</p>\n<p>Hold exports at 500 Mt/yr for the next fifty years and we can house another 1.11 billion. That brings us to 1.71 billion by 2200. The larger population needs more exports, lighter homes or other sources of material. Births save a fare. They still require a room.</p>\n<p><strong>What if every new resident had to travel?</strong> Take the 22.2 million places added in 2150. Let <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>m</mi><mrow><mi>p</mi><mi>a</mi><mi>x</mi></mrow></msub></mrow><annotation encoding=\"application/x-tex\">m_{pax}</annotation></semantics></math></span> be the mass needed for each passenger, including a share of the vehicle, life support, supplies and luggage. Add the industrial cargo <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>c</mi><mi>E</mi></msub></mrow><annotation encoding=\"application/x-tex\">c_E</annotation></semantics></math></span> separately. The last column assumes 100 t per flight and 90% availability. I use unrounded masses and round the number of launchers up. Each can carry 0.7884 Mt/yr.</p>\n<table>\n<thead>\n<tr>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>m</mi><mrow><mi>p</mi><mi>a</mi><mi>x</mi></mrow></msub></mrow><annotation encoding=\"application/x-tex\">m_{pax}</annotation></semantics></math></span> (t/person)</th>\n<th>Passenger mass (Mt/yr)</th>\n<th>Goods (Mt/yr)</th>\n<th>Total from Earth (Mt/yr)</th>\n<th>Launchers required</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>0.2 (minimal ferry)</td>\n<td>4.44</td>\n<td>7.84</td>\n<td>12.28</td>\n<td>16</td>\n</tr>\n<tr>\n<td>0.5</td>\n<td>11.11</td>\n<td>7.84</td>\n<td>18.95</td>\n<td>25</td>\n</tr>\n<tr>\n<td>1.0</td>\n<td>22.22</td>\n<td>7.84</td>\n<td>30.06</td>\n<td>39</td>\n</tr>\n<tr>\n<td>2.0 (full shuttle overhead)</td>\n<td>44.44</td>\n<td>7.84</td>\n<td>52.28</td>\n<td>67</td>\n</tr>\n</tbody></table>\n<p>At the high end, passenger transport alone needs nearly six times as much lift as the workshops. Spread the total over twenty sites and each needs three to four launchers flying hourly. Even the lightest case exceeds the assumed capacity of ten million tonnes a year. Filling every new home immediately would take more flights or more residents born there.</p>"},{"id":"M","title":"The Weight of an Empty Ship","html":"<p><em>A heavier reusable vehicle needs more propellant, which adds weight of its own. This appendix follows that compounding cost through the energy budget.</em></p>\n<p><strong>Where does the electricity go?</strong> Work per kilogram launched and work per kilogram of cargo are different. The figures in the table below are per kilogram of cargo.</p>\n<ol>\n<li><strong>Launch.</strong> Kinetic energy plus the energy of the climb give <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>E</mi><mrow><mi>t</mi><mi>h</mi><mi>r</mi><mi>o</mi><mi>w</mi></mrow></msub><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><msup><mi>v</mi><mn>2</mn></msup><mo>+</mo><mi>g</mi><mi>h</mi></mrow><annotation encoding=\"application/x-tex\">E_{throw} = \\tfrac{1}{2}v^2 + gh</annotation></semantics></math></span>. At 3 km/s and 20 km, with 60–70% efficiency, the launcher draws 1.9–2.2 kWh for every kilogram it accelerates.</li>\n<li><strong>Making hydrogen.</strong> Electrolysis takes about 57.5 kWh per kilogram of hydrogen.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"29\">[29]</a></sup><sup><a href=\"#\" data-ref=\"Refs\" data-num=\"32\">[32]</a></sup></li>\n<li><strong>Liquefying the propellants.</strong> Allow 13 kWh per kilogram of hydrogen<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"30\">[30]</a></sup> and 0.25 kWh per kilogram of oxygen.</li>\n</ol>\n<p><strong>Sensitivity to dry mass.</strong> Here the engine supplies 7.3 km/s after a 400 m/s turn allowance. Assume a specific impulse of 465 s and 5.5 kg of oxygen per kilogram of hydrogen. The launcher runs at 70% efficiency. At 60% its column rises by a sixth and the totals by about 3%.</p>\n<table>\n<thead>\n<tr>\n<th>Reusable stage dry fraction</th>\n<th>Launched mass per kg payload</th>\n<th>Propellant per kg payload</th>\n<th>Launcher energy (kWh/kg)</th>\n<th>Propellant energy (kWh/kg)</th>\n<th><strong>Total (kWh/kg)</strong></th>\n</tr>\n</thead>\n<tbody><tr>\n<td>0.08 (aggressive drone-bus)</td>\n<td>8.22</td>\n<td>6.56</td>\n<td>15.3</td>\n<td>72.5</td>\n<td><strong>87.8</strong></td>\n</tr>\n<tr>\n<td>0.10 (lean drone-bus)</td>\n<td>9.83</td>\n<td>7.85</td>\n<td>18.3</td>\n<td>86.8</td>\n<td><strong>105.1</strong></td>\n</tr>\n<tr>\n<td>0.12 (robust drone-bus)</td>\n<td>12.24</td>\n<td>9.77</td>\n<td>22.8</td>\n<td>108.0</td>\n<td><strong>130.8</strong></td>\n</tr>\n<tr>\n<td>0.15 (human-rated shuttle)</td>\n<td>19.33</td>\n<td>15.43</td>\n<td>36.0</td>\n<td>170.7</td>\n<td><strong>206.7</strong></td>\n</tr>\n</tbody></table>\n<p>Near 20% dry mass the vehicle runs out of payload. Even the move from 10% to 15% nearly doubles the electricity per kilogram delivered. Most of it goes into propellant.</p>\n<p><strong>NTP comparison.</strong> For NTP (<span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>I</mi><mrow><mi>s</mi><mi>p</mi></mrow></msub></mrow><annotation encoding=\"application/x-tex\">I_{sp}</annotation></semantics></math></span> = 900 s, hydrogen monopropellant) at 7.3 km/s insertion, mass ratios fall sharply but hydrogen production remains large:</p>\n<table>\n<thead>\n<tr>\n<th>NTP dry fraction</th>\n<th>Launched mass per kg payload</th>\n<th>H₂ propellant per kg payload</th>\n<th>Total energy (kWh/kg)</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>0.10</td>\n<td>2.67</td>\n<td>1.50</td>\n<td>110.8</td>\n</tr>\n<tr>\n<td>0.15</td>\n<td>2.96</td>\n<td>1.66</td>\n<td>122.9</td>\n</tr>\n<tr>\n<td>0.20</td>\n<td>3.37</td>\n<td>1.90</td>\n<td>140.0</td>\n</tr>\n</tbody></table>\n<p>The NTP table uses stage-based dry fraction (structure divided by structure plus propellant); hydrolox uses gross-based dry fraction (structure divided by total launched mass). Do not compare equal-numbered rows directly. NTP reduces propellant mass, but producing hydrogen still costs energy. Its stated benefits concern mass and trip time.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"7\">[7]</a></sup></p>"},{"id":"N","title":"What Would Earth Still Carry?","html":"<p><strong>The sky.</strong> <a href=\"#\" data-ref=\"I\">Appendix I</a> compares the exhaust. The test is whether launches delay ozone recovery. The 2022 assessment projects a return to 1980 levels around 2040 for the near-global average, 2045 in the Arctic and 2066 in the Antarctic.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"3\">[3]</a></sup><sup><a href=\"#\" data-ref=\"Refs\" data-num=\"33\">[33]</a></sup></p>\n<p><em>Re-entry metals.</em> Measurements find spacecraft metals in stratospheric aerosols. Thousands of annual returns require atmospheric monitoring, materials selection, ablation management, and planned re-entry corridors.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"4\">[4]</a></sup></p>\n<p><em>Orbital traffic.</em> NASA and U.S. Government standards set disposal and debris-mitigation requirements. Hourly operations need traffic management and reliable disposal within the limited useful corridors.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"16\">[16]</a></sup></p>\n<p><em>Land and water.</em> At roughly 8 Mt/yr of complexity exports, O implies hundreds of gigawatts of installed PV. Solar land, electrolysis water, and cryogenic plants all require siting, investment, and permits. <a href=\"#\" data-ref=\"O\">Appendix O</a> <sup><a href=\"#\" data-ref=\"Refs\" data-num=\"17\">[17]</a></sup></p>\n<p><em>Nuclear propulsion.</em> Earth-adjacent fission operations require launch approval, operational safeguards, and an end-state disposal plan. The IAEA/UNCOPUOS framework provides the international baseline.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"7\">[7]</a></sup> <sup><a href=\"#\" data-ref=\"Refs\" data-num=\"34\">[34]</a></sup></p>\n<p>The comparison has to include the industry that would otherwise have been built here. Cleaner launches alone cannot establish the case for conservation.</p>"},{"id":"O","title":"Earth-Side PV Sizing at Industrial Peak","html":"<p><em>How much solar generation does Earth actually need to power the bridge at full scale?</em></p>\n<p>For the solar illustration, choose 116 kWh per kilogram delivered to low Earth orbit, near the low end of K&#39;s planning range. Use L&#39;s unrounded goods flows. Passenger flights and storage losses would add to this bill.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"32\">[32]</a></sup></p>\n<table>\n<thead>\n<tr>\n<th>Year</th>\n<th>Earth export (Mt/yr)</th>\n<th>Energy (TWh/yr)</th>\n<th>Avg power (GW)</th>\n<th>PV nameplate at CF=21.4% (GW)</th>\n<th>PV nameplate at CF=34.0% (GW)</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>2100</td>\n<td>2.61</td>\n<td>~303</td>\n<td>~35</td>\n<td>~161</td>\n<td>~102</td>\n</tr>\n<tr>\n<td>2120</td>\n<td>5.12</td>\n<td>~594</td>\n<td>~68</td>\n<td>~317</td>\n<td>~200</td>\n</tr>\n<tr>\n<td>2150</td>\n<td>7.84</td>\n<td>~909</td>\n<td>~104</td>\n<td>~485</td>\n<td>~305</td>\n</tr>\n</tbody></table>\n<p><strong>Scale.</strong> Earth intercepts about <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1.74</mn><mo>×</mo><msup><mn>10</mn><mn>17</mn></msup></mrow><annotation encoding=\"application/x-tex\">1.74\\times10^{17}</annotation></semantics></math></span> W of sunlight. The 2150 case uses 104 GW on average, roughly <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>6</mn><mo>×</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>5</mn></mrow></msup></mrow><annotation encoding=\"application/x-tex\">6\\times10^{-5}</annotation></semantics></math></span> per cent of that input. At the table&#39;s capacity factors it requires 305–485 GW of installed PV. For scale, global installed PV reached about 1.6 TW by the end of 2023<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"37\">[37]</a></sup>.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"35\">[35]</a></sup> <sup><a href=\"#\" data-ref=\"Refs\" data-num=\"36\">[36]</a></sup></p>\n<p>NREL ATB 2024 utility-scale PV capacity factors range from 21.4% (resource class 10) to 34.0% (resource class 1), used as bounding cases above.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"37\">[37]</a></sup></p>"},{"id":"P","title":"Lunar ISRU Energy Intensity","html":"<p><em>How much electricity does it take to get oxygen out of a rock?</em></p>\n<p>Lunar launch uses about 0.78 kWh/kg kinetically, or 1.12–1.31 kWh/kg at 60–70% efficiency. The more demanding task is producing metals, glass, and oxygen from regolith. See <a href=\"#\" data-ref=\"H\">Appendix H</a>.</p>\n<p>W. E. Larson reports a figure of about 400 kWh per kilogram of oxygen for early NASA prototypes.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"38\">[38]</a></sup> If 100 million tonnes of oxygen a year were produced at that intensity, the average power would be about 4.6 TW. That one process would use more than seventy times the power needed to launch the full 500 million tonnes in L.</p>\n<p>The outcome turns on the chemistry, how well the minerals can be separated and how much heat can be recovered. NASA&#39;s GaLORE work explores one route.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"39\">[39]</a></sup></p>\n<table>\n<thead>\n<tr>\n<th>Lunar process</th>\n<th>Energy intensity</th>\n<th>Notes</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Mass driver launch</td>\n<td>~1.1 kWh/kg</td>\n<td>Kinetic + efficiency losses; the easy part</td>\n</tr>\n<tr>\n<td>Oxygen extraction (early prototypes)</td>\n<td>~400 kWh/kg O₂</td>\n<td>Larson&#39;s annualised estimate</td>\n</tr>\n<tr>\n<td>Metal smelting (analogous)</td>\n<td>~15–25 kWh/kg</td>\n<td>Terrestrial aluminium smelting analogue</td>\n</tr>\n<tr>\n<td>Total processing (speculative mature)</td>\n<td>~30–100 kWh/kg</td>\n<td>High uncertainty; depends on beneficiation breakthroughs</td>\n</tr>\n</tbody></table>\n<p>At the speculative 30–100 kWh/kg for a mature mix of products, processing 500 million tonnes a year would still take about 1.7–5.7 TW on average.</p>"},{"id":"Q","title":"How the Bridge Changes the SSTO Mass Budget","html":"<p><em>The launcher is the first stage—made of bedrock and electricity instead of aluminium and kerosene, used thousands of times, never discarded.</em></p>\n<p>What remains for cargo after we have paid for the structure? This is the single-stage-to-orbit (SSTO) question.</p>\n<p><strong>The SSTO mass budget.</strong> For a reusable vehicle with dry fraction <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>f</mi><mi>d</mi></msub></mrow><annotation encoding=\"application/x-tex\">f_d</annotation></semantics></math></span> (structure as a fraction of gross liftoff mass), the payload fraction is:</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>f</mi><mrow><mi>p</mi><mi>a</mi><mi>y</mi><mi>l</mi><mi>o</mi><mi>a</mi><mi>d</mi></mrow></msub><mo>=</mo><mfrac><mn>1</mn><mi>R</mi></mfrac><mo>−</mo><msub><mi>f</mi><mi>d</mi></msub></mrow><annotation encoding=\"application/x-tex\">f_{payload} = \\frac{1}{R} - f_d</annotation></semantics></math></span></p>\n<p>where <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>R</mi><mo>=</mo><msup><mi>e</mi><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi><mi mathvariant=\"normal\">/</mi><msub><mi>v</mi><mi>e</mi></msub></mrow></msup></mrow><annotation encoding=\"application/x-tex\">R = e^{\\Delta v / v_e}</annotation></semantics></math></span> is the mass ratio. If <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>f</mi><mrow><mi>p</mi><mi>a</mi><mi>y</mi><mi>l</mi><mi>o</mi><mi>a</mi><mi>d</mi></mrow></msub><mo>≤</mo><mn>0</mn></mrow><annotation encoding=\"application/x-tex\">f_{payload} \\leq 0</annotation></semantics></math></span>, the vehicle cannot reach orbit with any useful cargo.</p>\n<table>\n<thead>\n<tr>\n<th>Scenario</th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">\\Delta v</annotation></semantics></math></span></th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>I</mi><mrow><mi>s</mi><mi>p</mi></mrow></msub></mrow><annotation encoding=\"application/x-tex\">I_{sp}</annotation></semantics></math></span></th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>v</mi><mi>e</mi></msub></mrow><annotation encoding=\"application/x-tex\">v_e</annotation></semantics></math></span></th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>R</mi></mrow><annotation encoding=\"application/x-tex\">R</annotation></semantics></math></span></th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi mathvariant=\"normal\">/</mi><mi>R</mi></mrow><annotation encoding=\"application/x-tex\">1/R</annotation></semantics></math></span></th>\n<th>Payload at 8% dry</th>\n<th>Payload at 10% dry</th>\n<th>Payload at 12% dry</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Ground SSTO, kerolox avg</td>\n<td>9.2 km/s</td>\n<td>330 s</td>\n<td>3.24 km/s</td>\n<td>17.2</td>\n<td>5.8%</td>\n<td><strong>−2.2%</strong></td>\n<td><strong>−4.2%</strong></td>\n<td><strong>−6.2%</strong></td>\n</tr>\n<tr>\n<td>Ground SSTO, hydrolox avg</td>\n<td>9.2 km/s</td>\n<td>420 s</td>\n<td>4.12 km/s</td>\n<td>9.3</td>\n<td>10.7%</td>\n<td>2.7%</td>\n<td>0.7%</td>\n<td><strong>−1.3%</strong></td>\n</tr>\n<tr>\n<td><strong>Bridge cargo, vacuum hydrolox</strong></td>\n<td><strong>7.2 km/s</strong></td>\n<td><strong>465 s</strong></td>\n<td><strong>4.56 km/s</strong></td>\n<td><strong>4.85</strong></td>\n<td><strong>20.6%</strong></td>\n<td><strong>12.6%</strong></td>\n<td><strong>10.6%</strong></td>\n<td><strong>8.6%</strong></td>\n</tr>\n<tr>\n<td>Bridge human, vacuum hydrolox</td>\n<td>7.8 km/s</td>\n<td>465 s</td>\n<td>4.56 km/s</td>\n<td>5.53</td>\n<td>18.1%</td>\n<td>10.1%</td>\n<td>8.1%</td>\n<td>6.1%</td>\n</tr>\n</tbody></table>\n<p>With a 10% dry vehicle, the ground hydrogen case leaves seven kilograms of cargo per tonne at launch. The assisted cargo case leaves 106. Some of that gain comes from the shorter burn and some from assuming a more efficient engine (D2). The ground cases here use performance averaged over the climb.</p>\n<p>The challenge is fitting a reusable vehicle into the remaining 10%. The X-33 programme&#39;s composite hydrogen tank shows how unforgiving that allowance can be.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"5\">[5]</a></sup> Halcyon also has to survive the cargo exit in C3.</p>\n<p><strong>Other starting points.</strong> A release from an aircraft at 250 m/s and 10 km already buys about 3% of orbital speed. A much faster release into dense air raises the pressure on the vehicle. Meridian&#39;s wager is that we can move both the starting height and the speed.</p>"},{"id":"R","title":"What Would Change My Mind?","html":"<p>Recorded July 2026. Some of these questions have dates. Others can be checked today.</p>\n<p><strong>R.1. Is the sky a limit? By 2035.</strong> If hydrocarbon launch activity grows tenfold from the study baseline and measurements show no detectable setback to ozone recovery attributable to launches, the environmental case weakens. Track the fuel mix and soot as well as the flight count (I, N). The bridge would still be the railroad. The horse would be healthier than claimed.</p>\n<p><strong>R.2. The fare, by 2040.</strong> If sustained commercial prices have yet to reach roughly $200/kg, the first lunar works fall behind schedule. If they fall well below $50/kg and the sky can bear the traffic, Meridian may have to wait until the world wants 400–1,000 times the spacecraft mass it launched in 2024. The case then rests on the volume of freight.</p>\n<p><strong>R.3. The pylon, by 2045.</strong> If commercial volumes of carbon nanotube fibre have yet to pass about 10 GPa in sustained tension, I would put the twenty-kilometre exit back a generation and look to the <a href=\"#\" data-ref=\"F2\">angled freight route in F2</a>. A dynamic laboratory result at 14 GPa answers a different question (<a href=\"#\" data-ref=\"F\">F</a>).</p>\n<p><strong>R.4. The arithmetic, today.</strong> Check the 9.2 km/s launch budget against 7.8 km/s in orbit (<a href=\"#\" data-ref=\"B\">B</a>), the air below twenty kilometres (A) and the two right triangles in C2. The passenger flight trades 7 m/s of climb for 100 m/s sideways. Freight trades 42 for 500. A reader with a spreadsheet can attack every number in this entry this afternoon. That is the point.</p>\n<p><strong>R.5. The price of the bricks.</strong> Four cents a kilogram pays for launch electricity at the assumed price (J). Watch the energy needed to extract oxygen from lunar soil (P). If that fails to fall by at least an order of magnitude from the early 400 kWh/kg figure, I expect the Moon to remain a laboratory and the cities to wait. I have no honest date for that test.</p>\n<p><strong>Declared interest, July 2026.</strong> The author holds no commercial stake in this architecture. He intends to build an Age of Wonders infrastructure group making access bets across the sectors this canon names. The register exists so that intention can never quietly grade its own homework.</p>"},{"id":"Refs","title":"References","html":"<p><em>Numbered in order of first citation.</em></p>\n<p><span id=\"ref-1\">[1]</span> Sutton, G.P. &amp; Biblarz, O. (2017). <em>Rocket Propulsion Elements</em> (9th ed.). Wiley. Representative launch-to-orbit velocity budgets and loss breakdowns.</p>\n<p><span id=\"ref-2\">[2]</span> Tsiolkovsky, K.E. (1903). &quot;Exploration of Outer Space by Means of Rocket Devices.&quot; <em>Nauchnoye Obozreniye.</em> The exponential mass-ratio relation <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi><mo>=</mo><msub><mi>v</mi><mi>e</mi></msub><mi>ln</mi><mo>⁡</mo><mo stretchy=\"false\">(</mo><msub><mi>m</mi><mn>0</mn></msub><mi mathvariant=\"normal\">/</mi><msub><mi>m</mi><mi>f</mi></msub><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">\\Delta v = v_e \\ln(m_0/m_f)</annotation></semantics></math></span>.</p>\n<p><span id=\"ref-3\">[3]</span> Maloney, C.M., Portmann, R.W., Ross, M.N. &amp; Rosenlof, K.H. (2022). <a href=\"https://doi.org/10.1029/2021JD036373\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;The Climate and Ozone Impacts of Black Carbon Emissions From Global Rocket Launches.&quot;</a> <em>Journal of Geophysical Research: Atmospheres</em> 127(12). The tenfold comparison concerns black carbon emissions relative to the study baseline.</p>\n<p><span id=\"ref-4\">[4]</span> Murphy, D.M. et al. (2023). <a href=\"https://pmc.ncbi.nlm.nih.gov/articles/PMC10614211/\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Metals from spacecraft reentry in stratospheric aerosol particles.&quot;</a> <em>Proceedings of the National Academy of Sciences</em> 120(43), e2313374120. Direct measurement of spacecraft-origin metals in stratospheric aerosol; ~10% of sampled particles carried aerospace alloy signatures.</p>\n<p><span id=\"ref-5\">[5]</span> Sierra Space. <a href=\"https://www.sierraspace.com/dream-chaser/\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Dream Chaser.&quot;</a> A lifting body designed for runway return. For the X-33 tank failure see NASA, <a href=\"https://www.nasa.gov/wp-content/uploads/2023/10/fy-2000-performance-report.pdf#page=153\" target=\"_blank\" rel=\"noopener noreferrer\"><em>FY 2000 Performance Report</em></a>, X-33 section.</p>\n<p><span id=\"ref-6\">[6]</span> European Space Agency (2005). <a href=\"https://www.esa.int/Enabling_Support/Space_Transportation/Testing_the_new_Vinci_engine\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Testing the new Vinci engine.&quot;</a> A design specific impulse of 465 s in vacuum for a cryogenic upper stage.</p>\n<p><span id=\"ref-7\">[7]</span> NASA Technical Reports Server. Houts, M.G., Mitchell, D.P. &amp; Kim, T. (2015). <a href=\"https://ntrs.nasa.gov/api/citations/20150006879/downloads/20150006879.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Guidance, Navigation, and Control Considerations for Nuclear Thermal Propulsion.&quot;</a>\nFirst-generation NTP systems could provide high thrust at specific impulse above / on the order of 900 s using hydrogen propellant heated by a fission reactor.</p>\n<p><span id=\"ref-8\">[8]</span> BryceTech. <a href=\"https://brycetech.com/reports/report-documents/global-space-launch-activity-2024/Bryce_Global_Space_Launch_Activity_2024.pdf\" target=\"_blank\" rel=\"noopener noreferrer\"><em>Global Space Launch Activity, 2024.</em></a> The breakdown by spacecraft mass class gives 2,171,391 kg for the year.</p>\n<p><span id=\"ref-9\">[9]</span> NASA Science. <a href=\"https://science.nasa.gov/moon/facts/\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Moon Facts.&quot;</a>\nSee also JPL Solar System Dynamics: <a href=\"https://ssd.jpl.nasa.gov/sats/phys_par/\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Planetary Satellite Physical Parameters.&quot;</a>\nLunar surface gravity ≈ 1.62 m/s²; lunar escape velocity ≈ 2.38 km/s.</p>\n<p><span id=\"ref-10\">[10]</span> National Commission on Space (1986). <a href=\"https://www.nasa.gov/wp-content/uploads/2023/03/383341main_6020-2020090814.5.The20Report20of20the20National20Commission20on20Space.pdf#page=17\" target=\"_blank\" rel=\"noopener noreferrer\"><em>Pioneering the Space Frontier.</em></a> Introduction, “Lunar distance”. Compares the energy of moving equal masses from Earth and the Moon to high Earth orbit.</p>\n<p><span id=\"ref-11\">[11]</span> Lunar mass driver energy cost is original modelling: kinetic energy <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>E</mi><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><msubsup><mi>v</mi><mrow><mi>e</mi><mi>s</mi><mi>c</mi></mrow><mn>2</mn></msubsup></mrow><annotation encoding=\"application/x-tex\">E = \\tfrac{1}{2}v_{esc}^2</annotation></semantics></math></span> at lunar escape velocity 2.38 km/s (NASA NSSDCA), 60–70% launcher efficiency, IEA/EIA industrial power price ranges. Polar solar illumination data: Noda, H. et al. (2008). <a href=\"https://doi.org/10.1029/2008GL035692\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Illumination Conditions at the Lunar Polar Regions by KAGUYA (SELENE) Laser Altimeter.&quot;</a> <em>Geophysical Research Letters</em> 35(24).</p>\n<p><span id=\"ref-12\">[12]</span> Heiken, G.H., Vaniman, D.T. &amp; French, B.M. (1991). <em>Lunar Sourcebook: A User&#39;s Guide to the Moon.</em> Cambridge University Press. For the composition in H, see Fox, E.T. et al. (2018), <a href=\"https://ntrs.nasa.gov/api/citations/20180006404/downloads/20180006404.pdf#page=2\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Ionic Liquid Facilitated Recovery of Metals and Oxygen from Regolith,&quot;</a> NASA Marshall Space Flight Center, slide 2.</p>\n<p><span id=\"ref-13\">[13]</span> Lester, D.F. &amp; Thronson, H. (2011). <a href=\"https://doi.org/10.1016/j.spacepol.2011.02.002\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Human Space Exploration and Human Spaceflight: Latency and the Cognitive Scale of the Universe.&quot;</a> <em>Space Policy</em> 27(2), 89–93. Teleoperation viability as a function of communication latency; Earth-Moon round-trip latency ~2.6 s.</p>\n<p><span id=\"ref-14\">[14]</span> Crawford, I.A. (2015). &quot;Lunar Resources: A Review.&quot; <em>Progress in Physical Geography</em> 39(2), 137–167. Overview of cis-lunar economic geography and resource accessibility.</p>\n<p><span id=\"ref-15\">[15]</span> Ross, M.N. et al. (2009). <a href=\"https://doi.org/10.1080/14777620902768867\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Limits on the Space Launch Market Related to Stratospheric Ozone Depletion.&quot;</a> <em>Astropolitics</em> 7(1), 50–82. Early quantitative framing of launch-rate ceilings from atmospheric chemistry.</p>\n<p><span id=\"ref-16\">[16]</span> U.S. Government (2019). <a href=\"https://orbitaldebris.jsc.nasa.gov/library/usg_orbital_debris_mitigation_standard_practices_november_2019.pdf\" target=\"_blank\" rel=\"noopener noreferrer\"><em>U.S. Government Orbital Debris Mitigation Standard Practices (ODMSP), November 2019 Update.</em></a> See also <a href=\"https://standards.nasa.gov/standard/NASA/NASA-STD-871914\" target=\"_blank\" rel=\"noopener noreferrer\">NASA-STD-8719.14, <em>Process for Limiting Orbital Debris.</em></a></p>\n<p><span id=\"ref-17\">[17]</span> Ong, S. et al. (2013). <a href=\"https://doi.org/10.2172/1086349\" target=\"_blank\" rel=\"noopener noreferrer\"><em>Land-Use Requirements for Solar Power Plants in the United States.</em></a> NREL/TP-6A20-56290.</p>\n<p><span id=\"ref-18\">[18]</span> NOAA/NASA/USAF (1976). <a href=\"https://ntrs.nasa.gov/citations/19770009539\" target=\"_blank\" rel=\"noopener noreferrer\"><em>U.S. Standard Atmosphere, 1976.</em></a> Atmospheric density, pressure, and temperature as functions of altitude.</p>\n<p><span id=\"ref-19\">[19]</span> L3Harris Technologies. <a href=\"https://www.l3harris.com/all-capabilities/rl10-engine\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;RL10 Engine.&quot;</a> A family of hydrogen–oxygen upper-stage engines.</p>\n<p><span id=\"ref-20\">[20]</span> NASA. <a href=\"https://standards.nasa.gov/standard/NASA/NASA-STD-3001-VOL-2\" target=\"_blank\" rel=\"noopener noreferrer\"><em>NASA Space Flight Human-System Standard, Volume 2.</em></a> NASA-STD-3001, section 6.5.1, sustained translational acceleration limits.</p>\n<p><span id=\"ref-21\">[21]</span> For the distinction between tubes, bundles and fibres see Peng, B. et al. (2008), <a href=\"https://doi.org/10.1038/nnano.2008.211\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Measurements of near-ultimate strength for multiwalled carbon nanotubes and irradiation-induced crosslinking improvements,&quot;</a> and Bai, Y. et al. (2018), <a href=\"https://doi.org/10.1038/s41565-018-0141-z\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Carbon nanotube bundles with tensile strength over 80 GPa.&quot;</a> Both in <em>Nature Nanotechnology</em>. For compression see Zu, M. et al. (2012), <a href=\"https://doi.org/10.1021/nn300857d\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Characterization of carbon nanotube fiber compressive properties using tensile recoil measurement,&quot;</a> <em>ACS Nano</em> 6(5). For dynamic tension see Zhang, X. et al. (2024), <a href=\"https://doi.org/10.1126/science.adj1082\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Carbon nanotube fibers with dynamic strength up to 14 GPa,&quot;</a> <em>Science</em>.</p>\n<p><span id=\"ref-22\">[22]</span> McNab, I.R. (2003). <a href=\"https://doi.org/10.1109/TMAG.2002.805923\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Launch to Space with an Electromagnetic Railgun.&quot;</a> <em>IEEE Transactions on Magnetics</em> 39(1), 295–304. Pulsed-power requirements for electromagnetic launch to orbit. See also Powell, J., Maise, G. &amp; Rather, J., <a href=\"https://startram.com/wp-content/uploads/2020/12/StarTram2010.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">StarTram proposal for SPESIF 2010</a>. Its Gen-1 concept uses a 110 km tunnel.</p>\n<p><span id=\"ref-23\">[23]</span> NASA Technical Reports Server. Two early accounts of magnetic launch assist by <a href=\"https://ntrs.nasa.gov/citations/20010071139\" target=\"_blank\" rel=\"noopener noreferrer\">J. Perez</a> and <a href=\"https://ntrs.nasa.gov/citations/20000068443\" target=\"_blank\" rel=\"noopener noreferrer\">W. A. Jacobs</a>.</p>\n<p><span id=\"ref-24\">[24]</span> General Atomics. <a href=\"https://www.ga.com/alre\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;EMALS &amp; AAG.&quot;</a>\nAn existing use of electromagnetic acceleration at a much smaller scale.</p>\n<p><span id=\"ref-25\">[25]</span> International Energy Agency. <a href=\"https://www.iea.org/reports/world-energy-outlook-2023\" target=\"_blank\" rel=\"noopener noreferrer\"><em>World Energy Outlook.</em></a> Global electricity production ~<span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mn>10</mn><mn>20</mn></msup></mrow><annotation encoding=\"application/x-tex\">10^{20}</annotation></semantics></math></span> J/year.</p>\n<p><span id=\"ref-26\">[26]</span> O&#39;Neill, G.K. (1977). <em>The High Frontier: Human Colonies in Space.</em> William Morrow. Lunar mass drivers for export of processed materials to L5 construction sites.</p>\n<p><span id=\"ref-27\">[27]</span> Sharma, S.P. (2024). <a href=\"https://ntrs.nasa.gov/citations/20240013276\" target=\"_blank\" rel=\"noopener noreferrer\"><em>Impact of Spaceflight on Earth&#39;s Atmosphere: Climate, Ozone, and the Upper Atmosphere.</em></a> NASA/TM-20240013276. Research needed to quantify launch and re-entry emissions.</p>\n<p><span id=\"ref-28\">[28]</span> Bussey, D.B.J. et al. (2010). <a href=\"https://doi.org/10.1016/j.icarus.2010.03.028\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Illumination Conditions of the South Pole of the Moon Derived Using Kaguya Topography.&quot;</a> <em>Icarus</em> 208(2), 558–564. See the <a href=\"https://spudislunarresources.nss.org/Bibliography/p/98.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">illumination map and site estimates</a>.</p>\n<p><span id=\"ref-29\">[29]</span> U.S. Department of Energy <a href=\"https://www.energy.gov/eere/fuelcells/hydrogen-production-electrolysis\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Hydrogen Production: Electrolysis.&quot;</a> See <a href=\"#\" data-ref=\"Refs\" data-num=\"32\">[32]</a> for the electricity assumptions.</p>\n<p><span id=\"ref-30\">[30]</span> U.S. Department of Energy. <a href=\"https://www.hydrogen.energy.gov/pdfs/9013_energy_requirements_for_hydrogen_gas_compression.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Energy Requirements for Hydrogen Gas Compression and Liquefaction.&quot;</a> DOE Hydrogen Program Record 9013. Liquefaction typically 10–13 kWh/kg LH₂; theoretical minimum 3.3–3.9 kWh/kg.</p>\n<p><span id=\"ref-31\">[31]</span> United Nations, Department of Economic and Social Affairs, Population Division (2022). <a href=\"https://population.un.org/wpp/\" target=\"_blank\" rel=\"noopener noreferrer\"><em>World Population Prospects 2022.</em></a> Medium variant: global population peaks in the 2080s at roughly 10.4 billion, then declines.</p>\n<p><span id=\"ref-32\">[32]</span> U.S. Department of Energy (2024). <a href=\"https://www.hydrogen.energy.gov/docs/hydrogenprogramlibraries/pdfs/24005-clean-hydrogen-production-cost-pem-electrolyzer.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Clean Hydrogen Production Cost—PEM Electrolyzer.&quot;</a> DOE Hydrogen Program Record 24005. Beginning-of-life system electricity ~55.2 kWh/kg H₂; lifetime average ~57.5 kWh/kg H₂.</p>\n<p><span id=\"ref-33\">[33]</span> WMO/UNEP (2022). <a href=\"https://csl.noaa.gov/assessments/ozone/2022/executivesummary/\" target=\"_blank\" rel=\"noopener noreferrer\"><em>Scientific Assessment of Ozone Depletion: 2022.</em></a> Executive summary. The projections distinguish polar recovery from the average between 60° S and 60° N.</p>\n<p><span id=\"ref-34\">[34]</span> IAEA/UNCOPUOS (2009). <a href=\"https://www.iaea.org/sites/default/files/safetyframework1009.pdf\" target=\"_blank\" rel=\"noopener noreferrer\"><em>Safety Framework for Nuclear Power Source Applications in Outer Space.</em></a> International governance baseline for nuclear systems in space, including NTP launch approval and disposal.</p>\n<p><span id=\"ref-35\">[35]</span> NASA Goddard Space Flight Center. <a href=\"https://earth.gsfc.nasa.gov/climate/projects/solar-irradiance\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Solar Irradiance.&quot;</a>\nTotal solar irradiance ≈ 1361 W/m²; global average incident solar input ≈ 340 W/m².</p>\n<p><span id=\"ref-36\">[36]</span> NASA Earth Observatory. <a href=\"https://science.nasa.gov/earth/earth-observatory/climate-and-earths-energy-budget\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Climate and Earth&#39;s Energy Budget.&quot;</a> Absorbed solar ~240 W/m² global average; reflected ~100 W/m².</p>\n<p><span id=\"ref-37\">[37]</span> NREL (2024). <a href=\"https://atb.nlr.gov/electricity/2024/2023/utility-scale_pv\" target=\"_blank\" rel=\"noopener noreferrer\"><em>Annual Technology Baseline—Utility-Scale PV.</em></a> Capacity factor resource classes: 21.4% (class 10) to 34.0% (class 1). For 2023 worldwide capacity see IEA PVPS, <a href=\"https://iea-pvps.org/wp-content/uploads/2024/04/Snapshot-of-Global-PV-Markets_2024.pdf#page=12\" target=\"_blank\" rel=\"noopener noreferrer\"><em>Snapshot of Global PV Markets 2024</em></a>.</p>\n<p><span id=\"ref-38\">[38]</span> Larson, W.E. <a href=\"https://www.nasa.gov/wp-content/uploads/2019/04/larson_isru_expreq.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;In-Situ Resource Utilization Human Exploration Requirements.&quot;</a> NASA Kennedy Space Center, “Extracting Resources of Interest”. The 400 kWh/kg figure is for oxygen produced by prototype systems.</p>\n<p><span id=\"ref-39\">[39]</span> NASA Kennedy Space Center. <a href=\"https://www.nasa.gov/centers-and-facilities/kennedy/nasa-kennedy-breathes-life-into-moon-soil-testing/\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;NASA Kennedy Breathes Life into Moon Soil Testing.&quot;</a>\nTechnology development for molten regolith electrolysis and oxygen extraction from simulated lunar regolith. See also: Grossman, K.D. et al. (2021). <a href=\"https://arc.aiaa.org/doi/10.2514/6.2021-4019\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;GaLORE (Gaseous Lunar Oxygen from Regolith Electrolysis): Technology Advances for a Cold-Walled Molten Regolith Electrolysis Reactor.&quot;</a></p>\n<h3>Background References</h3>\n<p>NASA Technical Reports Server. Herman, D.A. et al. (2022). <a href=\"https://ntrs.nasa.gov/citations/20220009251\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Development and Qualification Status of the Electric Propulsion Systems for the NASA PPE Mission and Gateway Program.&quot;</a> NASA Gateway Power and Propulsion Element: 50 kW-class solar electric propulsion spacecraft for cis-lunar logistics.</p>\n<p>Landis, G.A. (2005). &quot;Reactionless Orbital Propulsion Using Tether Deployment.&quot; <em>AIAA/ASME/SAE/ASEE Joint Propulsion Conference.</em> NASA Glenn Research Center. High-altitude launch analysis.</p>\n<p>Lofstrom, K. (1985). &quot;The Launch Loop: A Low Cost Earth-to-High Orbit Launch System.&quot; <em>AIAA Space Programs and Technologies Conference.</em> Active dynamic structure for launch assist.</p>\n<p>Birch, P. (1982). &quot;Orbital Ring Systems and Jacob&#39;s Ladders.&quot; <em>Journal of the British Interplanetary Society</em> 35. Orbital ring concept for Earth-to-space transport at high throughput.</p>\n<p>National Research Council (2012). <em>NASA Space Technology Roadmaps and Priorities.</em> The National Academies Press. <a href=\"https://doi.org/10.17226/13354\" target=\"_blank\" rel=\"noopener noreferrer\">https://doi.org/10.17226/13354</a></p>\n<p>Smil, V. (2017). <em>Energy and Civilization: A History.</em> MIT Press.</p>\n<p>NASA (2026). <a href=\"https://www.nasa.gov/image-article/earthset/\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Earthset.&quot;</a> Photograph taken by the Artemis II crew on 6 April.</p>\n<p>NASA In-Situ Resource Utilisation (ISRU) Strategy. <a href=\"https://www.nasa.gov/isru\" target=\"_blank\" rel=\"noopener noreferrer\">https://www.nasa.gov/isru</a></p>\n<p>Jenett, B. et al. (2017). &quot;Digital Morphing Wing: Active Wing Shaping Concept Using Composite Lattice-Based Cellular Structures.&quot; <em>Soft Robotics</em> 4(1). Architected lattice materials for ultra-light aerospace structures.</p>"}];
"use strict";(()=>{var Dh=4560.09225,m0=6371,g0=398600.44,it=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),Uh=[["Passenger",700,7,7800],["Sensitive",1100,15,7600],["Standard",1600,30,7500],["Rugged",2100,50,7400],["Hardened",3e3,100,7200]],Nh=[[0,1.225],[8,.52675],[10,.414],[15,.195],[18,.122],[20,.089],[22,.065],[23,.055],[25,.039],[28,.024],[30,.018],[35,.0082]];function v0(i){let e=Nh.findIndex(([o])=>o>=i);if(e<=0)return e===0?1.225:.0082*Math.exp((35-i)/7.5);let[t,n]=Nh[e-1],[s,r]=Nh[e];return n*Math.pow(r/n,(i-t)/(s-t))}var Ks=(i,e=465)=>Math.exp(i/(e*9.80665)),Fh=(Ks(9200,380)-1)*100,oc=(i=0,e=20,t=2e3,n=.5,s=1.5,r=1)=>{let[o,a,c,l]=Uh[i],u=v0(e),h=Ks(l),d=.5*u*a*a,f=1e5*9.80665/t,g=100*h,v=g-100,m=d*f*n,p=m/s,x=m/(g*1e3),y=7500/a,M=x*y,w=183e-6*Math.sqrt(u/r)*a**3;return{name:o,v:a,limit:c,dv:l,rho:u,q:d,S:f,R:h,mass:g,prop:v,saving:1-v/Fh,F:m,D:p,lateral:x,tau:y,side:M,heat:w,combined:Math.hypot(m,p)/g/1e3/9.80665,heatTotal:w*2*y,stress:m*2/(16*1.12*.25*.56),gain:S=>M*(1-Math.exp(-S/y)),speedSummit:Math.sqrt(a*a+2*9.80665*(e-8)*1e3)}},Mn=oc(),Pf=11,sc=420,Yn=852,Ti=Yn/(3*9.80665),qo=Yn*Ti/2,Ms=18e3/Yn,bs=(Yn-Math.sqrt(Yn**2-2*9.80665*12e3))/9.80665,If=Math.sqrt(g0/(m0+200));function Br(i){let e=Mn.prop/sc,t=Mn.mass-it(i,0,sc)*e;return{mass:t,flow:e,accel:e*Dh/t/9.80665,delta:Dh*Math.log(Mn.mass/t),thrust:e*Dh/1e3}}var Wi={v:2380,a:9.80665*20,time:2380/(9.80665*20),length:2380**2/(40*9.80665)},Zs={r:500,omega:Math.sqrt(9.80665/500)};function Oh(i){let e=it(i-1.5,0,Wi.time),t=Wi.a*e;return{v:t,d:e*t/2,s:e}}function Or(i){return{angle:i*Zs.omega,period:Math.PI*2/Zs.omega}}function kr(i){let e=Ti+Ms+bs;return i<14?i/14*Ti:i<31?Ti+(i-14)/17*Ms:i<47?Ti+Ms+(i-31)/16*bs:i<53?e+(i-47)/6*11:e+11+(Math.min(i,61.5)-53)/8.5*420+Math.max(0,i-61.5)}function Lf(i){return i<Ti?i*14/Ti:(i-=Ti,i<Ms?14+17*i/Ms:(i-=Ms,i<bs?31+16*i/bs:(i-=bs,i<11?47+i*6/11:i<431?53+(i-11)*8.5/420:61.5+i-431)))}var rc=Yn**2*(70*Math.PI/180)/18e3/9.80665,Bh=i=>rc-(7-rc)*Math.cos(2*Math.PI*i);function Df(i=20,e=18e3){let t=i*Math.PI/180,n=Math.PI/2-t,s=e/n,r=s*Math.cos(t),o=s*(1-Math.sin(t)),a=8e3-r;return{r:s,rise:r,run:o,lower:a,entrance:a-qo*Math.sin(t),peak:Yn**2/s/9.80665}}function Yo(i){let e=it(i/14),t=it((i-14)/17),n=it((i-31)/16)*bs,s=it((i-47)/6)*11,r=it((i-53)/8.5)*420;return{t:kr(i),a:e,u:t,s:n,bank:s,b:r,track:qo*e*e+18e3*t,height:8e3+Yn*n-.5*9.80665*n*n,coastV:Yn-9.80665*n,vy:700-9.80665*s,side:Mn.gain(s),bankAlt:2e4+700*s-.5*9.80665*s*s,...Br(r)}}function Nf(i=7300,e=.1,t=.7,n=57.5,s=13){if(!(t>0&&t<=1&&e>=0&&e<=1&&i>0))throw new RangeError("Mass or efficiency outside physical bounds");let r=Ks(i),o=1/r-e;if(o<=0)return{R:r,fraction:o,viable:!1};let a=1/o,c=a*(1-1/r),l=c/6.5,u=5.5*l,h=a*(45e5+9.80665*2e4)/36e5/t,d=l*(n+s)+u*.25;return{R:r,fraction:o,viable:!0,gross:a,prop:c,hydrogen:l,oxygen:u,launch:h,fuel:d,total:h+d}}var Ys=[[2070,.5,null],[2090,10,.75],[2100,50,2],[2120,200,5],[2150,500,10],[2200,500,null]];function kh(i=4,e=.5,t=.9,n=22.5,s=!0){if(!(t>0&&t<=1&&e>=0&&n>0))throw new RangeError("Invalid transport assumptions");let[r,o,a]=Ys[i],c=o/n,l=s?.25+1.25/(1+(o/100)**1.5):1.5,u=0;for(let g=1;g<=i;g++)u+=(Ys[g][0]-Ys[g-1][0])*(Ys[g][1]+Ys[g-1][1])*.5/n;let h=c*l,d=c*e,f=h+d;return{year:r,L:o,capacity:a,places:c,parts:l,goods:h,passengers:d,demand:f,built:u,launchers:Math.ceil(f/(.876*t)),goodsOnly:Math.ceil(h/(.876*t)),average:h*116/8.76,moon:o*2376**2/2/36e5/.7/8.76}}var Q=(i,e=1)=>i.toLocaleString("en-US",{minimumFractionDigits:e,maximumFractionDigits:e});function Uf(i,e){let t=Yo(e),n=Oh(e-79),s=Mn,r=()=>["Mission","T+"+Q(t.t,1)+" s"];switch(i){case 0:return[r(),["Straight",Q(t.track/1e3,2)+" km"],["Net push","3.00 g"],["Bore speed",Q(Yn*t.a,0)+" m/s"]];case 1:return[r(),["In curve",Q(t.u*18,2)+" km"],["Radial load",Q(Bh(t.u),2)+" g"],["Bore speed","852 m/s"]];case 2:return[r(),["Altitude",Q(t.height/1e3,2)+" km"],["Coast",Q(t.s,1)+" s"],["Vertical",Q(t.coastV,0)+" m/s"]];case 3:return e<53?[r(),["Bank",Q(t.bank)+" s"],["Lift impulse",Q(t.side)+" m/s"],["Pressure",Q(s.q*.001*Math.exp(-t.bank/s.tau))+" kPa"]]:[r(),["Gross mass",Q(t.mass)+" t"],["Thrust",e>=61.5?"Cutoff":Q(t.accel,2)+" g"],["Engine \u0394v",Q(t.delta/1e3,2)+" km/s"]];case 4:return[["Summit","8 km"],["Pylon","12 km"],["Exit","20 km"],["Overhead air","5.5%"]];case 5:return[["Push",e<80.5||e>=80.5+Wi.time?"0 g":"20 g"],["Elapsed",Q(n.s,2)+" s"],["Rail",Q(n.d/1e3,2)+" km"],["Release run",Q(n.v,0)+" m/s"]];case 6:return[["Lunar share","135,000 t"],["From Earth","15,000 t"],["Turn",Q(Or(e-94).angle*180/Math.PI,1)+"\xB0"],["Period",Q(Or(0).period)+" s"]];case 7:return[["Capacity","10,000"],["Radius","500 m"],["Rotation",Q(Zs.omega*60/(2*Math.PI),3)+" rpm"],["Deck","1.00 g"]];case 8:return[["Goods \xB7 2150","7.84 Mt/yr"],["Average","104 GW"],["PV at 34%","305 GW"],["PV at 21.4%","485 GW"]];case 9:return[["Earth\u2013Moon","384,400 km"],["Round trip","2.6 s"]]}}var Vh=1e3*Math.PI,Ff=Vh/8,Of=[-88,-182,-149,-158,-163,-182,-169,-179],zh=[[-.28,.18,0],[.09,.17,9],[.11,-.035,-5],[-.16,.03,18],[.39,-.23,-13],[.56,-.105,-8],[-.26,-.115,8],[-.08,.15,3],[.2,.018,-8],[-.35,.014,-7],[-.036,-.025,3],[.09,.41,-9],[-.22,.125,-6],[.15,.185,-18],[-.32,-.16,-5],[-.065,.16,8]],Bf=(i,e=0,t=0,n=0)=>{let s=(i+2*Vh+Ff*.53)%Vh/Ff,r=Math.floor(s),a=(s-r)*2,c=2*r+Math.floor(a),l=a%1,u=l*l*(3-2*l),h=zh[c],d=zh[(c+1)%zh.length],f=g=>h[g]+u*(d[g]-h[g]);return{walk:i,lift:n+f(2),slide:0,a:e+f(0),e:it(t+f(1),-1.44,1.44)}};var Sp=0,Pu=1,Tp=2;var Ia=1,wp=2,Di=3,Nn=0,Bt=1,Et=2,us=0,tr=1,Qn=2,Iu=3,Lu=4,Ap=5,Cs=100,Ep=101,Rp=102,Cp=103,Pp=104,Ip=200,Lp=201,Dp=202,Np=203,Fc=204,Oc=205,Up=206,Fp=207,Op=208,Bp=209,kp=210,zp=211,Vp=212,Hp=213,Gp=214,nl=0,il=1,sl=2,nr=3,rl=4,ol=5,al=6,cl=7,ll=0,Wp=1,Xp=2,ds=0,qp=1,Yp=2,Zp=3,Kp=4,jp=5,Jp=6,$p=7,_u="attached",Qp="detached",Du=300,pr=301,mr=302,go=303,hl=304,La=306,bn=1e3,wi=1001,ro=1002,$t=1003,ul=1004;var gr=1005;var It=1006,vo=1007;var On=1008;var mi=1009,Nu=1010,Uu=1011,xo=1012,dl=1013,Ni=1014,ei=1015,gn=1016,fl=1017,pl=1018,_o=1020,Fu=35902,Ou=35899,Bu=1021,ku=1022,Wt=1023,oo=1026,yo=1027,vr=1028,ml=1029,zu=1030,gl=1031;var vl=1033,Da=33776,Na=33777,Ua=33778,Fa=33779,xl=35840,_l=35841,yl=35842,Ml=35843,bl=36196,Sl=37492,Tl=37496,wl=37808,Al=37809,El=37810,Rl=37811,Cl=37812,Pl=37813,Il=37814,Ll=37815,Dl=37816,Nl=37817,Ul=37818,Fl=37819,Ol=37820,Bl=37821,kl=36492,zl=36494,Vl=36495,Hl=36283,Gl=36284,Wl=36285,Xl=36286;var ir=2300,sr=2301,Uc=2302,yu=2400,Mu=2401,bu=2402,em=2500;var Vu=0,Oa=1,Mo=2,tm=3200,nm=3201;var ql=0,im=1,fs="",Gt="srgb",Qt="srgb-linear",aa="linear",pt="srgb";var er=7680;var Su=519,sm=512,rm=513,om=514,Hu=515,am=516,cm=517,lm=518,hm=519,Bc=35044,Gu=35048;var Wu="300 es",di=2e3,ca=2001;var es=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kf=1234567,ra=Math.PI/180,rr=180/Math.PI;function fi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function Xu(i,e){return(i%e+e)%e}function x0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function _0(i,e,t){return i!==e?(t-i)/(e-i):0}function oa(i,e,t){return(1-t)*i+t*e}function y0(i,e,t,n){return oa(i,e,1-Math.exp(-t*n))}function M0(i,e=1){return e-Math.abs(Xu(i,e*2)-e)}function b0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function S0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function T0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function w0(i,e){return i+Math.random()*(e-i)}function A0(i){return i*(.5-Math.random())}function E0(i){i!==void 0&&(kf=i);let e=kf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function R0(i){return i*ra}function C0(i){return i*rr}function P0(i){return(i&i-1)===0&&i!==0}function I0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function L0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function D0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*d,a*l);break;case"YZY":i.set(c*d,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*d,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ui(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ft(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var qu={DEG2RAD:ra,RAD2DEG:rr,generateUUID:fi,clamp:Ze,euclideanModulo:Xu,mapLinear:x0,inverseLerp:_0,lerp:oa,damp:y0,pingpong:M0,smoothstep:b0,smootherstep:S0,randInt:T0,randFloat:w0,randFloatSpread:A0,seededRandom:E0,degToRad:R0,radToDeg:C0,isPowerOfTwo:P0,ceilPowerOfTwo:I0,floorPowerOfTwo:L0,setQuaternionFromProperEuler:D0,normalize:ft,denormalize:ui},Ie=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(h!==v||c!==d||l!==f||u!==g){let m=1-a,p=c*d+l*f+u*g+h*v,x=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let w=Math.sqrt(y),S=Math.atan2(w,p*x);m=Math.sin(m*S)/w,a=Math.sin(a*S)/w}let M=a*x;if(c=c*m+d*M,l=l*m+f*M,u=u*m+g*M,h=h*m+v*M,m===1-a){let w=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=w,l*=w,u*=w,h*=w}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*f-l*d,e[t+1]=c*g+u*d+l*h-a*f,e[t+2]=l*g+u*f+a*d-c*h,e[t+3]=u*g-a*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Hh.copy(this).projectOnVector(e),this.sub(Hh)}reflect(e){return this.sub(Hh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hh=new L,zf=new Sn,Xe=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],x=s[1],y=s[4],M=s[7],w=s[2],S=s[5],A=s[8];return r[0]=o*v+a*x+c*w,r[3]=o*m+a*y+c*S,r[6]=o*p+a*M+c*A,r[1]=l*v+u*x+h*w,r[4]=l*m+u*y+h*S,r[7]=l*p+u*M+h*A,r[2]=d*v+f*x+g*w,r[5]=d*m+f*y+g*S,r[8]=d*p+f*M+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*r,f=l*r-o*c,g=t*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=h*v,e[1]=(s*l-u*n)*v,e[2]=(a*n-s*o)*v,e[3]=d*v,e[4]=(u*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Gh.makeScale(e,t)),this}rotate(e){return this.premultiply(Gh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Gh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gh=new Xe;function Yu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ao(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function um(){let i=ao("canvas");return i.style.display="block",i}var Vf={};function co(i){i in Vf||(Vf[i]=!0,console.warn(i))}function dm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Hf=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gf=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function N0(){let i={enabled:!0,workingColorSpace:Qt,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pt&&(s.r=Qi(s.r),s.g=Qi(s.g),s.b=Qi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pt&&(s.r=so(s.r),s.g=so(s.g),s.b=so(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fs?aa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return co("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return co("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qt]:{primaries:e,whitePoint:n,transfer:aa,toXYZ:Hf,fromXYZ:Gf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:Hf,fromXYZ:Gf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),i}var tt=N0();function Qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function so(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zr,kc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{zr===void 0&&(zr=ao("canvas")),zr.width=e.width,zr.height=e.height;let s=zr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=zr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ao("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Qi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Qi(t[n]/255)*255):t[n]=Qi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},U0=0,lo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=fi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wh(s[o].image)):r.push(Wh(s[o]))}else r=Wh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Wh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?kc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var F0=0,Xh=new L,Zt=class i extends es{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=wi,s=wi,r=It,o=On,a=Wt,c=mi,l=i.DEFAULT_ANISOTROPY,u=fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=fi(),this.name="",this.source=new lo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Xh).x}get height(){return this.source.getSize(Xh).y}get depth(){return this.source.getSize(Xh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Du)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bn:e.x=e.x-Math.floor(e.x);break;case wi:e.x=e.x<0?0:1;break;case ro:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bn:e.y=e.y-Math.floor(e.y);break;case wi:e.y=e.y<0?0:1;break;case ro:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=Du;Zt.DEFAULT_ANISOTROPY=1;var je=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,M=(f+1)/2,w=(p+1)/2,S=(u+d)/4,A=(h+v)/4,R=(g+m)/4;return y>M&&y>w?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=A/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=R/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=A/r,s=R/r),this.set(n,s,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(h-v)/x,this.z=(d-u)/x,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zc=class extends es{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:It,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new je(0,0,e,t),this.scissorTest=!1,this.viewport=new je(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Zt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:It,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new lo(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends zc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},la=class extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vc=class extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Un=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ci):ci.fromBufferAttribute(r,o),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ac.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ac.copy(n.boundingBox)),ac.applyMatrix4(e.matrixWorld),this.union(ac)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zo),cc.subVectors(this.max,Zo),Vr.subVectors(e.a,Zo),Hr.subVectors(e.b,Zo),Gr.subVectors(e.c,Zo),Ss.subVectors(Hr,Vr),Ts.subVectors(Gr,Hr),js.subVectors(Vr,Gr);let t=[0,-Ss.z,Ss.y,0,-Ts.z,Ts.y,0,-js.z,js.y,Ss.z,0,-Ss.x,Ts.z,0,-Ts.x,js.z,0,-js.x,-Ss.y,Ss.x,0,-Ts.y,Ts.x,0,-js.y,js.x,0];return!qh(t,Vr,Hr,Gr,cc)||(t=[1,0,0,0,1,0,0,0,1],!qh(t,Vr,Hr,Gr,cc))?!1:(lc.crossVectors(Ss,Ts),t=[lc.x,lc.y,lc.z],qh(t,Vr,Hr,Gr,cc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xi=[new L,new L,new L,new L,new L,new L,new L,new L],ci=new L,ac=new Un,Vr=new L,Hr=new L,Gr=new L,Ss=new L,Ts=new L,js=new L,Zo=new L,cc=new L,lc=new L,Js=new L;function qh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Js.fromArray(i,r);let a=s.x*Math.abs(Js.x)+s.y*Math.abs(Js.y)+s.z*Math.abs(Js.z),c=e.dot(Js),l=t.dot(Js),u=n.dot(Js);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var O0=new Un,Ko=new L,Yh=new L,Tn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):O0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ko.subVectors(e,this.center);let t=Ko.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ko,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ko.copy(e.center).add(Yh)),this.expandByPoint(Ko.copy(e.center).sub(Yh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},qi=new L,Zh=new L,hc=new L,ws=new L,Kh=new L,uc=new L,jh=new L,or=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qi.copy(this.origin).addScaledVector(this.direction,t),qi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Zh.copy(e).add(t).multiplyScalar(.5),hc.copy(t).sub(e).normalize(),ws.copy(this.origin).sub(Zh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(hc),a=ws.dot(this.direction),c=-ws.dot(hc),l=ws.lengthSq(),u=Math.abs(1-o*o),h,d,f,g;if(u>0)if(h=o*c-a,d=o*a-c,g=r*u,h>=0)if(d>=-g)if(d<=g){let v=1/u;h*=v,d*=v,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Zh).addScaledVector(hc,d),f}intersectSphere(e,t){qi.subVectors(e.center,this.origin);let n=qi.dot(this.direction),s=qi.dot(qi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,qi)!==null}intersectTriangle(e,t,n,s,r){Kh.subVectors(t,e),uc.subVectors(n,e),jh.crossVectors(Kh,uc);let o=this.direction.dot(jh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ws.subVectors(this.origin,e);let c=a*this.direction.dot(uc.crossVectors(ws,uc));if(c<0)return null;let l=a*this.direction.dot(Kh.cross(ws));if(l<0||c+l>o)return null;let u=-a*ws.dot(jh);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ce=class i{constructor(e,t,n,s,r,o,a,c,l,u,h,d,f,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,d,f,g,v,m)}set(e,t,n,s,r,o,a,c,l,u,h,d,f,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Wr.setFromMatrixColumn(e,0).length(),r=1/Wr.setFromMatrixColumn(e,1).length(),o=1/Wr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,g=a*u,v=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+g*l,t[5]=d-v*l,t[9]=-a*c,t[2]=v-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,g=l*u,v=l*h;t[0]=d+v*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=v+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,g=l*u,v=l*h;t[0]=d-v*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=v-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,f=o*h,g=a*u,v=a*h;t[0]=c*u,t[4]=g*l-f,t[8]=d*l+v,t[1]=c*h,t[5]=v*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=v-d*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*h+g,t[10]=d-v*h}else if(e.order==="XZY"){let d=o*c,f=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+v,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*u,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(B0,e,k0)}lookAt(e,t,n){let s=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),As.crossVectors(n,Ln),As.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),As.crossVectors(n,Ln)),As.normalize(),dc.crossVectors(Ln,As),s[0]=As.x,s[4]=dc.x,s[8]=Ln.x,s[1]=As.y,s[5]=dc.y,s[9]=Ln.y,s[2]=As.z,s[6]=dc.z,s[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],x=n[3],y=n[7],M=n[11],w=n[15],S=s[0],A=s[4],R=s[8],_=s[12],b=s[1],C=s[5],D=s[9],U=s[13],O=s[2],G=s[6],k=s[10],Y=s[14],V=s[3],ne=s[7],le=s[11],ye=s[15];return r[0]=o*S+a*b+c*O+l*V,r[4]=o*A+a*C+c*G+l*ne,r[8]=o*R+a*D+c*k+l*le,r[12]=o*_+a*U+c*Y+l*ye,r[1]=u*S+h*b+d*O+f*V,r[5]=u*A+h*C+d*G+f*ne,r[9]=u*R+h*D+d*k+f*le,r[13]=u*_+h*U+d*Y+f*ye,r[2]=g*S+v*b+m*O+p*V,r[6]=g*A+v*C+m*G+p*ne,r[10]=g*R+v*D+m*k+p*le,r[14]=g*_+v*U+m*Y+p*ye,r[3]=x*S+y*b+M*O+w*V,r[7]=x*A+y*C+M*G+w*ne,r[11]=x*R+y*D+M*k+w*le,r[15]=x*_+y*U+M*Y+w*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*c*h-s*l*h-r*a*d+n*l*d+s*a*f-n*c*f)+v*(+t*c*f-t*l*d+r*o*d-s*o*f+s*l*u-r*c*u)+m*(+t*l*h-t*a*f-r*o*h+n*o*f+r*a*u-n*l*u)+p*(-s*a*u-t*c*h+t*a*d+s*o*h-n*o*d+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],x=h*m*l-v*d*l+v*c*f-a*m*f-h*c*p+a*d*p,y=g*d*l-u*m*l-g*c*f+o*m*f+u*c*p-o*d*p,M=u*v*l-g*h*l+g*a*f-o*v*f-u*a*p+o*h*p,w=g*h*c-u*v*c-g*a*d+o*v*d+u*a*m-o*h*m,S=t*x+n*y+s*M+r*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/S;return e[0]=x*A,e[1]=(v*d*r-h*m*r-v*s*f+n*m*f+h*s*p-n*d*p)*A,e[2]=(a*m*r-v*c*r+v*s*l-n*m*l-a*s*p+n*c*p)*A,e[3]=(h*c*r-a*d*r-h*s*l+n*d*l+a*s*f-n*c*f)*A,e[4]=y*A,e[5]=(u*m*r-g*d*r+g*s*f-t*m*f-u*s*p+t*d*p)*A,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*A,e[7]=(o*d*r-u*c*r+u*s*l-t*d*l-o*s*f+t*c*f)*A,e[8]=M*A,e[9]=(g*h*r-u*v*r-g*n*f+t*v*f+u*n*p-t*h*p)*A,e[10]=(o*v*r-g*a*r+g*n*l-t*v*l-o*n*p+t*a*p)*A,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*f-t*a*f)*A,e[12]=w*A,e[13]=(u*v*s-g*h*s+g*n*d-t*v*d-u*n*m+t*h*m)*A,e[14]=(g*a*s-o*v*s-g*n*c+t*v*c+o*n*m-t*a*m)*A,e[15]=(o*h*s-u*a*s+u*n*c-t*h*c-o*n*d+t*a*d)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,d=r*l,f=r*u,g=r*h,v=o*u,m=o*h,p=a*h,x=c*l,y=c*u,M=c*h,w=n.x,S=n.y,A=n.z;return s[0]=(1-(v+p))*w,s[1]=(f+M)*w,s[2]=(g-y)*w,s[3]=0,s[4]=(f-M)*S,s[5]=(1-(d+p))*S,s[6]=(m+x)*S,s[7]=0,s[8]=(g+y)*A,s[9]=(m-x)*A,s[10]=(1-(d+v))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Wr.set(s[0],s[1],s[2]).length(),o=Wr.set(s[4],s[5],s[6]).length(),a=Wr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],li.copy(this);let l=1/r,u=1/o,h=1/a;return li.elements[0]*=l,li.elements[1]*=l,li.elements[2]*=l,li.elements[4]*=u,li.elements[5]*=u,li.elements[6]*=u,li.elements[8]*=h,li.elements[9]*=h,li.elements[10]*=h,t.setFromRotationMatrix(li),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=di,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,v;if(c)g=r/(o-r),v=o*r/(o-r);else if(a===di)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===ca)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=di,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,v;if(c)g=1/(o-r),v=o/(o-r);else if(a===di)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===ca)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Wr=new L,li=new Ce,B0=new L(0,0,0),k0=new L(1,1,1),As=new L,dc=new L,Ln=new L,Wf=new Ce,Xf=new Sn,jn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xf.setFromEuler(this),this.setFromQuaternion(Xf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var ha=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},z0=0,qf=new L,Xr=new Sn,Yi=new Ce,fc=new L,jo=new L,V0=new L,H0=new Sn,Yf=new L(1,0,0),Zf=new L(0,1,0),Kf=new L(0,0,1),jf={type:"added"},G0={type:"removed"},qr={type:"childadded",child:null},Jh={type:"childremoved",child:null},mt=class i extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new jn,n=new Sn,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ce},normalMatrix:{value:new Xe}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xr.setFromAxisAngle(e,t),this.quaternion.multiply(Xr),this}rotateOnWorldAxis(e,t){return Xr.setFromAxisAngle(e,t),this.quaternion.premultiply(Xr),this}rotateX(e){return this.rotateOnAxis(Yf,e)}rotateY(e){return this.rotateOnAxis(Zf,e)}rotateZ(e){return this.rotateOnAxis(Kf,e)}translateOnAxis(e,t){return qf.copy(e).applyQuaternion(this.quaternion),this.position.add(qf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yf,e)}translateY(e){return this.translateOnAxis(Zf,e)}translateZ(e){return this.translateOnAxis(Kf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fc.copy(e):fc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),jo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(jo,fc,this.up):Yi.lookAt(fc,jo,this.up),this.quaternion.setFromRotationMatrix(Yi),s&&(Yi.extractRotation(s.matrixWorld),Xr.setFromRotationMatrix(Yi),this.quaternion.premultiply(Xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jf),qr.child=e,this.dispatchEvent(qr),qr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(G0),Jh.child=e,this.dispatchEvent(Jh),Jh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jf),qr.child=e,this.dispatchEvent(qr),qr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,e,V0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,H0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};mt.DEFAULT_UP=new L(0,1,0);mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hi=new L,Zi=new L,$h=new L,Ki=new L,Yr=new L,Zr=new L,Jf=new L,Qh=new L,eu=new L,tu=new L,nu=new je,iu=new je,su=new je,Ji=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),hi.subVectors(e,t),s.cross(hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){hi.subVectors(s,t),Zi.subVectors(n,t),$h.subVectors(e,t);let o=hi.dot(hi),a=hi.dot(Zi),c=hi.dot($h),l=Zi.dot(Zi),u=Zi.dot($h),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(l*c-a*u)*d,g=(o*u-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Ki)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ki.x),c.addScaledVector(o,Ki.y),c.addScaledVector(a,Ki.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return nu.setScalar(0),iu.setScalar(0),su.setScalar(0),nu.fromBufferAttribute(e,t),iu.fromBufferAttribute(e,n),su.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(nu,r.x),o.addScaledVector(iu,r.y),o.addScaledVector(su,r.z),o}static isFrontFacing(e,t,n,s){return hi.subVectors(n,t),Zi.subVectors(e,t),hi.cross(Zi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),hi.cross(Zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Yr.subVectors(s,n),Zr.subVectors(r,n),Qh.subVectors(e,n);let c=Yr.dot(Qh),l=Zr.dot(Qh);if(c<=0&&l<=0)return t.copy(n);eu.subVectors(e,s);let u=Yr.dot(eu),h=Zr.dot(eu);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Yr,o);tu.subVectors(e,r);let f=Yr.dot(tu),g=Zr.dot(tu);if(g>=0&&f<=g)return t.copy(r);let v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Zr,a);let m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return Jf.subVectors(r,s),a=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(Jf,a);let p=1/(m+v+d);return o=v*p,a=d*p,t.copy(n).addScaledVector(Yr,o).addScaledVector(Zr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Es={h:0,s:0,l:0},pc={h:0,s:0,l:0};function ru(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=tt.workingColorSpace){if(e=Xu(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ru(o,r,e+1/3),this.g=ru(o,r,e),this.b=ru(o,r,e-1/3)}return tt.colorSpaceToWorking(this,s),this}setStyle(e,t=Gt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){let n=fm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}copyLinearToSRGB(e){return this.r=so(e.r),this.g=so(e.g),this.b=so(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return tt.workingToColorSpace(rn.copy(this),e),Math.round(Ze(rn.r*255,0,255))*65536+Math.round(Ze(rn.g*255,0,255))*256+Math.round(Ze(rn.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(rn.copy(this),t);let n=rn.r,s=rn.g,r=rn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=Gt){tt.workingToColorSpace(rn.copy(this),e);let t=rn.r,n=rn.g,s=rn.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Es),this.setHSL(Es.h+e,Es.s+t,Es.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Es),e.getHSL(pc);let n=oa(Es.h,pc.h,t),s=oa(Es.s,pc.s,t),r=oa(Es.l,pc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new fe;fe.NAMES=fm;var W0=0,on=class extends es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=fi(),this.name="",this.type="Material",this.blending=tr,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fc,this.blendDst=Oc,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fe(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Su,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=er,this.stencilZFail=er,this.stencilZPass=er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==tr&&(n.blending=this.blending),this.side!==Nn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fc&&(n.blendSrc=this.blendSrc),this.blendDst!==Oc&&(n.blendDst=this.blendDst),this.blendEquation!==Cs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==nr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Su&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==er&&(n.stencilFail=this.stencilFail),this.stencilZFail!==er&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==er&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},zt=class extends on{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},$i=X0();function X0(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function q0(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Ze(i,-65504,65504),$i.floatView[0]=i;let e=$i.uint32View[0],t=e>>23&511;return $i.baseTable[t]+((e&8388607)>>$i.shiftTable[t])}function Y0(i){let e=i>>10;return $i.uint32View[0]=$i.mantissaTable[$i.offsetTable[e]+(i&1023)]+$i.exponentTable[e],$i.floatView[0]}var ua=class{static toHalfFloat(e){return q0(e)}static fromHalfFloat(e){return Y0(e)}},kt=new L,mc=new Ie,Z0=0,At=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Z0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bc,this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)mc.fromBufferAttribute(this,t),mc.applyMatrix3(e),this.setXY(t,mc.x,mc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ui(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ui(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ui(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ui(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array),r=ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Bc&&(e.usage=this.usage),e}};var da=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var fa=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ke=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}},K0=0,Zn=new Ce,ou=new mt,Kr=new L,Dn=new Un,Jo=new Un,Yt=new L,st=class i extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yu(e)?fa:da)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Zn.makeRotationFromQuaternion(e),this.applyMatrix4(Zn),this}rotateX(e){return Zn.makeRotationX(e),this.applyMatrix4(Zn),this}rotateY(e){return Zn.makeRotationY(e),this.applyMatrix4(Zn),this}rotateZ(e){return Zn.makeRotationZ(e),this.applyMatrix4(Zn),this}translate(e,t,n){return Zn.makeTranslation(e,t,n),this.applyMatrix4(Zn),this}scale(e,t,n){return Zn.makeScale(e,t,n),this.applyMatrix4(Zn),this}lookAt(e){return ou.lookAt(e),ou.updateMatrix(),this.applyMatrix4(ou.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kr).negate(),this.translate(Kr.x,Kr.y,Kr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ke(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Jo.setFromBufferAttribute(a),this.morphTargetsRelative?(Yt.addVectors(Dn.min,Jo.min),Dn.expandByPoint(Yt),Yt.addVectors(Dn.max,Jo.max),Dn.expandByPoint(Yt)):(Dn.expandByPoint(Jo.min),Dn.expandByPoint(Jo.max))}Dn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Yt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Yt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Yt.fromBufferAttribute(a,l),c&&(Kr.fromBufferAttribute(e,l),Yt.add(Kr)),s=Math.max(s,n.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new L,c[R]=new L;let l=new L,u=new L,h=new L,d=new Ie,f=new Ie,g=new Ie,v=new L,m=new L;function p(R,_,b){l.fromBufferAttribute(n,R),u.fromBufferAttribute(n,_),h.fromBufferAttribute(n,b),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,_),g.fromBufferAttribute(r,b),u.sub(l),h.sub(l),f.sub(d),g.sub(d);let C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(C),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(C),a[R].add(v),a[_].add(v),a[b].add(v),c[R].add(m),c[_].add(m),c[b].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let R=0,_=x.length;R<_;++R){let b=x[R],C=b.start,D=b.count;for(let U=C,O=C+D;U<O;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let y=new L,M=new L,w=new L,S=new L;function A(R){w.fromBufferAttribute(s,R),S.copy(w);let _=a[R];y.copy(_),y.sub(w.multiplyScalar(w.dot(_))).normalize(),M.crossVectors(S,_);let C=M.dot(c[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,C)}for(let R=0,_=x.length;R<_;++R){let b=x[R],C=b.start,D=b.count;for(let U=C,O=C+D;U<O;U+=3)A(e.getX(U+0)),A(e.getX(U+1)),A(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,u=new L,h=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),f=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*u;for(let p=0;p<u;p++)d[g++]=l[f++]}return new At(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$f=new Ce,$s=new or,gc=new Tn,Qf=new L,vc=new L,xc=new L,_c=new L,au=new L,yc=new L,ep=new L,Mc=new L,Ge=class extends mt{constructor(e=new st,t=new zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){yc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(au.fromBufferAttribute(h,e),o?yc.addScaledVector(au,u):yc.addScaledVector(au.sub(t),u))}t.add(yc)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gc.copy(n.boundingSphere),gc.applyMatrix4(r),$s.copy(e.ray).recast(e.near),!(gc.containsPoint($s.origin)===!1&&($s.intersectSphere(gc,Qf)===null||$s.origin.distanceToSquared(Qf)>(e.far-e.near)**2))&&($f.copy(r).invert(),$s.copy(e.ray).applyMatrix4($f),!(n.boundingBox!==null&&$s.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$s)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],x=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=x,w=y;M<w;M+=3){let S=a.getX(M),A=a.getX(M+1),R=a.getX(M+2);s=bc(this,p,e,n,l,u,h,S,A,R),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let x=a.getX(m),y=a.getX(m+1),M=a.getX(m+2);s=bc(this,o,e,n,l,u,h,x,y,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],x=Math.max(m.start,f.start),y=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let M=x,w=y;M<w;M+=3){let S=M,A=M+1,R=M+2;s=bc(this,p,e,n,l,u,h,S,A,R),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let x=m,y=m+1,M=m+2;s=bc(this,o,e,n,l,u,h,x,y,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function j0(i,e,t,n,s,r,o,a){let c;if(e.side===Bt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Nn,a),c===null)return null;Mc.copy(a),Mc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Mc);return l<t.near||l>t.far?null:{distance:l,point:Mc.clone(),object:i}}function bc(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,vc),i.getVertexPosition(c,xc),i.getVertexPosition(l,_c);let u=j0(i,e,t,n,vc,xc,_c,ep);if(u){let h=new L;Ji.getBarycoord(ep,vc,xc,_c,h),s&&(u.uv=Ji.getInterpolatedAttribute(s,a,c,l,h,new Ie)),r&&(u.uv1=Ji.getInterpolatedAttribute(r,a,c,l,h,new Ie)),o&&(u.normal=Ji.getInterpolatedAttribute(o,a,c,l,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new L,materialIndex:0};Ji.getNormal(vc,xc,_c,d.normal),u.face=d,u.barycoord=h}return u}var Jn=class i extends st{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ke(l,3)),this.setAttribute("normal",new ke(u,3)),this.setAttribute("uv",new ke(h,2));function g(v,m,p,x,y,M,w,S,A,R,_){let b=M/A,C=w/R,D=M/2,U=w/2,O=S/2,G=A+1,k=R+1,Y=0,V=0,ne=new L;for(let le=0;le<k;le++){let ye=le*C-U;for(let He=0;He<G;He++){let ot=He*b-D;ne[v]=ot*x,ne[m]=ye*y,ne[p]=O,l.push(ne.x,ne.y,ne.z),ne[v]=0,ne[m]=0,ne[p]=S>0?1:-1,u.push(ne.x,ne.y,ne.z),h.push(He/A),h.push(1-le/R),Y+=1}}for(let le=0;le<R;le++)for(let ye=0;ye<A;ye++){let He=d+ye+G*le,ot=d+ye+G*(le+1),dt=d+(ye+1)+G*(le+1),nt=d+(ye+1)+G*le;c.push(He,ot,nt),c.push(ot,dt,nt),V+=6}a.addGroup(f,V,_),f+=V,d+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function xr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function an(i){let e={};for(let t=0;t<i.length;t++){let n=xr(i[t]);for(let s in n)e[s]=n[s]}return e}function J0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Zu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var Yl={clone:xr,merge:an},$0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Q0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ke=class extends on{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$0,this.fragmentShader=Q0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xr(e.uniforms),this.uniformsGroups=J0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},pa=class extends mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Rs=new L,tp=new Ie,np=new Ie,ct=class extends pa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ra*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rr*2*Math.atan(Math.tan(ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Rs.x,Rs.y).multiplyScalar(-e/Rs.z),Rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Rs.x,Rs.y).multiplyScalar(-e/Rs.z)}getViewSize(e,t){return this.getViewBounds(e,tp,np),t.subVectors(np,tp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ra*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},jr=-90,Jr=1,Hc=class extends mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ct(jr,Jr,e,t);s.layers=this.layers,this.add(s);let r=new ct(jr,Jr,e,t);r.layers=this.layers,this.add(r);let o=new ct(jr,Jr,e,t);o.layers=this.layers,this.add(o);let a=new ct(jr,Jr,e,t);a.layers=this.layers,this.add(a);let c=new ct(jr,Jr,e,t);c.layers=this.layers,this.add(c);let l=new ct(jr,Jr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ca)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ma=class extends Zt{constructor(e=[],t=pr,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Gc=class extends en{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ma(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Jn(5,5,5),r=new Ke({name:"CubemapFromEquirect",uniforms:xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bt,blending:us});r.uniforms.tEquirect.value=t;let o=new Ge(s,r),a=t.minFilter;return t.minFilter===On&&(t.minFilter=It),new Hc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Ft=class extends mt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ev={type:"move"},ho=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ev)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ts=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new fe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var tn=class extends mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ar=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Bc,this.updateRanges=[],this.version=0,this.uuid=fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},fn=new L,Ps=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ui(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ui(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ui(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ui(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array),r=ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new At(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},uo=class extends on{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$r,$o=new L,Qr=new L,eo=new L,to=new Ie,Qo=new Ie,pm=new Ce,Sc=new L,ea=new L,Tc=new L,ip=new Ie,cu=new Ie,sp=new Ie,ga=class extends mt{constructor(e=new uo){if(super(),this.isSprite=!0,this.type="Sprite",$r===void 0){$r=new st;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ar(t,5);$r.setIndex([0,1,2,0,2,3]),$r.setAttribute("position",new Ps(n,3,0,!1)),$r.setAttribute("uv",new Ps(n,2,3,!1))}this.geometry=$r,this.material=e,this.center=new Ie(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qr.setFromMatrixScale(this.matrixWorld),pm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),eo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qr.multiplyScalar(-eo.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;wc(Sc.set(-.5,-.5,0),eo,o,Qr,s,r),wc(ea.set(.5,-.5,0),eo,o,Qr,s,r),wc(Tc.set(.5,.5,0),eo,o,Qr,s,r),ip.set(0,0),cu.set(1,0),sp.set(1,1);let a=e.ray.intersectTriangle(Sc,ea,Tc,!1,$o);if(a===null&&(wc(ea.set(-.5,.5,0),eo,o,Qr,s,r),cu.set(0,1),a=e.ray.intersectTriangle(Sc,Tc,ea,!1,$o),a===null))return;let c=e.ray.origin.distanceTo($o);c<e.near||c>e.far||t.push({distance:c,point:$o.clone(),uv:Ji.getInterpolation($o,Sc,ea,Tc,ip,cu,sp,new Ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function wc(i,e,t,n,s,r){to.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Qo.x=r*to.x-s*to.y,Qo.y=s*to.x+r*to.y):Qo.copy(to),i.copy(e),i.x+=Qo.x,i.y+=Qo.y,i.applyMatrix4(pm)}var rp=new L,op=new je,ap=new je,tv=new L,cp=new Ce,Ac=new L,lu=new Tn,lp=new Ce,hu=new or,va=class extends Ge{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=_u,this.bindMatrix=new Ce,this.bindMatrixInverse=new Ce,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Un),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ac),this.boundingBox.expandByPoint(Ac)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Tn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ac),this.boundingSphere.expandByPoint(Ac)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lu.copy(this.boundingSphere),lu.applyMatrix4(s),e.ray.intersectsSphere(lu)!==!1&&(lp.copy(s).invert(),hu.copy(e.ray).applyMatrix4(lp),!(this.boundingBox!==null&&hu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,hu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new je,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===_u?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Qp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;op.fromBufferAttribute(s.attributes.skinIndex,e),ap.fromBufferAttribute(s.attributes.skinWeight,e),rp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=ap.getComponent(r);if(o!==0){let a=op.getComponent(r);cp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(tv.copy(rp).applyMatrix4(cp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},fo=class extends mt{constructor(){super(),this.isBone=!0,this.type="Bone"}},pn=class extends Zt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=$t,u=$t,h,d){super(null,o,a,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hp=new Ce,nv=new Ce,xa=class i{constructor(e=[],t=[]){this.uuid=fi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ce)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ce;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:nv;hp.multiplyMatrices(a,t[r]),hp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new pn(t,e,e,Wt,ei);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new fo),this.bones.push(o),this.boneInverses.push(new Ce().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},pi=class extends At{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},no=new Ce,up=new Ce,Ec=[],dp=new Un,iv=new Ce,ta=new Ge,na=new Tn,mn=class extends Ge{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new pi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,iv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,no),dp.copy(e.boundingBox).applyMatrix4(no),this.boundingBox.union(dp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,no),na.copy(e.boundingSphere).applyMatrix4(no),this.boundingSphere.union(na)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ta.geometry=this.geometry,ta.material=this.material,ta.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),na.copy(this.boundingSphere),na.applyMatrix4(n),e.ray.intersectsSphere(na)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,no),up.multiplyMatrices(n,no),ta.matrixWorld=up,ta.raycast(e,Ec);for(let o=0,a=Ec.length;o<a;o++){let c=Ec[o];c.instanceId=r,c.object=this,t.push(c)}Ec.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new pi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new pn(new Float32Array(s*this.count),s,this.count,vr,ei));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},uu=new L,sv=new L,rv=new Xe,Kn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=uu.subVectors(n,t).cross(sv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(uu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||rv.getNormalMatrix(e),s=this.coplanarPoint(uu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qs=new Tn,ov=new Ie(.5,.5),Rc=new L,po=class{constructor(e=new Kn,t=new Kn,n=new Kn,s=new Kn,r=new Kn,o=new Kn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=di,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],v=r[9],m=r[10],p=r[11],x=r[12],y=r[13],M=r[14],w=r[15];if(s[0].setComponents(l-o,f-u,p-g,w-x).normalize(),s[1].setComponents(l+o,f+u,p+g,w+x).normalize(),s[2].setComponents(l+a,f+h,p+v,w+y).normalize(),s[3].setComponents(l-a,f-h,p-v,w-y).normalize(),n)s[4].setComponents(c,d,m,M).normalize(),s[5].setComponents(l-c,f-d,p-m,w-M).normalize();else if(s[4].setComponents(l-c,f-d,p-m,w-M).normalize(),t===di)s[5].setComponents(l+c,f+d,p+m,w+M).normalize();else if(t===ca)s[5].setComponents(c,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qs)}intersectsSprite(e){Qs.center.set(0,0,0);let t=ov.distanceTo(e.center);return Qs.radius=.7071067811865476+t,Qs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Rc.x=s.normal.x>0?e.max.x:e.min.x,Rc.y=s.normal.y>0?e.max.y:e.min.y,Rc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Rc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ns=class extends on{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Wc=new L,Xc=new L,fp=new Ce,ia=new or,Cc=new Tn,du=new L,pp=new L,is=class extends mt{constructor(e=new st,t=new ns){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Wc.fromBufferAttribute(t,s-1),Xc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Wc.distanceTo(Xc);e.setAttribute("lineDistance",new ke(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cc.copy(n.boundingSphere),Cc.applyMatrix4(s),Cc.radius+=r,e.ray.intersectsSphere(Cc)===!1)return;fp.copy(s).invert(),ia.copy(e.ray).applyMatrix4(fp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=l){let p=u.getX(v),x=u.getX(v+1),y=Pc(this,e,ia,c,p,x,v);y&&t.push(y)}if(this.isLineLoop){let v=u.getX(g-1),m=u.getX(f),p=Pc(this,e,ia,c,v,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=l){let p=Pc(this,e,ia,c,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=Pc(this,e,ia,c,g-1,f,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Pc(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Wc.fromBufferAttribute(a,s),Xc.fromBufferAttribute(a,r),t.distanceSqToSegment(Wc,Xc,du,pp)>n)return;du.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(du);if(!(l<e.near||l>e.far))return{distance:l,point:pp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var mp=new L,gp=new L,cr=class extends is{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)mp.fromBufferAttribute(t,s),gp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+mp.distanceTo(gp);e.setAttribute("lineDistance",new ke(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},_a=class extends is{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Is=class extends on{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vp=new Ce,Tu=new or,Ic=new Tn,Lc=new L,$n=class extends mt{constructor(e=new st,t=new Is){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ic.copy(n.boundingSphere),Ic.applyMatrix4(s),Ic.radius+=r,e.ray.intersectsSphere(Ic)===!1)return;vp.copy(s).invert(),Tu.copy(e.ray).applyMatrix4(vp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,v=f;g<v;g++){let m=l.getX(g);Lc.fromBufferAttribute(h,m),xp(Lc,m,c,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,v=f;g<v;g++)Lc.fromBufferAttribute(h,g),xp(Lc,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function xp(i,e,t,n,s,r,o){let a=Tu.distanceSqToPoint(i);if(a<t){let c=new L;Tu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var lr=class extends Zt{constructor(e,t,n=Ni,s,r,o,a=$t,c=$t,l,u=oo,h=1){if(u!==oo&&u!==yo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new lo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ya=class extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ma=class i extends st{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new L,u=new Ie;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ke(o,3)),this.setAttribute("normal",new ke(a,3)),this.setAttribute("uv",new ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ss=class i extends st{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],g=0,v=[],m=n/2,p=0;x(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new ke(h,3)),this.setAttribute("normal",new ke(d,3)),this.setAttribute("uv",new ke(f,2));function x(){let M=new L,w=new L,S=0,A=(t-e)/n;for(let R=0;R<=r;R++){let _=[],b=R/r,C=b*(t-e)+e;for(let D=0;D<=s;D++){let U=D/s,O=U*c+a,G=Math.sin(O),k=Math.cos(O);w.x=C*G,w.y=-b*n+m,w.z=C*k,h.push(w.x,w.y,w.z),M.set(G,A,k).normalize(),d.push(M.x,M.y,M.z),f.push(U,1-b),_.push(g++)}v.push(_)}for(let R=0;R<s;R++)for(let _=0;_<r;_++){let b=v[_][R],C=v[_+1][R],D=v[_+1][R+1],U=v[_][R+1];(e>0||_!==0)&&(u.push(b,C,U),S+=3),(t>0||_!==r-1)&&(u.push(C,D,U),S+=3)}l.addGroup(p,S,0),p+=S}function y(M){let w=g,S=new Ie,A=new L,R=0,_=M===!0?e:t,b=M===!0?1:-1;for(let D=1;D<=s;D++)h.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),g++;let C=g;for(let D=0;D<=s;D++){let O=D/s*c+a,G=Math.cos(O),k=Math.sin(O);A.x=_*k,A.y=m*b,A.z=_*G,h.push(A.x,A.y,A.z),d.push(0,b,0),S.x=G*.5+.5,S.y=k*.5*b+.5,f.push(S.x,S.y),g++}for(let D=0;D<s;D++){let U=w+D,O=C+D;M===!0?u.push(O,O+1,U):u.push(O+1,O,U),R+=3}l.addGroup(p,R,M===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ba=class i extends st{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new ke(r,3)),this.setAttribute("normal",new ke(r.slice(),3)),this.setAttribute("uv",new ke(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let y=new L,M=new L,w=new L;for(let S=0;S<t.length;S+=3)f(t[S+0],y),f(t[S+1],M),f(t[S+2],w),c(y,M,w,x)}function c(x,y,M,w){let S=w+1,A=[];for(let R=0;R<=S;R++){A[R]=[];let _=x.clone().lerp(M,R/S),b=y.clone().lerp(M,R/S),C=S-R;for(let D=0;D<=C;D++)D===0&&R===S?A[R][D]=_:A[R][D]=_.clone().lerp(b,D/C)}for(let R=0;R<S;R++)for(let _=0;_<2*(S-R)-1;_++){let b=Math.floor(_/2);_%2===0?(d(A[R][b+1]),d(A[R+1][b]),d(A[R][b])):(d(A[R][b+1]),d(A[R+1][b+1]),d(A[R+1][b]))}}function l(x){let y=new L;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(x),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function u(){let x=new L;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];let M=m(x)/2/Math.PI+.5,w=p(x)/Math.PI+.5;o.push(M,1-w)}g(),h()}function h(){for(let x=0;x<o.length;x+=6){let y=o[x+0],M=o[x+2],w=o[x+4],S=Math.max(y,M,w),A=Math.min(y,M,w);S>.9&&A<.1&&(y<.2&&(o[x+0]+=1),M<.2&&(o[x+2]+=1),w<.2&&(o[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,y){let M=x*3;y.x=e[M+0],y.y=e[M+1],y.z=e[M+2]}function g(){let x=new L,y=new L,M=new L,w=new L,S=new Ie,A=new Ie,R=new Ie;for(let _=0,b=0;_<r.length;_+=9,b+=6){x.set(r[_+0],r[_+1],r[_+2]),y.set(r[_+3],r[_+4],r[_+5]),M.set(r[_+6],r[_+7],r[_+8]),S.set(o[b+0],o[b+1]),A.set(o[b+2],o[b+3]),R.set(o[b+4],o[b+5]),w.copy(x).add(y).add(M).divideScalar(3);let C=m(w);v(S,b+0,x,C),v(A,b+2,y,C),v(R,b+4,M,C)}}function v(x,y,M,w){w<0&&x.x===1&&(o[y]=x.x-1),M.x===0&&M.z===0&&(o[y]=w/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Sa=class i extends ba{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var qc=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Ie:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],o=[],a=new L,c=new Ce;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ze(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ze(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Ku(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Dc=new L,fu=new Ku,pu=new Ku,mu=new Ku,hr=class extends qc{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Dc.subVectors(s[0],s[1]).add(s[0]),l=Dc);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Dc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Dc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),fu.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,g,v,m),pu.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,g,v,m),mu.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(fu.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),pu.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),mu.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(fu.calc(c),pu.calc(c),mu.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Ta=class i extends ba{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ot=class i extends st{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,d=t/c,f=[],g=[],v=[],m=[];for(let p=0;p<u;p++){let x=p*d-o;for(let y=0;y<l;y++){let M=y*h-r;g.push(M,-x,0),v.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){let y=x+l*p,M=x+l*(p+1),w=x+1+l*(p+1),S=x+1+l*p;f.push(y,M,S),f.push(M,w,S)}this.setIndex(f),this.setAttribute("position",new ke(g,3)),this.setAttribute("normal",new ke(v,3)),this.setAttribute("uv",new ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Vt=class i extends st{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new L,d=new L,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let x=[],y=p/n,M=0;p===0&&o===0?M=.5/t:p===n&&c===Math.PI&&(M=-.5/t);for(let w=0;w<=t;w++){let S=w/t;h.x=-e*Math.cos(s+S*r)*Math.sin(o+y*a),h.y=e*Math.cos(o+y*a),h.z=e*Math.sin(s+S*r)*Math.sin(o+y*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),m.push(S+M,1-y),x.push(l++)}u.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let y=u[p][x+1],M=u[p][x],w=u[p+1][x],S=u[p+1][x+1];(p!==0||o>0)&&f.push(y,M,S),(p!==n-1||c<Math.PI)&&f.push(M,w,S)}this.setIndex(f),this.setAttribute("position",new ke(g,3)),this.setAttribute("normal",new ke(v,3)),this.setAttribute("uv",new ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ur=class i extends st{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new L,h=new L,d=new L;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let v=g/s*r,m=f/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(v),h.y=(e+t*Math.cos(m))*Math.sin(v),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,x=(s+1)*f+g;o.push(v,m,x),o.push(m,p,x)}this.setIndex(o),this.setAttribute("position",new ke(a,3)),this.setAttribute("normal",new ke(c,3)),this.setAttribute("uv",new ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ei=class extends on{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ql,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wn=class extends Ei{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ie(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},rs=class extends on{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new fe(16777215),this.specular=new fe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ql,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Yc=class extends on{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Zc=class extends on{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Nc(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function av(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function cv(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function _p(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function mm(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var os=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Kc=class extends os{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yu,endingEnd:yu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Mu:r=e,a=2*t-n;break;case bu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Mu:o=e,c=2*n-t;break;case bu:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,x=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,y=(-1-f)*m+(1.5+f)*v+.5*g,M=f*m-f*v;for(let w=0;w!==a;++w)r[w]=p*o[u+w]+x*o[l+w]+y*o[c+w]+M*o[h+w];return r}},jc=class extends os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*h+o[c+d]*u;return r}},Jc=class extends os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},An=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Nc(t,this.TimeBufferType),this.values=Nc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Nc(e.times,Array),values:Nc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Kc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ir:t=this.InterpolantFactoryMethodDiscrete;break;case sr:t=this.InterpolantFactoryMethodLinear;break;case Uc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ir;case this.InterpolantFactoryMethodLinear:return sr;case this.InterpolantFactoryMethodSmooth:return Uc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&av(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Uc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){let v=t[h+g];if(v!==t[d+g]||v!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=sr;var as=class extends An{constructor(e,t,n){super(e,t,n)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=ir;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var wa=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};wa.prototype.ValueTypeName="color";var Ri=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};Ri.prototype.ValueTypeName="number";var $c=class extends os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)Sn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ci=class extends An{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new $c(this.times,this.values,this.getValueSize(),e)}};Ci.prototype.ValueTypeName="quaternion";Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends An{constructor(e,t,n){super(e,t,n)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=ir;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};Pi.prototype.ValueTypeName="vector";var Aa=class{constructor(e="",t=-1,n=[],s=em){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=fi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(hv(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(An.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=cv(c);c=_p(c,1,u),l=_p(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Ri(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,f,g,v){if(f.length!==0){let m=[],p=[];mm(f,m,p,g),m.length!==0&&v.push(new h(d,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let d=l[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let v=0;v<d[g].morphTargets.length;v++)f[d[g].morphTargets[v]]=-1;for(let v in f){let m=[],p=[];for(let x=0;x!==d[g].morphTargets.length;++x){let y=d[g];m.push(y.time),p.push(y.morphTarget===v?1:0)}s.push(new Ri(".morphTargetInfluence["+v+"]",m,p))}c=f.length*o}else{let f=".bones["+t[h].name+"]";n(Pi,f+".position",d,"pos",s),n(Ci,f+".quaternion",d,"rot",s),n(Pi,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function lv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ri;case"vector":case"vector2":case"vector3":case"vector4":return Pi;case"color":return wa;case"quaternion":return Ci;case"bool":case"boolean":return as;case"string":return cs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function hv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=lv(i.type);if(i.times===void 0){let t=[],n=[];mm(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Ai={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Qc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},gm=new Qc,Ii=class{constructor(e){this.manager=e!==void 0?e:gm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ii.DEFAULT_MATERIAL_NAME="__DEFAULT";var ji={},wu=class extends Error{constructor(e,t){super(e),this.response=t}},mo=class extends Ii{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ai.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ji[e]!==void 0){ji[e].push({onLoad:t,onProgress:n,onError:s});return}ji[e]=[],ji[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=ji[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,v=0,m=new ReadableStream({start(p){x();function x(){h.read().then(({done:y,value:M})=>{if(y)p.close();else{v+=M.byteLength;let w=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:f});for(let S=0,A=u.length;S<A;S++){let R=u[S];R.onProgress&&R.onProgress(w)}p.enqueue(M),x()}},y=>{p.error(y)})}}});return new Response(m)}else throw new wu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{Ai.add(`file:${e}`,l);let u=ji[e];delete ji[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=ji[e];if(u===void 0)throw this.manager.itemError(e),l;delete ji[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var io=new WeakMap,el=class extends Ii{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ai.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=io.get(o);h===void 0&&(h=[],io.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=ao("img");function c(){u(),t&&t(this);let h=io.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}io.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),Ai.remove(`image:${e}`);let d=io.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(h)}io.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ai.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Ea=class extends Ii{constructor(e){super(e)}load(e,t,n,s){let r=new Zt,o=new el(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},dr=class extends mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new fe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Fn=class extends dr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},gu=new Ce,yp=new L,Mp=new L,Ra=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.mapType=mi,this.map=null,this.mapPass=null,this.matrix=new Ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new po,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;yp.setFromMatrixPosition(e.matrixWorld),t.position.copy(yp),Mp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mp),t.updateMatrixWorld(),gu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(gu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Au=class extends Ra{constructor(){super(new ct(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=rr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},fr=class extends dr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Au}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},bp=new Ce,sa=new L,vu=new L,Eu=class extends Ra{constructor(){super(new ct(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ie(4,2),this._viewportCount=6,this._viewports=[new je(2,1,1,1),new je(0,1,1,1),new je(3,1,1,1),new je(1,1,1,1),new je(3,0,1,1),new je(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),sa.setFromMatrixPosition(e.matrixWorld),n.position.copy(sa),vu.copy(n.position),vu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(vu),n.updateMatrixWorld(),s.makeTranslation(-sa.x,-sa.y,-sa.z),bp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bp,n.coordinateSystem,n.reversedDepth)}},Li=class extends dr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Eu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ls=class extends pa{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ru=class extends Ra{constructor(){super(new ls(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ht=class extends dr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.shadow=new Ru}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var hs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ca=class extends st{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var xu=new WeakMap,Pa=class extends Ii{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ai.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(xu.has(o)===!0)s&&s(xu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ai.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),xu.set(c,l),Ai.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ai.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var tl=class extends ct{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var ju="\\[\\]\\.:\\/",uv=new RegExp("["+ju+"]","g"),Ju="[^"+ju+"]",dv="[^"+ju.replace("\\.","")+"]",fv=/((?:WC+[\/:])*)/.source.replace("WC",Ju),pv=/(WCOD+)?/.source.replace("WCOD",dv),mv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ju),gv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ju),vv=new RegExp("^"+fv+pv+mv+gv+"$"),xv=["material","materials","bones","map"],Cu=class{constructor(e,t,n){let s=n||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(uv,"")}static parseTrackName(e){let t=vv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);xv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=Cu;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xb=new Float32Array(1);function $u(i,e,t,n){let s=_v(n);switch(t){case Bu:return i*e;case vr:return i*e/s.components*s.byteLength;case ml:return i*e/s.components*s.byteLength;case zu:return i*e*2/s.components*s.byteLength;case gl:return i*e*2/s.components*s.byteLength;case ku:return i*e*3/s.components*s.byteLength;case Wt:return i*e*4/s.components*s.byteLength;case vl:return i*e*4/s.components*s.byteLength;case Da:case Na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ua:case Fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _l:case Ml:return Math.max(i,16)*Math.max(e,8)/4;case xl:case yl:return Math.max(i,8)*Math.max(e,8)/2;case bl:case Sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Al:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case El:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Il:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ol:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Bl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case kl:case zl:case Vl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Hl:case Gl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Wl:case Xl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _v(i){switch(i){case mi:case Nu:return{byteLength:1,components:1};case xo:case Uu:case gn:return{byteLength:2,components:1};case fl:case pl:return{byteLength:2,components:4};case Ni:case dl:case ei:return{byteLength:4,components:1};case Fu:case Ou:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function zm(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Mv(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],v=h[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,h[d]=v)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let v=h[f];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var bv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sv=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Tv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Av=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ev=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Cv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pv=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Iv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nv=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Uv=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Fv=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ov=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Bv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wv=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Xv=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,qv=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Yv=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Zv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$v="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ex=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,tx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,nx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ix=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,rx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ox=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ax=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,hx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ux=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,px=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,mx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_x=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,yx=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Mx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,bx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Sx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ex=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Px=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ix=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ux=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ox=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Bx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,zx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Xx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Jx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$x=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,e1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,t1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,n1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,i1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,s1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,r1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,o1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,a1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,c1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,l1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,h1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,u1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,d1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,f1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,p1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,m1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,g1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,v1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,x1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,_1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,y1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,M1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,R1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,C1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,P1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,I1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,N1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,U1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,F1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,O1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,B1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,k1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,z1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,V1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,H1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,G1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,W1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,X1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,q1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Y1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Z1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,K1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,j1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,J1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Q1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,e_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,qe={alphahash_fragment:bv,alphahash_pars_fragment:Sv,alphamap_fragment:Tv,alphamap_pars_fragment:wv,alphatest_fragment:Av,alphatest_pars_fragment:Ev,aomap_fragment:Rv,aomap_pars_fragment:Cv,batching_pars_vertex:Pv,batching_vertex:Iv,begin_vertex:Lv,beginnormal_vertex:Dv,bsdfs:Nv,iridescence_fragment:Uv,bumpmap_pars_fragment:Fv,clipping_planes_fragment:Ov,clipping_planes_pars_fragment:Bv,clipping_planes_pars_vertex:kv,clipping_planes_vertex:zv,color_fragment:Vv,color_pars_fragment:Hv,color_pars_vertex:Gv,color_vertex:Wv,common:Xv,cube_uv_reflection_fragment:qv,defaultnormal_vertex:Yv,displacementmap_pars_vertex:Zv,displacementmap_vertex:Kv,emissivemap_fragment:jv,emissivemap_pars_fragment:Jv,colorspace_fragment:$v,colorspace_pars_fragment:Qv,envmap_fragment:ex,envmap_common_pars_fragment:tx,envmap_pars_fragment:nx,envmap_pars_vertex:ix,envmap_physical_pars_fragment:px,envmap_vertex:sx,fog_vertex:rx,fog_pars_vertex:ox,fog_fragment:ax,fog_pars_fragment:cx,gradientmap_pars_fragment:lx,lightmap_pars_fragment:hx,lights_lambert_fragment:ux,lights_lambert_pars_fragment:dx,lights_pars_begin:fx,lights_toon_fragment:mx,lights_toon_pars_fragment:gx,lights_phong_fragment:vx,lights_phong_pars_fragment:xx,lights_physical_fragment:_x,lights_physical_pars_fragment:yx,lights_fragment_begin:Mx,lights_fragment_maps:bx,lights_fragment_end:Sx,logdepthbuf_fragment:Tx,logdepthbuf_pars_fragment:wx,logdepthbuf_pars_vertex:Ax,logdepthbuf_vertex:Ex,map_fragment:Rx,map_pars_fragment:Cx,map_particle_fragment:Px,map_particle_pars_fragment:Ix,metalnessmap_fragment:Lx,metalnessmap_pars_fragment:Dx,morphinstance_vertex:Nx,morphcolor_vertex:Ux,morphnormal_vertex:Fx,morphtarget_pars_vertex:Ox,morphtarget_vertex:Bx,normal_fragment_begin:kx,normal_fragment_maps:zx,normal_pars_fragment:Vx,normal_pars_vertex:Hx,normal_vertex:Gx,normalmap_pars_fragment:Wx,clearcoat_normal_fragment_begin:Xx,clearcoat_normal_fragment_maps:qx,clearcoat_pars_fragment:Yx,iridescence_pars_fragment:Zx,opaque_fragment:Kx,packing:jx,premultiplied_alpha_fragment:Jx,project_vertex:$x,dithering_fragment:Qx,dithering_pars_fragment:e1,roughnessmap_fragment:t1,roughnessmap_pars_fragment:n1,shadowmap_pars_fragment:i1,shadowmap_pars_vertex:s1,shadowmap_vertex:r1,shadowmask_pars_fragment:o1,skinbase_vertex:a1,skinning_pars_vertex:c1,skinning_vertex:l1,skinnormal_vertex:h1,specularmap_fragment:u1,specularmap_pars_fragment:d1,tonemapping_fragment:f1,tonemapping_pars_fragment:p1,transmission_fragment:m1,transmission_pars_fragment:g1,uv_pars_fragment:v1,uv_pars_vertex:x1,uv_vertex:_1,worldpos_vertex:y1,background_vert:M1,background_frag:b1,backgroundCube_vert:S1,backgroundCube_frag:T1,cube_vert:w1,cube_frag:A1,depth_vert:E1,depth_frag:R1,distanceRGBA_vert:C1,distanceRGBA_frag:P1,equirect_vert:I1,equirect_frag:L1,linedashed_vert:D1,linedashed_frag:N1,meshbasic_vert:U1,meshbasic_frag:F1,meshlambert_vert:O1,meshlambert_frag:B1,meshmatcap_vert:k1,meshmatcap_frag:z1,meshnormal_vert:V1,meshnormal_frag:H1,meshphong_vert:G1,meshphong_frag:W1,meshphysical_vert:X1,meshphysical_frag:q1,meshtoon_vert:Y1,meshtoon_frag:Z1,points_vert:K1,points_frag:j1,shadow_vert:J1,shadow_frag:$1,sprite_vert:Q1,sprite_frag:e_},he={common:{diffuse:{value:new fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new fe(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Ui={basic:{uniforms:an([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:an([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new fe(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:an([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new fe(0)},specular:{value:new fe(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:an([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:an([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new fe(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:an([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:an([he.points,he.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:an([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:an([he.common,he.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:an([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:an([he.sprite,he.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:an([he.common,he.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:an([he.lights,he.fog,{color:{value:new fe(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Ui.physical={uniforms:an([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new fe(0)},specularColor:{value:new fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var Zl={r:0,b:0,g:0},_r=new jn,t_=new Ce;function n_(i,e,t,n,s,r,o){let a=new fe(0),c=r===!0?0:1,l,u,h=null,d=0,f=null;function g(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?t:e).get(M)),M}function v(y){let M=!1,w=g(y);w===null?p(a,c):w&&w.isColor&&(p(w,1),M=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,M){let w=g(M);w&&(w.isCubeTexture||w.mapping===La)?(u===void 0&&(u=new Ge(new Jn(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:xr(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),_r.copy(M.backgroundRotation),_r.x*=-1,_r.y*=-1,_r.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(_r.y*=-1,_r.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(t_.makeRotationFromEuler(_r)),u.material.toneMapped=tt.getTransfer(w.colorSpace)!==pt,(h!==w||d!==w.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=w,d=w.version,f=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Ge(new Ot(2,2),new Ke({name:"BackgroundMaterial",uniforms:xr(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=tt.getTransfer(w.colorSpace)!==pt,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||d!==w.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=w,d=w.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,M){y.getRGB(Zl,Zu(i)),n.buffers.color.setClear(Zl.r,Zl.g,Zl.b,M,o)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),c=M,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:v,addToRenderList:m,dispose:x}}function i_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(b,C,D,U,O){let G=!1,k=h(U,D,C);r!==k&&(r=k,l(r.object)),G=f(b,U,D,O),G&&g(b,U,D,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,M(b,C,D,U),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function h(b,C,D){let U=D.wireframe===!0,O=n[b.id];O===void 0&&(O={},n[b.id]=O);let G=O[C.id];G===void 0&&(G={},O[C.id]=G);let k=G[U];return k===void 0&&(k=d(c()),G[U]=k),k}function d(b){let C=[],D=[],U=[];for(let O=0;O<t;O++)C[O]=0,D[O]=0,U[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:U,object:b,attributes:{},index:null}}function f(b,C,D,U){let O=r.attributes,G=C.attributes,k=0,Y=D.getAttributes();for(let V in Y)if(Y[V].location>=0){let le=O[V],ye=G[V];if(ye===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(ye=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(ye=b.instanceColor)),le===void 0||le.attribute!==ye||ye&&le.data!==ye.data)return!0;k++}return r.attributesNum!==k||r.index!==U}function g(b,C,D,U){let O={},G=C.attributes,k=0,Y=D.getAttributes();for(let V in Y)if(Y[V].location>=0){let le=G[V];le===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(le=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(le=b.instanceColor));let ye={};ye.attribute=le,le&&le.data&&(ye.data=le.data),O[V]=ye,k++}r.attributes=O,r.attributesNum=k,r.index=U}function v(){let b=r.newAttributes;for(let C=0,D=b.length;C<D;C++)b[C]=0}function m(b){p(b,0)}function p(b,C){let D=r.newAttributes,U=r.enabledAttributes,O=r.attributeDivisors;D[b]=1,U[b]===0&&(i.enableVertexAttribArray(b),U[b]=1),O[b]!==C&&(i.vertexAttribDivisor(b,C),O[b]=C)}function x(){let b=r.newAttributes,C=r.enabledAttributes;for(let D=0,U=C.length;D<U;D++)C[D]!==b[D]&&(i.disableVertexAttribArray(D),C[D]=0)}function y(b,C,D,U,O,G,k){k===!0?i.vertexAttribIPointer(b,C,D,O,G):i.vertexAttribPointer(b,C,D,U,O,G)}function M(b,C,D,U){v();let O=U.attributes,G=D.getAttributes(),k=C.defaultAttributeValues;for(let Y in G){let V=G[Y];if(V.location>=0){let ne=O[Y];if(ne===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(ne=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(ne=b.instanceColor)),ne!==void 0){let le=ne.normalized,ye=ne.itemSize,He=e.get(ne);if(He===void 0)continue;let ot=He.buffer,dt=He.type,nt=He.bytesPerElement,Z=dt===i.INT||dt===i.UNSIGNED_INT||ne.gpuType===dl;if(ne.isInterleavedBufferAttribute){let K=ne.data,re=K.stride,Ue=ne.offset;if(K.isInstancedInterleavedBuffer){for(let Ee=0;Ee<V.locationSize;Ee++)p(V.location+Ee,K.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Ee=0;Ee<V.locationSize;Ee++)m(V.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let Ee=0;Ee<V.locationSize;Ee++)y(V.location+Ee,ye/V.locationSize,dt,le,re*nt,(Ue+ye/V.locationSize*Ee)*nt,Z)}else{if(ne.isInstancedBufferAttribute){for(let K=0;K<V.locationSize;K++)p(V.location+K,ne.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let K=0;K<V.locationSize;K++)m(V.location+K);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let K=0;K<V.locationSize;K++)y(V.location+K,ye/V.locationSize,dt,le,ye*nt,ye/V.locationSize*K*nt,Z)}}else if(k!==void 0){let le=k[Y];if(le!==void 0)switch(le.length){case 2:i.vertexAttrib2fv(V.location,le);break;case 3:i.vertexAttrib3fv(V.location,le);break;case 4:i.vertexAttrib4fv(V.location,le);break;default:i.vertexAttrib1fv(V.location,le)}}}}x()}function w(){R();for(let b in n){let C=n[b];for(let D in C){let U=C[D];for(let O in U)u(U[O].object),delete U[O];delete C[D]}delete n[b]}}function S(b){if(n[b.id]===void 0)return;let C=n[b.id];for(let D in C){let U=C[D];for(let O in U)u(U[O].object),delete U[O];delete C[D]}delete n[b.id]}function A(b){for(let C in n){let D=n[C];if(D[b.id]===void 0)continue;let U=D[b.id];for(let O in U)u(U[O].object),delete U[O];delete D[b.id]}}function R(){_(),o=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:_,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function s_(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,n,1)}function c(l,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*d[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function r_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Wt&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let R=A===gn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==mi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ei&&!R)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:w,maxSamples:S}}function o_(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Kn,a=new Xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let x=r?0:n,y=x*4,M=p.clippingState||null;c.value=M,M=u(g,d,y,f);for(let w=0;w!==y;++w)M[w]=t[w];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let p=f+v*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,M=f;y!==v;++y,M+=4)o.copy(h[y]).applyMatrix4(x,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function a_(i){let e=new WeakMap;function t(o,a){return a===go?o.mapping=pr:a===hl&&(o.mapping=mr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===go||a===hl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Gc(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var So=4,vm=[.125,.215,.35,.446,.526,.582],br=20,Qu=new ls,xm=new fe,ed=null,td=0,nd=0,id=!1,Mr=(1+Math.sqrt(5))/2,bo=1/Mr,_m=[new L(-Mr,bo,0),new L(Mr,bo,0),new L(-bo,0,Mr),new L(bo,0,Mr),new L(0,Mr,-bo),new L(0,Mr,bo),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],c_=new L,wo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=c_}=r;ed=this._renderer.getRenderTarget(),td=this._renderer.getActiveCubeFace(),nd=this._renderer.getActiveMipmapLevel(),id=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ed,td,nd),this._renderer.xr.enabled=id,e.scissorTest=!1,Kl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===pr||e.mapping===mr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ed=this._renderer.getRenderTarget(),td=this._renderer.getActiveCubeFace(),nd=this._renderer.getActiveMipmapLevel(),id=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:It,minFilter:It,generateMipmaps:!1,type:gn,format:Wt,colorSpace:Qt,depthBuffer:!1},s=ym(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ym(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=l_(r)),this._blurMaterial=h_(r,e,t)}return s}_compileMaterial(e){let t=new Ge(this._lodPlanes[0],e);this._renderer.compile(t,Qu)}_sceneToCubeUV(e,t,n,s,r){let c=new ct(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(xm),h.toneMapping=ds,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let v=new zt({name:"PMREM.Background",side:Bt,depthWrite:!1,depthTest:!1}),m=new Ge(new Jn,v),p=!1,x=e.background;x?x.isColor&&(v.color.copy(x),e.background=null,p=!0):(v.color.copy(xm),p=!0);for(let y=0;y<6;y++){let M=y%3;M===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[y],r.y,r.z)):M===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[y]));let w=this._cubeSize;Kl(s,M*w,y>2?w:0,w,w),h.setRenderTarget(s),p&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===pr||e.mapping===mr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ge(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Kl(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Qu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=_m[(s-r-1)%_m.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ge(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*br-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):br;m>br&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${br}`);let p=[],x=0;for(let A=0;A<br;++A){let R=A/v,_=Math.exp(-R*R/2);p.push(_),A===0?x+=_:A<m&&(x+=2*_)}for(let A=0;A<p.length;A++)p[A]=p[A]/x;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;let M=this._sizeLods[s],w=3*M*(s>y-So?s-y+So:0),S=4*(this._cubeSize-M);Kl(t,w,S,3*M,2*M),c.setRenderTarget(t),c.render(h,Qu)}};function l_(i){let e=[],t=[],n=[],s=i,r=i-So+1+vm.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-So?c=vm[o-i+So-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,v=3,m=2,p=1,x=new Float32Array(v*g*f),y=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let S=0;S<f;S++){let A=S%3*2/3-1,R=S>2?0:-1,_=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];x.set(_,v*g*S),y.set(d,m*g*S);let b=[S,S,S,S,S,S];M.set(b,p*g*S)}let w=new st;w.setAttribute("position",new At(x,v)),w.setAttribute("uv",new At(y,m)),w.setAttribute("faceIndex",new At(M,p)),e.push(w),s>So&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ym(i,e,t){let n=new en(i,e,t);return n.texture.mapping=La,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Kl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function h_(i,e,t){let n=new Float32Array(br),s=new L(0,1,0);return new Ke({name:"SphericalGaussianBlur",defines:{n:br,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:fd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:us,depthTest:!1,depthWrite:!1})}function Mm(){return new Ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:us,depthTest:!1,depthWrite:!1})}function bm(){return new Ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:us,depthTest:!1,depthWrite:!1})}function fd(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function u_(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===go||c===hl,u=c===pr||c===mr;if(l||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new wo(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return l&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new wo(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function d_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&co("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function f_(i,e,t,n){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function l(h){let d=[],f=h.index,g=h.attributes.position,v=0;if(f!==null){let x=f.array;v=f.version;for(let y=0,M=x.length;y<M;y+=3){let w=x[y+0],S=x[y+1],A=x[y+2];d.push(w,S,S,A,A,w)}}else if(g!==void 0){let x=g.array;v=g.version;for(let y=0,M=x.length/3-1;y<M;y+=3){let w=y+0,S=y+1,A=y+2;d.push(w,S,S,A,A,w)}}else return;let m=new(Yu(d)?fa:da)(d,1);m.version=v;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function p_(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function h(d,f,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,g);let p=0;for(let x=0;x<g;x++)p+=f[x]*v[x];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function m_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function g_(i,e,t){let n=new WeakMap,s=new je;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let _=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let M=a.attributes.position.count*y,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let S=new Float32Array(M*w*4*h),A=new la(S,M,w,h);A.type=ei,A.needsUpdate=!0;let R=y*4;for(let b=0;b<h;b++){let C=m[b],D=p[b],U=x[b],O=M*w*4*b;for(let G=0;G<C.count;G++){let k=G*R;f===!0&&(s.fromBufferAttribute(C,G),S[O+k+0]=s.x,S[O+k+1]=s.y,S[O+k+2]=s.z,S[O+k+3]=0),g===!0&&(s.fromBufferAttribute(D,G),S[O+k+4]=s.x,S[O+k+5]=s.y,S[O+k+6]=s.z,S[O+k+7]=0),v===!0&&(s.fromBufferAttribute(U,G),S[O+k+8]=s.x,S[O+k+9]=s.y,S[O+k+10]=s.z,S[O+k+11]=U.itemSize===4?s.w:1)}}d={count:h,texture:A,size:new Ie(M,w)},n.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function v_(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Vm=new Zt,Sm=new lr(1,1),Hm=new la,Gm=new Vc,Wm=new ma,Tm=[],wm=[],Am=new Float32Array(16),Em=new Float32Array(9),Rm=new Float32Array(4);function Ao(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Tm[s];if(r===void 0&&(r=new Float32Array(s),Tm[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function $l(i,e){let t=wm[e];t===void 0&&(t=new Int32Array(e),wm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function x_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function __(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function y_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function M_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function b_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;Rm.set(n),i.uniformMatrix2fv(this.addr,!1,Rm),qt(t,n)}}function S_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;Em.set(n),i.uniformMatrix3fv(this.addr,!1,Em),qt(t,n)}}function T_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;Am.set(n),i.uniformMatrix4fv(this.addr,!1,Am),qt(t,n)}}function w_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function A_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function E_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function R_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function C_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function P_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function I_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function L_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function D_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Sm.compareFunction=Hu,r=Sm):r=Vm,t.setTexture2D(e||r,s)}function N_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Gm,s)}function U_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Wm,s)}function F_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Hm,s)}function O_(i){switch(i){case 5126:return x_;case 35664:return __;case 35665:return y_;case 35666:return M_;case 35674:return b_;case 35675:return S_;case 35676:return T_;case 5124:case 35670:return w_;case 35667:case 35671:return A_;case 35668:case 35672:return E_;case 35669:case 35673:return R_;case 5125:return C_;case 36294:return P_;case 36295:return I_;case 36296:return L_;case 35678:case 36198:case 36298:case 36306:case 35682:return D_;case 35679:case 36299:case 36307:return N_;case 35680:case 36300:case 36308:case 36293:return U_;case 36289:case 36303:case 36311:case 36292:return F_}}function B_(i,e){i.uniform1fv(this.addr,e)}function k_(i,e){let t=Ao(e,this.size,2);i.uniform2fv(this.addr,t)}function z_(i,e){let t=Ao(e,this.size,3);i.uniform3fv(this.addr,t)}function V_(i,e){let t=Ao(e,this.size,4);i.uniform4fv(this.addr,t)}function H_(i,e){let t=Ao(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function G_(i,e){let t=Ao(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function W_(i,e){let t=Ao(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function X_(i,e){i.uniform1iv(this.addr,e)}function q_(i,e){i.uniform2iv(this.addr,e)}function Y_(i,e){i.uniform3iv(this.addr,e)}function Z_(i,e){i.uniform4iv(this.addr,e)}function K_(i,e){i.uniform1uiv(this.addr,e)}function j_(i,e){i.uniform2uiv(this.addr,e)}function J_(i,e){i.uniform3uiv(this.addr,e)}function $_(i,e){i.uniform4uiv(this.addr,e)}function Q_(i,e,t){let n=this.cache,s=e.length,r=$l(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Vm,r[o])}function ey(i,e,t){let n=this.cache,s=e.length,r=$l(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Gm,r[o])}function ty(i,e,t){let n=this.cache,s=e.length,r=$l(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Wm,r[o])}function ny(i,e,t){let n=this.cache,s=e.length,r=$l(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Hm,r[o])}function iy(i){switch(i){case 5126:return B_;case 35664:return k_;case 35665:return z_;case 35666:return V_;case 35674:return H_;case 35675:return G_;case 35676:return W_;case 5124:case 35670:return X_;case 35667:case 35671:return q_;case 35668:case 35672:return Y_;case 35669:case 35673:return Z_;case 5125:return K_;case 36294:return j_;case 36295:return J_;case 36296:return $_;case 35678:case 36198:case 36298:case 36306:case 35682:return Q_;case 35679:case 36299:case 36307:return ey;case 35680:case 36300:case 36308:case 36293:return ty;case 36289:case 36303:case 36311:case 36292:return ny}}var rd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=O_(t.type)}},od=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=iy(t.type)}},ad=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},sd=/(\w+)(\])?(\[|\.)?/g;function Cm(i,e){i.seq.push(e),i.map[e.id]=e}function sy(i,e,t){let n=i.name,s=n.length;for(sd.lastIndex=0;;){let r=sd.exec(n),o=sd.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Cm(t,l===void 0?new rd(a,i,e):new od(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new ad(a),Cm(t,h)),t=h}}}var To=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);sy(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Pm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ry=37297,oy=0;function ay(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Im=new Xe;function cy(i){tt._getMatrix(Im,tt.workingColorSpace,i);let e=`mat3( ${Im.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case aa:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Lm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+ay(i.getShaderSource(e),a)}else return r}function ly(i,e){let t=cy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function hy(i,e){let t;switch(e){case qp:t="Linear";break;case Yp:t="Reinhard";break;case Zp:t="Cineon";break;case Kp:t="ACESFilmic";break;case Jp:t="AgX";break;case $p:t="Neutral";break;case jp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var jl=new L;function uy(){tt.getLuminanceCoefficients(jl);let i=jl.x.toFixed(4),e=jl.y.toFixed(4),t=jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ba).join(`
`)}function fy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function py(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ba(i){return i!==""}function Dm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Nm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var my=/^[ \t]*#include +<([\w\d./]+)>/gm;function cd(i){return i.replace(my,vy)}var gy=new Map;function vy(i,e){let t=qe[e];if(t===void 0){let n=gy.get(e);if(n!==void 0)t=qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return cd(t)}var xy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Um(i){return i.replace(xy,_y)}function _y(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fm(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function yy(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ia?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===wp?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Di&&(e="SHADOWMAP_TYPE_VSM"),e}function My(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case pr:case mr:e="ENVMAP_TYPE_CUBE";break;case La:e="ENVMAP_TYPE_CUBE_UV";break}return e}function by(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case mr:e="ENVMAP_MODE_REFRACTION";break}return e}function Sy(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ll:e="ENVMAP_BLENDING_MULTIPLY";break;case Wp:e="ENVMAP_BLENDING_MIX";break;case Xp:e="ENVMAP_BLENDING_ADD";break}return e}function Ty(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function wy(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=yy(t),l=My(t),u=by(t),h=Sy(t),d=Ty(t),f=dy(t),g=fy(r),v=s.createProgram(),m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ba).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ba).join(`
`),p.length>0&&(p+=`
`)):(m=[Fm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ba).join(`
`),p=[Fm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ds?"#define TONE_MAPPING":"",t.toneMapping!==ds?qe.tonemapping_pars_fragment:"",t.toneMapping!==ds?hy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,ly("linearToOutputTexel",t.outputColorSpace),uy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ba).join(`
`)),o=cd(o),o=Dm(o,t),o=Nm(o,t),a=cd(a),a=Dm(a,t),a=Nm(a,t),o=Um(o),a=Um(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Wu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=x+m+o,M=x+p+a,w=Pm(s,s.VERTEX_SHADER,y),S=Pm(s,s.FRAGMENT_SHADER,M);s.attachShader(v,w),s.attachShader(v,S),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(C){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(v)||"",U=s.getShaderInfoLog(w)||"",O=s.getShaderInfoLog(S)||"",G=D.trim(),k=U.trim(),Y=O.trim(),V=!0,ne=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,w,S);else{let le=Lm(s,w,"vertex"),ye=Lm(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+G+`
`+le+`
`+ye)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(k===""||Y==="")&&(ne=!1);ne&&(C.diagnostics={runnable:V,programLog:G,vertexShader:{log:k,prefix:m},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(w),s.deleteShader(S),R=new To(s,v),_=py(s,v)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let _;this.getAttributes=function(){return _===void 0&&A(this),_};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,ry)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=oy++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=S,this}var Ay=0,ld=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new hd(e),t.set(e,n)),n}},hd=class{constructor(e){this.id=Ay++,this.code=e,this.usedTimes=0}};function Ey(i,e,t,n,s,r,o){let a=new ha,c=new ld,l=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,b,C,D,U){let O=D.fog,G=U.geometry,k=_.isMeshStandardMaterial?D.environment:null,Y=(_.isMeshStandardMaterial?t:e).get(_.envMap||k),V=Y&&Y.mapping===La?Y.image.height:null,ne=g[_.type];_.precision!==null&&(f=s.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let le=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ye=le!==void 0?le.length:0,He=0;G.morphAttributes.position!==void 0&&(He=1),G.morphAttributes.normal!==void 0&&(He=2),G.morphAttributes.color!==void 0&&(He=3);let ot,dt,nt,Z;if(ne){let ht=Ui[ne];ot=ht.vertexShader,dt=ht.fragmentShader}else ot=_.vertexShader,dt=_.fragmentShader,c.update(_),nt=c.getVertexShaderID(_),Z=c.getFragmentShaderID(_);let K=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),Ue=U.isInstancedMesh===!0,Ee=U.isBatchedMesh===!0,J=!!_.map,Le=!!_.matcap,I=!!Y,Ne=!!_.aoMap,xe=!!_.lightMap,Me=!!_.bumpMap,ae=!!_.normalMap,rt=!!_.displacementMap,me=!!_.emissiveMap,Ve=!!_.metalnessMap,Rt=!!_.roughnessMap,Qe=_.anisotropy>0,P=_.clearcoat>0,T=_.dispersion>0,z=_.iridescence>0,q=_.sheen>0,$=_.transmission>0,X=Qe&&!!_.anisotropyMap,Te=P&&!!_.clearcoatMap,oe=P&&!!_.clearcoatNormalMap,we=P&&!!_.clearcoatRoughnessMap,be=z&&!!_.iridescenceMap,ie=z&&!!_.iridescenceThicknessMap,pe=q&&!!_.sheenColorMap,Oe=q&&!!_.sheenRoughnessMap,Re=!!_.specularMap,ue=!!_.specularColorMap,Ye=!!_.specularIntensityMap,N=$&&!!_.transmissionMap,se=$&&!!_.thicknessMap,ce=!!_.gradientMap,_e=!!_.alphaMap,ee=_.alphaTest>0,j=!!_.alphaHash,Ae=!!_.extensions,We=ds;_.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(We=i.toneMapping);let bt={shaderID:ne,shaderType:_.type,shaderName:_.name,vertexShader:ot,fragmentShader:dt,defines:_.defines,customVertexShaderID:nt,customFragmentShaderID:Z,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:Ee,batchingColor:Ee&&U._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&U.instanceColor!==null,instancingMorph:Ue&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Qt,alphaToCoverage:!!_.alphaToCoverage,map:J,matcap:Le,envMap:I,envMapMode:I&&Y.mapping,envMapCubeUVHeight:V,aoMap:Ne,lightMap:xe,bumpMap:Me,normalMap:ae,displacementMap:d&&rt,emissiveMap:me,normalMapObjectSpace:ae&&_.normalMapType===im,normalMapTangentSpace:ae&&_.normalMapType===ql,metalnessMap:Ve,roughnessMap:Rt,anisotropy:Qe,anisotropyMap:X,clearcoat:P,clearcoatMap:Te,clearcoatNormalMap:oe,clearcoatRoughnessMap:we,dispersion:T,iridescence:z,iridescenceMap:be,iridescenceThicknessMap:ie,sheen:q,sheenColorMap:pe,sheenRoughnessMap:Oe,specularMap:Re,specularColorMap:ue,specularIntensityMap:Ye,transmission:$,transmissionMap:N,thicknessMap:se,gradientMap:ce,opaque:_.transparent===!1&&_.blending===tr&&_.alphaToCoverage===!1,alphaMap:_e,alphaTest:ee,alphaHash:j,combine:_.combine,mapUv:J&&v(_.map.channel),aoMapUv:Ne&&v(_.aoMap.channel),lightMapUv:xe&&v(_.lightMap.channel),bumpMapUv:Me&&v(_.bumpMap.channel),normalMapUv:ae&&v(_.normalMap.channel),displacementMapUv:rt&&v(_.displacementMap.channel),emissiveMapUv:me&&v(_.emissiveMap.channel),metalnessMapUv:Ve&&v(_.metalnessMap.channel),roughnessMapUv:Rt&&v(_.roughnessMap.channel),anisotropyMapUv:X&&v(_.anisotropyMap.channel),clearcoatMapUv:Te&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:oe&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&v(_.sheenRoughnessMap.channel),specularMapUv:Re&&v(_.specularMap.channel),specularColorMapUv:ue&&v(_.specularColorMap.channel),specularIntensityMapUv:Ye&&v(_.specularIntensityMap.channel),transmissionMapUv:N&&v(_.transmissionMap.channel),thicknessMapUv:se&&v(_.thicknessMap.channel),alphaMapUv:_e&&v(_.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ae||Qe),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!G.attributes.uv&&(J||_e),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:re,skinning:U.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:He,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:We,decodeVideoTexture:J&&_.map.isVideoTexture===!0&&tt.getTransfer(_.map.colorSpace)===pt,decodeVideoTextureEmissive:me&&_.emissiveMap.isVideoTexture===!0&&tt.getTransfer(_.emissiveMap.colorSpace)===pt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Et,flipSided:_.side===Bt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ae&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&_.extensions.multiDraw===!0||Ee)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return bt.vertexUv1s=l.has(1),bt.vertexUv2s=l.has(2),bt.vertexUv3s=l.has(3),l.clear(),bt}function p(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)b.push(C),b.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(x(b,_),y(b,_),b.push(i.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function x(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapCubeUVHeight),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.morphAttributeCount),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function y(_,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),_.push(a.mask)}function M(_){let b=g[_.type],C;if(b){let D=Ui[b];C=Yl.clone(D.uniforms)}else C=_.uniforms;return C}function w(_,b){let C;for(let D=0,U=u.length;D<U;D++){let O=u[D];if(O.cacheKey===b){C=O,++C.usedTimes;break}}return C===void 0&&(C=new wy(i,b,_,r),u.push(C)),C}function S(_){if(--_.usedTimes===0){let b=u.indexOf(_);u[b]=u[u.length-1],u.pop(),_.destroy()}}function A(_){c.remove(_)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:w,releaseProgram:S,releaseShaderCache:A,programs:u,dispose:R}}function Ry(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Cy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Om(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Bm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,d,f,g,v,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=v,p.group=m),e++,p}function a(h,d,f,g,v,m){let p=o(h,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(h,d,f,g,v,m){let p=o(h,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,d){t.length>1&&t.sort(h||Cy),n.length>1&&n.sort(d||Om),s.length>1&&s.sort(d||Om)}function u(){for(let h=e,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function Py(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Bm,i.set(n,[o])):s>=r.length?(o=new Bm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Iy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new fe};break;case"SpotLight":t={position:new L,direction:new L,color:new fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new fe,groundColor:new fe};break;case"RectAreaLight":t={color:new fe,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function Ly(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Dy=0;function Ny(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Uy(i){let e=new Iy,t=Ly(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let s=new L,r=new Ce,o=new Ce;function a(l){let u=0,h=0,d=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,x=0,y=0,M=0,w=0,S=0,A=0;l.sort(Ny);for(let _=0,b=l.length;_<b;_++){let C=l[_],D=C.color,U=C.intensity,O=C.distance,G=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=D.r*U,h+=D.g*U,d+=D.b*U;else if(C.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(C.sh.coefficients[k],U);A++}else if(C.isDirectionalLight){let k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Y=C.shadow,V=t.get(C);V.shadowIntensity=Y.intensity,V.shadowBias=Y.bias,V.shadowNormalBias=Y.normalBias,V.shadowRadius=Y.radius,V.shadowMapSize=Y.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=G,n.directionalShadowMatrix[f]=C.shadow.matrix,x++}n.directional[f]=k,f++}else if(C.isSpotLight){let k=e.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(D).multiplyScalar(U),k.distance=O,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,n.spot[v]=k;let Y=C.shadow;if(C.map&&(n.spotLightMap[w]=C.map,w++,Y.updateMatrices(C),C.castShadow&&S++),n.spotLightMatrix[v]=Y.matrix,C.castShadow){let V=t.get(C);V.shadowIntensity=Y.intensity,V.shadowBias=Y.bias,V.shadowNormalBias=Y.normalBias,V.shadowRadius=Y.radius,V.shadowMapSize=Y.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=G,M++}v++}else if(C.isRectAreaLight){let k=e.get(C);k.color.copy(D).multiplyScalar(U),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=k,m++}else if(C.isPointLight){let k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){let Y=C.shadow,V=t.get(C);V.shadowIntensity=Y.intensity,V.shadowBias=Y.bias,V.shadowNormalBias=Y.normalBias,V.shadowRadius=Y.radius,V.shadowMapSize=Y.mapSize,V.shadowCameraNear=Y.camera.near,V.shadowCameraFar=Y.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=C.shadow.matrix,y++}n.point[g]=k,g++}else if(C.isHemisphereLight){let k=e.get(C);k.skyColor.copy(C.color).multiplyScalar(U),k.groundColor.copy(C.groundColor).multiplyScalar(U),n.hemi[p]=k,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==x||R.numPointShadows!==y||R.numSpotShadows!==M||R.numSpotMaps!==w||R.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=M+w-S,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,R.directionalLength=f,R.pointLength=g,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=x,R.numPointShadows=y,R.numSpotShadows=M,R.numSpotMaps=w,R.numLightProbes=A,n.version=Dy++)}function c(l,u){let h=0,d=0,f=0,g=0,v=0,m=u.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){let y=l[p];if(y.isDirectionalLight){let M=n.directional[h];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),h++}else if(y.isSpotLight){let M=n.spot[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let M=n.hemi[v];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function km(i){let e=new Uy(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Fy(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new km(i),e.set(s,[a])):r>=o.length?(a=new km(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Oy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,By=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function ky(i,e,t){let n=new po,s=new Ie,r=new Ie,o=new je,a=new Yc({depthPacking:nm}),c=new Zc,l={},u=t.maxTextureSize,h={[Nn]:Bt,[Bt]:Nn,[Et]:Et},d=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:Oy,fragmentShader:By}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new st;g.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ge(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ia;let p=this.type;this.render=function(S,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let _=i.getRenderTarget(),b=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),D=i.state;D.setBlending(us),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let U=p!==Di&&this.type===Di,O=p===Di&&this.type!==Di;for(let G=0,k=S.length;G<k;G++){let Y=S[G],V=Y.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let ne=V.getFrameExtents();if(s.multiply(ne),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ne.x),s.x=r.x*ne.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ne.y),s.y=r.y*ne.y,V.mapSize.y=r.y)),V.map===null||U===!0||O===!0){let ye=this.type!==Di?{minFilter:$t,magFilter:$t}:{};V.map!==null&&V.map.dispose(),V.map=new en(s.x,s.y,ye),V.map.texture.name=Y.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let le=V.getViewportCount();for(let ye=0;ye<le;ye++){let He=V.getViewport(ye);o.set(r.x*He.x,r.y*He.y,r.x*He.z,r.y*He.w),D.viewport(o),V.updateMatrices(Y,ye),n=V.getFrustum(),M(A,R,V.camera,Y,this.type)}V.isPointLightShadow!==!0&&this.type===Di&&x(V,R),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(_,b,C)};function x(S,A){let R=e.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new en(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(A,null,R,d,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(A,null,R,f,v,null)}function y(S,A,R,_){let b=null,C=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)b=C;else if(b=R.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let D=b.uuid,U=A.uuid,O=l[D];O===void 0&&(O={},l[D]=O);let G=O[U];G===void 0&&(G=b.clone(),O[U]=G,A.addEventListener("dispose",w)),b=G}if(b.visible=A.visible,b.wireframe=A.wireframe,_===Di?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:h[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let D=i.properties.get(b);D.light=R}return b}function M(S,A,R,_,b){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===Di)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);let U=e.update(S),O=S.material;if(Array.isArray(O)){let G=U.groups;for(let k=0,Y=G.length;k<Y;k++){let V=G[k],ne=O[V.materialIndex];if(ne&&ne.visible){let le=y(S,ne,_,b);S.onBeforeShadow(i,S,A,R,U,le,V),i.renderBufferDirect(R,null,U,le,S,V),S.onAfterShadow(i,S,A,R,U,le,V)}}}else if(O.visible){let G=y(S,O,_,b);S.onBeforeShadow(i,S,A,R,U,G,null),i.renderBufferDirect(R,null,U,G,S,null),S.onAfterShadow(i,S,A,R,U,G,null)}}let D=S.children;for(let U=0,O=D.length;U<O;U++)M(D[U],A,R,_,b)}function w(S){S.target.removeEventListener("dispose",w);for(let R in l){let _=l[R],b=S.target.uuid;b in _&&(_[b].dispose(),delete _[b])}}}var zy={[nl]:il,[sl]:al,[rl]:cl,[nr]:ol,[il]:nl,[al]:sl,[cl]:rl,[ol]:nr};function Vy(i,e){function t(){let N=!1,se=new je,ce=null,_e=new je(0,0,0,0);return{setMask:function(ee){ce!==ee&&!N&&(i.colorMask(ee,ee,ee,ee),ce=ee)},setLocked:function(ee){N=ee},setClear:function(ee,j,Ae,We,bt){bt===!0&&(ee*=We,j*=We,Ae*=We),se.set(ee,j,Ae,We),_e.equals(se)===!1&&(i.clearColor(ee,j,Ae,We),_e.copy(se))},reset:function(){N=!1,ce=null,_e.set(-1,0,0,0)}}}function n(){let N=!1,se=!1,ce=null,_e=null,ee=null;return{setReversed:function(j){if(se!==j){let Ae=e.get("EXT_clip_control");j?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),se=j;let We=ee;ee=null,this.setClear(We)}},getReversed:function(){return se},setTest:function(j){j?K(i.DEPTH_TEST):re(i.DEPTH_TEST)},setMask:function(j){ce!==j&&!N&&(i.depthMask(j),ce=j)},setFunc:function(j){if(se&&(j=zy[j]),_e!==j){switch(j){case nl:i.depthFunc(i.NEVER);break;case il:i.depthFunc(i.ALWAYS);break;case sl:i.depthFunc(i.LESS);break;case nr:i.depthFunc(i.LEQUAL);break;case rl:i.depthFunc(i.EQUAL);break;case ol:i.depthFunc(i.GEQUAL);break;case al:i.depthFunc(i.GREATER);break;case cl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=j}},setLocked:function(j){N=j},setClear:function(j){ee!==j&&(se&&(j=1-j),i.clearDepth(j),ee=j)},reset:function(){N=!1,ce=null,_e=null,ee=null,se=!1}}}function s(){let N=!1,se=null,ce=null,_e=null,ee=null,j=null,Ae=null,We=null,bt=null;return{setTest:function(ht){N||(ht?K(i.STENCIL_TEST):re(i.STENCIL_TEST))},setMask:function(ht){se!==ht&&!N&&(i.stencilMask(ht),se=ht)},setFunc:function(ht,Gi,Si){(ce!==ht||_e!==Gi||ee!==Si)&&(i.stencilFunc(ht,Gi,Si),ce=ht,_e=Gi,ee=Si)},setOp:function(ht,Gi,Si){(j!==ht||Ae!==Gi||We!==Si)&&(i.stencilOp(ht,Gi,Si),j=ht,Ae=Gi,We=Si)},setLocked:function(ht){N=ht},setClear:function(ht){bt!==ht&&(i.clearStencil(ht),bt=ht)},reset:function(){N=!1,se=null,ce=null,_e=null,ee=null,j=null,Ae=null,We=null,bt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,x=null,y=null,M=null,w=null,S=null,A=new fe(0,0,0),R=0,_=!1,b=null,C=null,D=null,U=null,O=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Y=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(V)[1]),k=Y>=1):V.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),k=Y>=2);let ne=null,le={},ye=i.getParameter(i.SCISSOR_BOX),He=i.getParameter(i.VIEWPORT),ot=new je().fromArray(ye),dt=new je().fromArray(He);function nt(N,se,ce,_e){let ee=new Uint8Array(4),j=i.createTexture();i.bindTexture(N,j),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ae=0;Ae<ce;Ae++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,ee):i.texImage2D(se+Ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ee);return j}let Z={};Z[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc(nr),Me(!1),ae(Pu),K(i.CULL_FACE),Ne(us);function K(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function re(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function Ue(N,se){return h[N]!==se?(i.bindFramebuffer(N,se),h[N]=se,N===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=se),N===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=se),!0):!1}function Ee(N,se){let ce=f,_e=!1;if(N){ce=d.get(se),ce===void 0&&(ce=[],d.set(se,ce));let ee=N.textures;if(ce.length!==ee.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let j=0,Ae=ee.length;j<Ae;j++)ce[j]=i.COLOR_ATTACHMENT0+j;ce.length=ee.length,_e=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,_e=!0);_e&&i.drawBuffers(ce)}function J(N){return g!==N?(i.useProgram(N),g=N,!0):!1}let Le={[Cs]:i.FUNC_ADD,[Ep]:i.FUNC_SUBTRACT,[Rp]:i.FUNC_REVERSE_SUBTRACT};Le[Cp]=i.MIN,Le[Pp]=i.MAX;let I={[Ip]:i.ZERO,[Lp]:i.ONE,[Dp]:i.SRC_COLOR,[Fc]:i.SRC_ALPHA,[kp]:i.SRC_ALPHA_SATURATE,[Op]:i.DST_COLOR,[Up]:i.DST_ALPHA,[Np]:i.ONE_MINUS_SRC_COLOR,[Oc]:i.ONE_MINUS_SRC_ALPHA,[Bp]:i.ONE_MINUS_DST_COLOR,[Fp]:i.ONE_MINUS_DST_ALPHA,[zp]:i.CONSTANT_COLOR,[Vp]:i.ONE_MINUS_CONSTANT_COLOR,[Hp]:i.CONSTANT_ALPHA,[Gp]:i.ONE_MINUS_CONSTANT_ALPHA};function Ne(N,se,ce,_e,ee,j,Ae,We,bt,ht){if(N===us){v===!0&&(re(i.BLEND),v=!1);return}if(v===!1&&(K(i.BLEND),v=!0),N!==Ap){if(N!==m||ht!==_){if((p!==Cs||M!==Cs)&&(i.blendEquation(i.FUNC_ADD),p=Cs,M=Cs),ht)switch(N){case tr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qn:i.blendFunc(i.ONE,i.ONE);break;case Iu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Iu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}x=null,y=null,w=null,S=null,A.set(0,0,0),R=0,m=N,_=ht}return}ee=ee||se,j=j||ce,Ae=Ae||_e,(se!==p||ee!==M)&&(i.blendEquationSeparate(Le[se],Le[ee]),p=se,M=ee),(ce!==x||_e!==y||j!==w||Ae!==S)&&(i.blendFuncSeparate(I[ce],I[_e],I[j],I[Ae]),x=ce,y=_e,w=j,S=Ae),(We.equals(A)===!1||bt!==R)&&(i.blendColor(We.r,We.g,We.b,bt),A.copy(We),R=bt),m=N,_=!1}function xe(N,se){N.side===Et?re(i.CULL_FACE):K(i.CULL_FACE);let ce=N.side===Bt;se&&(ce=!ce),Me(ce),N.blending===tr&&N.transparent===!1?Ne(us):Ne(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let _e=N.stencilWrite;a.setTest(_e),_e&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),me(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):re(i.SAMPLE_ALPHA_TO_COVERAGE)}function Me(N){b!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),b=N)}function ae(N){N!==Sp?(K(i.CULL_FACE),N!==C&&(N===Pu?i.cullFace(i.BACK):N===Tp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):re(i.CULL_FACE),C=N}function rt(N){N!==D&&(k&&i.lineWidth(N),D=N)}function me(N,se,ce){N?(K(i.POLYGON_OFFSET_FILL),(U!==se||O!==ce)&&(i.polygonOffset(se,ce),U=se,O=ce)):re(i.POLYGON_OFFSET_FILL)}function Ve(N){N?K(i.SCISSOR_TEST):re(i.SCISSOR_TEST)}function Rt(N){N===void 0&&(N=i.TEXTURE0+G-1),ne!==N&&(i.activeTexture(N),ne=N)}function Qe(N,se,ce){ce===void 0&&(ne===null?ce=i.TEXTURE0+G-1:ce=ne);let _e=le[ce];_e===void 0&&(_e={type:void 0,texture:void 0},le[ce]=_e),(_e.type!==N||_e.texture!==se)&&(ne!==ce&&(i.activeTexture(ce),ne=ce),i.bindTexture(N,se||Z[N]),_e.type=N,_e.texture=se)}function P(){let N=le[ne];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function q(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Te(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function oe(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function we(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function be(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ie(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pe(N){ot.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),ot.copy(N))}function Oe(N){dt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),dt.copy(N))}function Re(N,se){let ce=l.get(se);ce===void 0&&(ce=new WeakMap,l.set(se,ce));let _e=ce.get(N);_e===void 0&&(_e=i.getUniformBlockIndex(se,N.name),ce.set(N,_e))}function ue(N,se){let _e=l.get(se).get(N);c.get(se)!==_e&&(i.uniformBlockBinding(se,_e,N.__bindingPointIndex),c.set(se,_e))}function Ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ne=null,le={},h={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,x=null,y=null,M=null,w=null,S=null,A=new fe(0,0,0),R=0,_=!1,b=null,C=null,D=null,U=null,O=null,ot.set(0,0,i.canvas.width,i.canvas.height),dt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:re,bindFramebuffer:Ue,drawBuffers:Ee,useProgram:J,setBlending:Ne,setMaterial:xe,setFlipSided:Me,setCullFace:ae,setLineWidth:rt,setPolygonOffset:me,setScissorTest:Ve,activeTexture:Rt,bindTexture:Qe,unbindTexture:P,compressedTexImage2D:T,compressedTexImage3D:z,texImage2D:be,texImage3D:ie,updateUBOMapping:Re,uniformBlockBinding:ue,texStorage2D:oe,texStorage3D:we,texSubImage2D:q,texSubImage3D:$,compressedTexSubImage2D:X,compressedTexSubImage3D:Te,scissor:pe,viewport:Oe,reset:Ye}}function Hy(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ie,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return f?new OffscreenCanvas(P,T):ao("canvas")}function v(P,T,z){let q=1,$=Qe(P);if(($.width>z||$.height>z)&&(q=z/Math.max($.width,$.height)),q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let X=Math.floor(q*$.width),Te=Math.floor(q*$.height);h===void 0&&(h=g(X,Te));let oe=T?g(X,Te):h;return oe.width=X,oe.height=Te,oe.getContext("2d").drawImage(P,0,0,X,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+X+"x"+Te+")."),oe}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(P,T,z,q,$=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let X=T;if(T===i.RED&&(z===i.FLOAT&&(X=i.R32F),z===i.HALF_FLOAT&&(X=i.R16F),z===i.UNSIGNED_BYTE&&(X=i.R8)),T===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(X=i.R8UI),z===i.UNSIGNED_SHORT&&(X=i.R16UI),z===i.UNSIGNED_INT&&(X=i.R32UI),z===i.BYTE&&(X=i.R8I),z===i.SHORT&&(X=i.R16I),z===i.INT&&(X=i.R32I)),T===i.RG&&(z===i.FLOAT&&(X=i.RG32F),z===i.HALF_FLOAT&&(X=i.RG16F),z===i.UNSIGNED_BYTE&&(X=i.RG8)),T===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(X=i.RG8UI),z===i.UNSIGNED_SHORT&&(X=i.RG16UI),z===i.UNSIGNED_INT&&(X=i.RG32UI),z===i.BYTE&&(X=i.RG8I),z===i.SHORT&&(X=i.RG16I),z===i.INT&&(X=i.RG32I)),T===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(X=i.RGB8UI),z===i.UNSIGNED_SHORT&&(X=i.RGB16UI),z===i.UNSIGNED_INT&&(X=i.RGB32UI),z===i.BYTE&&(X=i.RGB8I),z===i.SHORT&&(X=i.RGB16I),z===i.INT&&(X=i.RGB32I)),T===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),z===i.UNSIGNED_INT&&(X=i.RGBA32UI),z===i.BYTE&&(X=i.RGBA8I),z===i.SHORT&&(X=i.RGBA16I),z===i.INT&&(X=i.RGBA32I)),T===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),T===i.RGBA){let Te=$?aa:tt.getTransfer(q);z===i.FLOAT&&(X=i.RGBA32F),z===i.HALF_FLOAT&&(X=i.RGBA16F),z===i.UNSIGNED_BYTE&&(X=Te===pt?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function M(P,T){let z;return P?T===null||T===Ni||T===_o?z=i.DEPTH24_STENCIL8:T===ei?z=i.DEPTH32F_STENCIL8:T===xo&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ni||T===_o?z=i.DEPTH_COMPONENT24:T===ei?z=i.DEPTH_COMPONENT32F:T===xo&&(z=i.DEPTH_COMPONENT16),z}function w(P,T){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==$t&&P.minFilter!==It?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function S(P){let T=P.target;T.removeEventListener("dispose",S),R(T),T.isVideoTexture&&u.delete(T)}function A(P){let T=P.target;T.removeEventListener("dispose",A),b(T)}function R(P){let T=n.get(P);if(T.__webglInit===void 0)return;let z=P.source,q=d.get(z);if(q){let $=q[T.__cacheKey];$.usedTimes--,$.usedTimes===0&&_(P),Object.keys(q).length===0&&d.delete(z)}n.remove(P)}function _(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let z=P.source,q=d.get(z);delete q[T.__cacheKey],o.memory.textures--}function b(P){let T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(T.__webglFramebuffer[q]))for(let $=0;$<T.__webglFramebuffer[q].length;$++)i.deleteFramebuffer(T.__webglFramebuffer[q][$]);else i.deleteFramebuffer(T.__webglFramebuffer[q]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[q])}else{if(Array.isArray(T.__webglFramebuffer))for(let q=0;q<T.__webglFramebuffer.length;q++)i.deleteFramebuffer(T.__webglFramebuffer[q]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let q=0;q<T.__webglColorRenderbuffer.length;q++)T.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[q]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let z=P.textures;for(let q=0,$=z.length;q<$;q++){let X=n.get(z[q]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),o.memory.textures--),n.remove(z[q])}n.remove(P)}let C=0;function D(){C=0}function U(){let P=C;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),C+=1,P}function O(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function G(P,T){let z=n.get(P);if(P.isVideoTexture&&Ve(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&z.__version!==P.version){let q=P.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(z,P,T);return}}else P.isExternalTexture&&(z.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+T)}function k(P,T){let z=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){Z(z,P,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+T)}function Y(P,T){let z=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){Z(z,P,T);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+T)}function V(P,T){let z=n.get(P);if(P.version>0&&z.__version!==P.version){K(z,P,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+T)}let ne={[bn]:i.REPEAT,[wi]:i.CLAMP_TO_EDGE,[ro]:i.MIRRORED_REPEAT},le={[$t]:i.NEAREST,[ul]:i.NEAREST_MIPMAP_NEAREST,[gr]:i.NEAREST_MIPMAP_LINEAR,[It]:i.LINEAR,[vo]:i.LINEAR_MIPMAP_NEAREST,[On]:i.LINEAR_MIPMAP_LINEAR},ye={[sm]:i.NEVER,[hm]:i.ALWAYS,[rm]:i.LESS,[Hu]:i.LEQUAL,[om]:i.EQUAL,[lm]:i.GEQUAL,[am]:i.GREATER,[cm]:i.NOTEQUAL};function He(P,T){if(T.type===ei&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===It||T.magFilter===vo||T.magFilter===gr||T.magFilter===On||T.minFilter===It||T.minFilter===vo||T.minFilter===gr||T.minFilter===On)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,ne[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ne[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ne[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,le[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,le[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ye[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===$t||T.minFilter!==gr&&T.minFilter!==On||T.type===ei&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ot(P,T){let z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",S));let q=T.source,$=d.get(q);$===void 0&&($={},d.set(q,$));let X=O(T);if(X!==P.__cacheKey){$[X]===void 0&&($[X]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),$[X].usedTimes++;let Te=$[P.__cacheKey];Te!==void 0&&($[P.__cacheKey].usedTimes--,Te.usedTimes===0&&_(T)),P.__cacheKey=X,P.__webglTexture=$[X].texture}return z}function dt(P,T,z){return Math.floor(Math.floor(P/z)/T)}function nt(P,T,z,q){let X=P.updateRanges;if(X.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,z,q,T.data);else{X.sort((ie,pe)=>ie.start-pe.start);let Te=0;for(let ie=1;ie<X.length;ie++){let pe=X[Te],Oe=X[ie],Re=pe.start+pe.count,ue=dt(Oe.start,T.width,4),Ye=dt(pe.start,T.width,4);Oe.start<=Re+1&&ue===Ye&&dt(Oe.start+Oe.count-1,T.width,4)===ue?pe.count=Math.max(pe.count,Oe.start+Oe.count-pe.start):(++Te,X[Te]=Oe)}X.length=Te+1;let oe=i.getParameter(i.UNPACK_ROW_LENGTH),we=i.getParameter(i.UNPACK_SKIP_PIXELS),be=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let ie=0,pe=X.length;ie<pe;ie++){let Oe=X[ie],Re=Math.floor(Oe.start/4),ue=Math.ceil(Oe.count/4),Ye=Re%T.width,N=Math.floor(Re/T.width),se=ue,ce=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ye),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),t.texSubImage2D(i.TEXTURE_2D,0,Ye,N,se,ce,z,q,T.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,oe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,we),i.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function Z(P,T,z){let q=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(q=i.TEXTURE_3D);let $=ot(P,T),X=T.source;t.bindTexture(q,P.__webglTexture,i.TEXTURE0+z);let Te=n.get(X);if(X.version!==Te.__version||$===!0){t.activeTexture(i.TEXTURE0+z);let oe=tt.getPrimaries(tt.workingColorSpace),we=T.colorSpace===fs?null:tt.getPrimaries(T.colorSpace),be=T.colorSpace===fs||oe===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let ie=v(T.image,!1,s.maxTextureSize);ie=Rt(T,ie);let pe=r.convert(T.format,T.colorSpace),Oe=r.convert(T.type),Re=y(T.internalFormat,pe,Oe,T.colorSpace,T.isVideoTexture);He(q,T);let ue,Ye=T.mipmaps,N=T.isVideoTexture!==!0,se=Te.__version===void 0||$===!0,ce=X.dataReady,_e=w(T,ie);if(T.isDepthTexture)Re=M(T.format===yo,T.type),se&&(N?t.texStorage2D(i.TEXTURE_2D,1,Re,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,Re,ie.width,ie.height,0,pe,Oe,null));else if(T.isDataTexture)if(Ye.length>0){N&&se&&t.texStorage2D(i.TEXTURE_2D,_e,Re,Ye[0].width,Ye[0].height);for(let ee=0,j=Ye.length;ee<j;ee++)ue=Ye[ee],N?ce&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,ue.width,ue.height,pe,Oe,ue.data):t.texImage2D(i.TEXTURE_2D,ee,Re,ue.width,ue.height,0,pe,Oe,ue.data);T.generateMipmaps=!1}else N?(se&&t.texStorage2D(i.TEXTURE_2D,_e,Re,ie.width,ie.height),ce&&nt(T,ie,pe,Oe)):t.texImage2D(i.TEXTURE_2D,0,Re,ie.width,ie.height,0,pe,Oe,ie.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){N&&se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,Re,Ye[0].width,Ye[0].height,ie.depth);for(let ee=0,j=Ye.length;ee<j;ee++)if(ue=Ye[ee],T.format!==Wt)if(pe!==null)if(N){if(ce)if(T.layerUpdates.size>0){let Ae=$u(ue.width,ue.height,T.format,T.type);for(let We of T.layerUpdates){let bt=ue.data.subarray(We*Ae/ue.data.BYTES_PER_ELEMENT,(We+1)*Ae/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,We,ue.width,ue.height,1,pe,bt)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,ue.width,ue.height,ie.depth,pe,ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ee,Re,ue.width,ue.height,ie.depth,0,ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,ue.width,ue.height,ie.depth,pe,Oe,ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ee,Re,ue.width,ue.height,ie.depth,0,pe,Oe,ue.data)}else{N&&se&&t.texStorage2D(i.TEXTURE_2D,_e,Re,Ye[0].width,Ye[0].height);for(let ee=0,j=Ye.length;ee<j;ee++)ue=Ye[ee],T.format!==Wt?pe!==null?N?ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,ee,0,0,ue.width,ue.height,pe,ue.data):t.compressedTexImage2D(i.TEXTURE_2D,ee,Re,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?ce&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,ue.width,ue.height,pe,Oe,ue.data):t.texImage2D(i.TEXTURE_2D,ee,Re,ue.width,ue.height,0,pe,Oe,ue.data)}else if(T.isDataArrayTexture)if(N){if(se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,Re,ie.width,ie.height,ie.depth),ce)if(T.layerUpdates.size>0){let ee=$u(ie.width,ie.height,T.format,T.type);for(let j of T.layerUpdates){let Ae=ie.data.subarray(j*ee/ie.data.BYTES_PER_ELEMENT,(j+1)*ee/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,ie.width,ie.height,1,pe,Oe,Ae)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,pe,Oe,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Re,ie.width,ie.height,ie.depth,0,pe,Oe,ie.data);else if(T.isData3DTexture)N?(se&&t.texStorage3D(i.TEXTURE_3D,_e,Re,ie.width,ie.height,ie.depth),ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,pe,Oe,ie.data)):t.texImage3D(i.TEXTURE_3D,0,Re,ie.width,ie.height,ie.depth,0,pe,Oe,ie.data);else if(T.isFramebufferTexture){if(se)if(N)t.texStorage2D(i.TEXTURE_2D,_e,Re,ie.width,ie.height);else{let ee=ie.width,j=ie.height;for(let Ae=0;Ae<_e;Ae++)t.texImage2D(i.TEXTURE_2D,Ae,Re,ee,j,0,pe,Oe,null),ee>>=1,j>>=1}}else if(Ye.length>0){if(N&&se){let ee=Qe(Ye[0]);t.texStorage2D(i.TEXTURE_2D,_e,Re,ee.width,ee.height)}for(let ee=0,j=Ye.length;ee<j;ee++)ue=Ye[ee],N?ce&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,pe,Oe,ue):t.texImage2D(i.TEXTURE_2D,ee,Re,pe,Oe,ue);T.generateMipmaps=!1}else if(N){if(se){let ee=Qe(ie);t.texStorage2D(i.TEXTURE_2D,_e,Re,ee.width,ee.height)}ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,Oe,ie)}else t.texImage2D(i.TEXTURE_2D,0,Re,pe,Oe,ie);m(T)&&p(q),Te.__version=X.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function K(P,T,z){if(T.image.length!==6)return;let q=ot(P,T),$=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+z);let X=n.get($);if($.version!==X.__version||q===!0){t.activeTexture(i.TEXTURE0+z);let Te=tt.getPrimaries(tt.workingColorSpace),oe=T.colorSpace===fs?null:tt.getPrimaries(T.colorSpace),we=T.colorSpace===fs||Te===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let be=T.isCompressedTexture||T.image[0].isCompressedTexture,ie=T.image[0]&&T.image[0].isDataTexture,pe=[];for(let j=0;j<6;j++)!be&&!ie?pe[j]=v(T.image[j],!0,s.maxCubemapSize):pe[j]=ie?T.image[j].image:T.image[j],pe[j]=Rt(T,pe[j]);let Oe=pe[0],Re=r.convert(T.format,T.colorSpace),ue=r.convert(T.type),Ye=y(T.internalFormat,Re,ue,T.colorSpace),N=T.isVideoTexture!==!0,se=X.__version===void 0||q===!0,ce=$.dataReady,_e=w(T,Oe);He(i.TEXTURE_CUBE_MAP,T);let ee;if(be){N&&se&&t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Ye,Oe.width,Oe.height);for(let j=0;j<6;j++){ee=pe[j].mipmaps;for(let Ae=0;Ae<ee.length;Ae++){let We=ee[Ae];T.format!==Wt?Re!==null?N?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ae,0,0,We.width,We.height,Re,We.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ae,Ye,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ae,0,0,We.width,We.height,Re,ue,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ae,Ye,We.width,We.height,0,Re,ue,We.data)}}}else{if(ee=T.mipmaps,N&&se){ee.length>0&&_e++;let j=Qe(pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Ye,j.width,j.height)}for(let j=0;j<6;j++)if(ie){N?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,pe[j].width,pe[j].height,Re,ue,pe[j].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ye,pe[j].width,pe[j].height,0,Re,ue,pe[j].data);for(let Ae=0;Ae<ee.length;Ae++){let bt=ee[Ae].image[j].image;N?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ae+1,0,0,bt.width,bt.height,Re,ue,bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ae+1,Ye,bt.width,bt.height,0,Re,ue,bt.data)}}else{N?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Re,ue,pe[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ye,Re,ue,pe[j]);for(let Ae=0;Ae<ee.length;Ae++){let We=ee[Ae];N?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ae+1,0,0,Re,ue,We.image[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ae+1,Ye,Re,ue,We.image[j])}}}m(T)&&p(i.TEXTURE_CUBE_MAP),X.__version=$.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function re(P,T,z,q,$,X){let Te=r.convert(z.format,z.colorSpace),oe=r.convert(z.type),we=y(z.internalFormat,Te,oe,z.colorSpace),be=n.get(T),ie=n.get(z);if(ie.__renderTarget=T,!be.__hasExternalTextures){let pe=Math.max(1,T.width>>X),Oe=Math.max(1,T.height>>X);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,X,we,pe,Oe,T.depth,0,Te,oe,null):t.texImage2D($,X,we,pe,Oe,0,Te,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),me(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,$,ie.__webglTexture,0,rt(T)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,$,ie.__webglTexture,X),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(P,T,z){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let q=T.depthTexture,$=q&&q.isDepthTexture?q.type:null,X=M(T.stencilBuffer,$),Te=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=rt(T);me(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,X,T.width,T.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,X,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,X,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,P)}else{let q=T.textures;for(let $=0;$<q.length;$++){let X=q[$],Te=r.convert(X.format,X.colorSpace),oe=r.convert(X.type),we=y(X.internalFormat,Te,oe,X.colorSpace),be=rt(T);z&&me(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,be,we,T.width,T.height):me(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be,we,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,we,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ee(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(T.depthTexture);q.__renderTarget=T,(!q.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),G(T.depthTexture,0);let $=q.__webglTexture,X=rt(T);if(T.depthTexture.format===oo)me(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0);else if(T.depthTexture.format===yo)me(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function J(P){let T=n.get(P),z=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let q=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),q){let $=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,q.removeEventListener("dispose",$)};q.addEventListener("dispose",$),T.__depthDisposeCallback=$}T.__boundDepthTexture=q}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let q=P.texture.mipmaps;q&&q.length>0?Ee(T.__webglFramebuffer[0],P):Ee(T.__webglFramebuffer,P)}else if(z){T.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[q]),T.__webglDepthbuffer[q]===void 0)T.__webglDepthbuffer[q]=i.createRenderbuffer(),Ue(T.__webglDepthbuffer[q],P,!1);else{let $=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=T.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,X)}}else{let q=P.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Ue(T.__webglDepthbuffer,P,!1);else{let $=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,X)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(P,T,z){let q=n.get(P);T!==void 0&&re(q.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&J(P)}function I(P){let T=P.texture,z=n.get(P),q=n.get(T);P.addEventListener("dispose",A);let $=P.textures,X=P.isWebGLCubeRenderTarget===!0,Te=$.length>1;if(Te||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=T.version,o.memory.textures++),X){z.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer[oe]=[];for(let we=0;we<T.mipmaps.length;we++)z.__webglFramebuffer[oe][we]=i.createFramebuffer()}else z.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer=[];for(let oe=0;oe<T.mipmaps.length;oe++)z.__webglFramebuffer[oe]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Te)for(let oe=0,we=$.length;oe<we;oe++){let be=n.get($[oe]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&me(P)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let oe=0;oe<$.length;oe++){let we=$[oe];z.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[oe]);let be=r.convert(we.format,we.colorSpace),ie=r.convert(we.type),pe=y(we.internalFormat,be,ie,we.colorSpace,P.isXRRenderTarget===!0),Oe=rt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,pe,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,z.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Ue(z.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),He(i.TEXTURE_CUBE_MAP,T);for(let oe=0;oe<6;oe++)if(T.mipmaps&&T.mipmaps.length>0)for(let we=0;we<T.mipmaps.length;we++)re(z.__webglFramebuffer[oe][we],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,we);else re(z.__webglFramebuffer[oe],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);m(T)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let oe=0,we=$.length;oe<we;oe++){let be=$[oe],ie=n.get(be),pe=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(pe=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,ie.__webglTexture),He(pe,be),re(z.__webglFramebuffer,P,be,i.COLOR_ATTACHMENT0+oe,pe,0),m(be)&&p(pe)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(oe=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,q.__webglTexture),He(oe,T),T.mipmaps&&T.mipmaps.length>0)for(let we=0;we<T.mipmaps.length;we++)re(z.__webglFramebuffer[we],P,T,i.COLOR_ATTACHMENT0,oe,we);else re(z.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,oe,0);m(T)&&p(oe),t.unbindTexture()}P.depthBuffer&&J(P)}function Ne(P){let T=P.textures;for(let z=0,q=T.length;z<q;z++){let $=T[z];if(m($)){let X=x(P),Te=n.get($).__webglTexture;t.bindTexture(X,Te),p(X),t.unbindTexture()}}}let xe=[],Me=[];function ae(P){if(P.samples>0){if(me(P)===!1){let T=P.textures,z=P.width,q=P.height,$=i.COLOR_BUFFER_BIT,X=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(P),oe=T.length>1;if(oe)for(let be=0;be<T.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);let we=P.texture.mipmaps;we&&we.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let be=0;be<T.length;be++){if(P.resolveDepthBuffer&&(P.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[be]);let ie=n.get(T[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ie,0)}i.blitFramebuffer(0,0,z,q,0,0,z,q,$,i.NEAREST),c===!0&&(xe.length=0,Me.length=0,xe.push(i.COLOR_ATTACHMENT0+be),P.depthBuffer&&P.resolveDepthBuffer===!1&&(xe.push(X),Me.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Me)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let be=0;be<T.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,Te.__webglColorRenderbuffer[be]);let ie=n.get(T[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function rt(P){return Math.min(s.maxSamples,P.samples)}function me(P){let T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ve(P){let T=o.render.frame;u.get(P)!==T&&(u.set(P,T),P.update())}function Rt(P,T){let z=P.colorSpace,q=P.format,$=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||z!==Qt&&z!==fs&&(tt.getTransfer(z)===pt?(q!==Wt||$!==mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),T}function Qe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=D,this.setTexture2D=G,this.setTexture2DArray=k,this.setTexture3D=Y,this.setTextureCube=V,this.rebindTextures=Le,this.setupRenderTarget=I,this.updateRenderTargetMipmap=Ne,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=J,this.setupFrameBufferTexture=re,this.useMultisampledRTT=me}function Gy(i,e){function t(n,s=fs){let r,o=tt.getTransfer(s);if(n===mi)return i.UNSIGNED_BYTE;if(n===fl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ou)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nu)return i.BYTE;if(n===Uu)return i.SHORT;if(n===xo)return i.UNSIGNED_SHORT;if(n===dl)return i.INT;if(n===Ni)return i.UNSIGNED_INT;if(n===ei)return i.FLOAT;if(n===gn)return i.HALF_FLOAT;if(n===Bu)return i.ALPHA;if(n===ku)return i.RGB;if(n===Wt)return i.RGBA;if(n===oo)return i.DEPTH_COMPONENT;if(n===yo)return i.DEPTH_STENCIL;if(n===vr)return i.RED;if(n===ml)return i.RED_INTEGER;if(n===zu)return i.RG;if(n===gl)return i.RG_INTEGER;if(n===vl)return i.RGBA_INTEGER;if(n===Da||n===Na||n===Ua||n===Fa)if(o===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xl||n===_l||n===yl||n===Ml)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bl||n===Sl||n===Tl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bl||n===Sl)return o===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===wl||n===Al||n===El||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Al)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===El)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Il)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ll)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ul)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ol)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kl||n===zl||n===Vl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===kl)return o===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hl||n===Gl||n===Wl||n===Xl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_o?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Wy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ud=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ya(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ke({vertexShader:Wy,fragmentShader:Xy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ge(new Ot(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dd=class extends es{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,g=null,v=typeof XRWebGLBinding<"u",m=new ud,p={},x=t.getContextAttributes(),y=null,M=null,w=[],S=[],A=new Ie,R=null,_=new ct;_.viewport=new je;let b=new ct;b.viewport=new je;let C=[_,b],D=new tl,U=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let K=w[Z];return K===void 0&&(K=new ho,w[Z]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Z){let K=w[Z];return K===void 0&&(K=new ho,w[Z]=K),K.getGripSpace()},this.getHand=function(Z){let K=w[Z];return K===void 0&&(K=new ho,w[Z]=K),K.getHandSpace()};function G(Z){let K=S.indexOf(Z.inputSource);if(K===-1)return;let re=w[K];re!==void 0&&(re.update(Z.inputSource,Z.frame,l||o),re.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",Y);for(let Z=0;Z<w.length;Z++){let K=S[Z];K!==null&&(S[Z]=null,w[Z].disconnect(K))}U=null,O=null,m.reset();for(let Z in p)delete p[Z];e.setRenderTarget(y),f=null,d=null,h=null,s=null,M=null,nt.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",k),s.addEventListener("inputsourceschange",Y),x.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,Ue=null,Ee=null;x.depth&&(Ee=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=x.stencil?yo:oo,Ue=x.stencil?_o:Ni);let J={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(J),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new en(d.textureWidth,d.textureHeight,{format:Wt,type:mi,depthTexture:new lr(d.textureWidth,d.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let re={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new en(f.framebufferWidth,f.framebufferHeight,{format:Wt,type:mi,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(Z){for(let K=0;K<Z.removed.length;K++){let re=Z.removed[K],Ue=S.indexOf(re);Ue>=0&&(S[Ue]=null,w[Ue].disconnect(re))}for(let K=0;K<Z.added.length;K++){let re=Z.added[K],Ue=S.indexOf(re);if(Ue===-1){for(let J=0;J<w.length;J++)if(J>=S.length){S.push(re),Ue=J;break}else if(S[J]===null){S[J]=re,Ue=J;break}if(Ue===-1)break}let Ee=w[Ue];Ee&&Ee.connect(re)}}let V=new L,ne=new L;function le(Z,K,re){V.setFromMatrixPosition(K.matrixWorld),ne.setFromMatrixPosition(re.matrixWorld);let Ue=V.distanceTo(ne),Ee=K.projectionMatrix.elements,J=re.projectionMatrix.elements,Le=Ee[14]/(Ee[10]-1),I=Ee[14]/(Ee[10]+1),Ne=(Ee[9]+1)/Ee[5],xe=(Ee[9]-1)/Ee[5],Me=(Ee[8]-1)/Ee[0],ae=(J[8]+1)/J[0],rt=Le*Me,me=Le*ae,Ve=Ue/(-Me+ae),Rt=Ve*-Me;if(K.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Rt),Z.translateZ(Ve),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ee[10]===-1)Z.projectionMatrix.copy(K.projectionMatrix),Z.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let Qe=Le+Ve,P=I+Ve,T=rt-Rt,z=me+(Ue-Rt),q=Ne*I/P*Qe,$=xe*I/P*Qe;Z.projectionMatrix.makePerspective(T,z,q,$,Qe,P),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ye(Z,K){K===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(K.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let K=Z.near,re=Z.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(re=m.depthFar)),D.near=b.near=_.near=K,D.far=b.far=_.far=re,(U!==D.near||O!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),U=D.near,O=D.far),D.layers.mask=Z.layers.mask|6,_.layers.mask=D.layers.mask&3,b.layers.mask=D.layers.mask&5;let Ue=Z.parent,Ee=D.cameras;ye(D,Ue);for(let J=0;J<Ee.length;J++)ye(Ee[J],Ue);Ee.length===2?le(D,_,b):D.projectionMatrix.copy(_.projectionMatrix),He(Z,D,Ue)};function He(Z,K,re){re===null?Z.matrix.copy(K.matrixWorld):(Z.matrix.copy(re.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(K.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(K.projectionMatrix),Z.projectionMatrixInverse.copy(K.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=rr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(Z){return p[Z]};let ot=null;function dt(Z,K){if(u=K.getViewerPose(l||o),g=K,u!==null){let re=u.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Ue=!1;re.length!==D.cameras.length&&(D.cameras.length=0,Ue=!0);for(let I=0;I<re.length;I++){let Ne=re[I],xe=null;if(f!==null)xe=f.getViewport(Ne);else{let ae=h.getViewSubImage(d,Ne);xe=ae.viewport,I===0&&(e.setRenderTargetTextures(M,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(M))}let Me=C[I];Me===void 0&&(Me=new ct,Me.layers.enable(I),Me.viewport=new je,C[I]=Me),Me.matrix.fromArray(Ne.transform.matrix),Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.projectionMatrix.fromArray(Ne.projectionMatrix),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),Me.viewport.set(xe.x,xe.y,xe.width,xe.height),I===0&&(D.matrix.copy(Me.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ue===!0&&D.cameras.push(Me)}let Ee=s.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let I=h.getDepthInformation(re[0]);I&&I.isValid&&I.texture&&m.init(I,s.renderState)}if(Ee&&Ee.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let I=0;I<re.length;I++){let Ne=re[I].camera;if(Ne){let xe=p[Ne];xe||(xe=new ya,p[Ne]=xe);let Me=h.getCameraImage(Ne);xe.sourceTexture=Me}}}}for(let re=0;re<w.length;re++){let Ue=S[re],Ee=w[re];Ue!==null&&Ee!==void 0&&Ee.update(Ue,K,l||o)}ot&&ot(Z,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}let nt=new zm;nt.setAnimationLoop(dt),this.setAnimationLoop=function(Z){ot=Z},this.dispose=function(){}}},yr=new jn,qy=new Ce;function Yy(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Zu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,y,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,x,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Bt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Bt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=e.get(p),y=x.envMap,M=x.envMapRotation;y&&(m.envMap.value=y,yr.copy(M),yr.x*=-1,yr.y*=-1,yr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(yr.y*=-1,yr.z*=-1),m.envMapRotation.value.setFromMatrix4(qy.makeRotationFromEuler(yr)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Bt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Zy(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,y){let M=y.program;n.uniformBlockBinding(x,M)}function l(x,y){let M=s[x.id];M===void 0&&(g(x),M=u(x),s[x.id]=M,x.addEventListener("dispose",m));let w=y.program;n.updateUBOMapping(x,w);let S=e.render.frame;r[x.id]!==S&&(d(x),r[x.id]=S)}function u(x){let y=h();x.__bindingPointIndex=y;let M=i.createBuffer(),w=x.__size,S=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,w,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,M),M}function h(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let y=s[x.id],M=x.uniforms,w=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,A=M.length;S<A;S++){let R=Array.isArray(M[S])?M[S]:[M[S]];for(let _=0,b=R.length;_<b;_++){let C=R[_];if(f(C,S,_,w)===!0){let D=C.__offset,U=Array.isArray(C.value)?C.value:[C.value],O=0;for(let G=0;G<U.length;G++){let k=U[G],Y=v(k);typeof k=="number"||typeof k=="boolean"?(C.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,D+O,C.__data)):k.isMatrix3?(C.__data[0]=k.elements[0],C.__data[1]=k.elements[1],C.__data[2]=k.elements[2],C.__data[3]=0,C.__data[4]=k.elements[3],C.__data[5]=k.elements[4],C.__data[6]=k.elements[5],C.__data[7]=0,C.__data[8]=k.elements[6],C.__data[9]=k.elements[7],C.__data[10]=k.elements[8],C.__data[11]=0):(k.toArray(C.__data,O),O+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,y,M,w){let S=x.value,A=y+"_"+M;if(w[A]===void 0)return typeof S=="number"||typeof S=="boolean"?w[A]=S:w[A]=S.clone(),!0;{let R=w[A];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return w[A]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function g(x){let y=x.uniforms,M=0,w=16;for(let A=0,R=y.length;A<R;A++){let _=Array.isArray(y[A])?y[A]:[y[A]];for(let b=0,C=_.length;b<C;b++){let D=_[b],U=Array.isArray(D.value)?D.value:[D.value];for(let O=0,G=U.length;O<G;O++){let k=U[O],Y=v(k),V=M%w,ne=V%Y.boundary,le=V+ne;M+=ne,le!==0&&w-le<Y.storage&&(M+=w-le),D.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=M,M+=Y.storage}}}let S=M%w;return S>0&&(M+=w-S),x.__size=M,x.__cache={},this}function v(x){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function m(x){let y=x.target;y.removeEventListener("dispose",m);let M=o.indexOf(y.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Jl=class{constructor(e={}){let{canvas:t=um(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,x=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ds,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,w=!1;this._outputColorSpace=Gt;let S=0,A=0,R=null,_=-1,b=null,C=new je,D=new je,U=null,O=new fe(0),G=0,k=t.width,Y=t.height,V=1,ne=null,le=null,ye=new je(0,0,k,Y),He=new je(0,0,k,Y),ot=!1,dt=new po,nt=!1,Z=!1,K=new Ce,re=new L,Ue=new je,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},J=!1;function Le(){return R===null?V:1}let I=n;function Ne(E,F){return t.getContext(E,F)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",ee,!1),I===null){let F="webgl2";if(I=Ne(F,E),I===null)throw Ne(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let xe,Me,ae,rt,me,Ve,Rt,Qe,P,T,z,q,$,X,Te,oe,we,be,ie,pe,Oe,Re,ue,Ye;function N(){xe=new d_(I),xe.init(),Re=new Gy(I,xe),Me=new r_(I,xe,e,Re),ae=new Vy(I,xe),Me.reversedDepthBuffer&&d&&ae.buffers.depth.setReversed(!0),rt=new m_(I),me=new Ry,Ve=new Hy(I,xe,ae,me,Me,Re,rt),Rt=new a_(M),Qe=new u_(M),P=new Mv(I),ue=new i_(I,P),T=new f_(I,P,rt,ue),z=new v_(I,T,P,rt),ie=new g_(I,Me,Ve),oe=new o_(me),q=new Ey(M,Rt,Qe,xe,Me,ue,oe),$=new Yy(M,me),X=new Py,Te=new Fy(xe),be=new n_(M,Rt,Qe,ae,z,f,c),we=new ky(M,z,Me),Ye=new Zy(I,rt,Me,ae),pe=new s_(I,xe,rt),Oe=new p_(I,xe,rt),rt.programs=q.programs,M.capabilities=Me,M.extensions=xe,M.properties=me,M.renderLists=X,M.shadowMap=we,M.state=ae,M.info=rt}N();let se=new dd(M,I);this.xr=se,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let E=xe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=xe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(E){E!==void 0&&(V=E,this.setSize(k,Y,!1))},this.getSize=function(E){return E.set(k,Y)},this.setSize=function(E,F,H=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=E,Y=F,t.width=Math.floor(E*V),t.height=Math.floor(F*V),H===!0&&(t.style.width=E+"px",t.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(k*V,Y*V).floor()},this.setDrawingBufferSize=function(E,F,H){k=E,Y=F,V=H,t.width=Math.floor(E*H),t.height=Math.floor(F*H),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(ye)},this.setViewport=function(E,F,H,W){E.isVector4?ye.set(E.x,E.y,E.z,E.w):ye.set(E,F,H,W),ae.viewport(C.copy(ye).multiplyScalar(V).round())},this.getScissor=function(E){return E.copy(He)},this.setScissor=function(E,F,H,W){E.isVector4?He.set(E.x,E.y,E.z,E.w):He.set(E,F,H,W),ae.scissor(D.copy(He).multiplyScalar(V).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(E){ae.setScissorTest(ot=E)},this.setOpaqueSort=function(E){ne=E},this.setTransparentSort=function(E){le=E},this.getClearColor=function(E){return E.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,H=!0){let W=0;if(E){let B=!1;if(R!==null){let te=R.texture.format;B=te===vl||te===gl||te===ml}if(B){let te=R.texture.type,de=te===mi||te===Ni||te===xo||te===_o||te===fl||te===pl,Se=be.getClearColor(),ve=be.getClearAlpha(),Fe=Se.r,Be=Se.g,Pe=Se.b;de?(g[0]=Fe,g[1]=Be,g[2]=Pe,g[3]=ve,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=Fe,v[1]=Be,v[2]=Pe,v[3]=ve,I.clearBufferiv(I.COLOR,0,v))}else W|=I.COLOR_BUFFER_BIT}F&&(W|=I.DEPTH_BUFFER_BIT),H&&(W|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),be.dispose(),X.dispose(),Te.dispose(),me.dispose(),Rt.dispose(),Qe.dispose(),z.dispose(),ue.dispose(),Ye.dispose(),q.dispose(),se.dispose(),se.removeEventListener("sessionstart",Si),se.removeEventListener("sessionend",Tf),Xs.stop()};function ce(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let E=rt.autoReset,F=we.enabled,H=we.autoUpdate,W=we.needsUpdate,B=we.type;N(),rt.autoReset=E,we.enabled=F,we.autoUpdate=H,we.needsUpdate=W,we.type=B}function ee(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function j(E){let F=E.target;F.removeEventListener("dispose",j),Ae(F)}function Ae(E){We(E),me.remove(E)}function We(E){let F=me.get(E).programs;F!==void 0&&(F.forEach(function(H){q.releaseProgram(H)}),E.isShaderMaterial&&q.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,H,W,B,te){F===null&&(F=Ee);let de=B.isMesh&&B.matrixWorld.determinant()<0,Se=l0(E,F,H,W,B);ae.setMaterial(W,de);let ve=H.index,Fe=1;if(W.wireframe===!0){if(ve=T.getWireframeAttribute(H),ve===void 0)return;Fe=2}let Be=H.drawRange,Pe=H.attributes.position,et=Be.start*Fe,gt=(Be.start+Be.count)*Fe;te!==null&&(et=Math.max(et,te.start*Fe),gt=Math.min(gt,(te.start+te.count)*Fe)),ve!==null?(et=Math.max(et,0),gt=Math.min(gt,ve.count)):Pe!=null&&(et=Math.max(et,0),gt=Math.min(gt,Pe.count));let Ut=gt-et;if(Ut<0||Ut===1/0)return;ue.setup(B,W,Se,H,ve);let St,xt=pe;if(ve!==null&&(St=P.get(ve),xt=Oe,xt.setIndex(St)),B.isMesh)W.wireframe===!0?(ae.setLineWidth(W.wireframeLinewidth*Le()),xt.setMode(I.LINES)):xt.setMode(I.TRIANGLES);else if(B.isLine){let De=W.linewidth;De===void 0&&(De=1),ae.setLineWidth(De*Le()),B.isLineSegments?xt.setMode(I.LINES):B.isLineLoop?xt.setMode(I.LINE_LOOP):xt.setMode(I.LINE_STRIP)}else B.isPoints?xt.setMode(I.POINTS):B.isSprite&&xt.setMode(I.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)co("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(xe.get("WEBGL_multi_draw"))xt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let De=B._multiDrawStarts,Ct=B._multiDrawCounts,at=B._multiDrawCount,Pn=ve?P.get(ve).bytesPerElement:1,Fr=me.get(W).currentProgram.getUniforms();for(let In=0;In<at;In++)Fr.setValue(I,"_gl_DrawID",In),xt.render(De[In]/Pn,Ct[In])}else if(B.isInstancedMesh)xt.renderInstances(et,Ut,B.count);else if(H.isInstancedBufferGeometry){let De=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Ct=Math.min(H.instanceCount,De);xt.renderInstances(et,Ut,Ct)}else xt.render(et,Ut)};function bt(E,F,H){E.transparent===!0&&E.side===Et&&E.forceSinglePass===!1?(E.side=Bt,E.needsUpdate=!0,ic(E,F,H),E.side=Nn,E.needsUpdate=!0,ic(E,F,H),E.side=Et):ic(E,F,H)}this.compile=function(E,F,H=null){H===null&&(H=E),p=Te.get(H),p.init(F),y.push(p),H.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),E!==H&&E.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let W=new Set;return E.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let te=B.material;if(te)if(Array.isArray(te))for(let de=0;de<te.length;de++){let Se=te[de];bt(Se,H,B),W.add(Se)}else bt(te,H,B),W.add(te)}),p=y.pop(),W},this.compileAsync=function(E,F,H=null){let W=this.compile(E,F,H);return new Promise(B=>{function te(){if(W.forEach(function(de){me.get(de).currentProgram.isReady()&&W.delete(de)}),W.size===0){B(E);return}setTimeout(te,10)}xe.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let ht=null;function Gi(E){ht&&ht(E)}function Si(){Xs.stop()}function Tf(){Xs.start()}let Xs=new zm;Xs.setAnimationLoop(Gi),typeof self<"u"&&Xs.setContext(self),this.setAnimationLoop=function(E){ht=E,se.setAnimationLoop(E),E===null?Xs.stop():Xs.start()},se.addEventListener("sessionstart",Si),se.addEventListener("sessionend",Tf),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(F),F=se.getCamera()),E.isScene===!0&&E.onBeforeRender(M,E,F,R),p=Te.get(E,y.length),p.init(F),y.push(p),K.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),dt.setFromProjectionMatrix(K,di,F.reversedDepth),Z=this.localClippingEnabled,nt=oe.init(this.clippingPlanes,Z),m=X.get(E,x.length),m.init(),x.push(m),se.enabled===!0&&se.isPresenting===!0){let te=M.xr.getDepthSensingMesh();te!==null&&Ih(te,F,-1/0,M.sortObjects)}Ih(E,F,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(ne,le),J=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,J&&be.addToRenderList(m,E),this.info.render.frame++,nt===!0&&oe.beginShadows();let H=p.state.shadowsArray;we.render(H,E,F),nt===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,B=m.transmissive;if(p.setupLights(),F.isArrayCamera){let te=F.cameras;if(B.length>0)for(let de=0,Se=te.length;de<Se;de++){let ve=te[de];Af(W,B,E,ve)}J&&be.render(E);for(let de=0,Se=te.length;de<Se;de++){let ve=te[de];wf(m,E,ve,ve.viewport)}}else B.length>0&&Af(W,B,E,F),J&&be.render(E),wf(m,E,F);R!==null&&A===0&&(Ve.updateMultisampleRenderTarget(R),Ve.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(M,E,F),ue.resetDefaultState(),_=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],nt===!0&&oe.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Ih(E,F,H,W){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)H=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||dt.intersectsSprite(E)){W&&Ue.setFromMatrixPosition(E.matrixWorld).applyMatrix4(K);let de=z.update(E),Se=E.material;Se.visible&&m.push(E,de,Se,H,Ue.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||dt.intersectsObject(E))){let de=z.update(E),Se=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ue.copy(E.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Ue.copy(de.boundingSphere.center)),Ue.applyMatrix4(E.matrixWorld).applyMatrix4(K)),Array.isArray(Se)){let ve=de.groups;for(let Fe=0,Be=ve.length;Fe<Be;Fe++){let Pe=ve[Fe],et=Se[Pe.materialIndex];et&&et.visible&&m.push(E,de,et,H,Ue.z,Pe)}}else Se.visible&&m.push(E,de,Se,H,Ue.z,null)}}let te=E.children;for(let de=0,Se=te.length;de<Se;de++)Ih(te[de],F,H,W)}function wf(E,F,H,W){let B=E.opaque,te=E.transmissive,de=E.transparent;p.setupLightsView(H),nt===!0&&oe.setGlobalState(M.clippingPlanes,H),W&&ae.viewport(C.copy(W)),B.length>0&&nc(B,F,H),te.length>0&&nc(te,F,H),de.length>0&&nc(de,F,H),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function Af(E,F,H,W){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new en(1,1,{generateMipmaps:!0,type:xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float")?gn:mi,minFilter:On,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));let te=p.state.transmissionRenderTarget[W.id],de=W.viewport||C;te.setSize(de.z*M.transmissionResolutionScale,de.w*M.transmissionResolutionScale);let Se=M.getRenderTarget(),ve=M.getActiveCubeFace(),Fe=M.getActiveMipmapLevel();M.setRenderTarget(te),M.getClearColor(O),G=M.getClearAlpha(),G<1&&M.setClearColor(16777215,.5),M.clear(),J&&be.render(H);let Be=M.toneMapping;M.toneMapping=ds;let Pe=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),nt===!0&&oe.setGlobalState(M.clippingPlanes,W),nc(E,H,W),Ve.updateMultisampleRenderTarget(te),Ve.updateRenderTargetMipmap(te),xe.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let gt=0,Ut=F.length;gt<Ut;gt++){let St=F[gt],xt=St.object,De=St.geometry,Ct=St.material,at=St.group;if(Ct.side===Et&&xt.layers.test(W.layers)){let Pn=Ct.side;Ct.side=Bt,Ct.needsUpdate=!0,Ef(xt,H,W,De,Ct,at),Ct.side=Pn,Ct.needsUpdate=!0,et=!0}}et===!0&&(Ve.updateMultisampleRenderTarget(te),Ve.updateRenderTargetMipmap(te))}M.setRenderTarget(Se,ve,Fe),M.setClearColor(O,G),Pe!==void 0&&(W.viewport=Pe),M.toneMapping=Be}function nc(E,F,H){let W=F.isScene===!0?F.overrideMaterial:null;for(let B=0,te=E.length;B<te;B++){let de=E[B],Se=de.object,ve=de.geometry,Fe=de.group,Be=de.material;Be.allowOverride===!0&&W!==null&&(Be=W),Se.layers.test(H.layers)&&Ef(Se,F,H,ve,Be,Fe)}}function Ef(E,F,H,W,B,te){E.onBeforeRender(M,F,H,W,B,te),E.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),B.onBeforeRender(M,F,H,W,E,te),B.transparent===!0&&B.side===Et&&B.forceSinglePass===!1?(B.side=Bt,B.needsUpdate=!0,M.renderBufferDirect(H,F,W,B,E,te),B.side=Nn,B.needsUpdate=!0,M.renderBufferDirect(H,F,W,B,E,te),B.side=Et):M.renderBufferDirect(H,F,W,B,E,te),E.onAfterRender(M,F,H,W,B,te)}function ic(E,F,H){F.isScene!==!0&&(F=Ee);let W=me.get(E),B=p.state.lights,te=p.state.shadowsArray,de=B.state.version,Se=q.getParameters(E,B.state,te,F,H),ve=q.getProgramCacheKey(Se),Fe=W.programs;W.environment=E.isMeshStandardMaterial?F.environment:null,W.fog=F.fog,W.envMap=(E.isMeshStandardMaterial?Qe:Rt).get(E.envMap||W.environment),W.envMapRotation=W.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Fe===void 0&&(E.addEventListener("dispose",j),Fe=new Map,W.programs=Fe);let Be=Fe.get(ve);if(Be!==void 0){if(W.currentProgram===Be&&W.lightsStateVersion===de)return Cf(E,Se),Be}else Se.uniforms=q.getUniforms(E),E.onBeforeCompile(Se,M),Be=q.acquireProgram(Se,ve),Fe.set(ve,Be),W.uniforms=Se.uniforms;let Pe=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Pe.clippingPlanes=oe.uniform),Cf(E,Se),W.needsLights=u0(E),W.lightsStateVersion=de,W.needsLights&&(Pe.ambientLightColor.value=B.state.ambient,Pe.lightProbe.value=B.state.probe,Pe.directionalLights.value=B.state.directional,Pe.directionalLightShadows.value=B.state.directionalShadow,Pe.spotLights.value=B.state.spot,Pe.spotLightShadows.value=B.state.spotShadow,Pe.rectAreaLights.value=B.state.rectArea,Pe.ltc_1.value=B.state.rectAreaLTC1,Pe.ltc_2.value=B.state.rectAreaLTC2,Pe.pointLights.value=B.state.point,Pe.pointLightShadows.value=B.state.pointShadow,Pe.hemisphereLights.value=B.state.hemi,Pe.directionalShadowMap.value=B.state.directionalShadowMap,Pe.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Pe.spotShadowMap.value=B.state.spotShadowMap,Pe.spotLightMatrix.value=B.state.spotLightMatrix,Pe.spotLightMap.value=B.state.spotLightMap,Pe.pointShadowMap.value=B.state.pointShadowMap,Pe.pointShadowMatrix.value=B.state.pointShadowMatrix),W.currentProgram=Be,W.uniformsList=null,Be}function Rf(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=To.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function Cf(E,F){let H=me.get(E);H.outputColorSpace=F.outputColorSpace,H.batching=F.batching,H.batchingColor=F.batchingColor,H.instancing=F.instancing,H.instancingColor=F.instancingColor,H.instancingMorph=F.instancingMorph,H.skinning=F.skinning,H.morphTargets=F.morphTargets,H.morphNormals=F.morphNormals,H.morphColors=F.morphColors,H.morphTargetsCount=F.morphTargetsCount,H.numClippingPlanes=F.numClippingPlanes,H.numIntersection=F.numClipIntersection,H.vertexAlphas=F.vertexAlphas,H.vertexTangents=F.vertexTangents,H.toneMapping=F.toneMapping}function l0(E,F,H,W,B){F.isScene!==!0&&(F=Ee),Ve.resetTextureUnits();let te=F.fog,de=W.isMeshStandardMaterial?F.environment:null,Se=R===null?M.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Qt,ve=(W.isMeshStandardMaterial?Qe:Rt).get(W.envMap||de),Fe=W.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Be=!!H.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Pe=!!H.morphAttributes.position,et=!!H.morphAttributes.normal,gt=!!H.morphAttributes.color,Ut=ds;W.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ut=M.toneMapping);let St=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,xt=St!==void 0?St.length:0,De=me.get(W),Ct=p.state.lights;if(nt===!0&&(Z===!0||E!==b)){let dn=E===b&&W.id===_;oe.setState(W,E,dn)}let at=!1;W.version===De.__version?(De.needsLights&&De.lightsStateVersion!==Ct.state.version||De.outputColorSpace!==Se||B.isBatchedMesh&&De.batching===!1||!B.isBatchedMesh&&De.batching===!0||B.isBatchedMesh&&De.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&De.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&De.instancing===!1||!B.isInstancedMesh&&De.instancing===!0||B.isSkinnedMesh&&De.skinning===!1||!B.isSkinnedMesh&&De.skinning===!0||B.isInstancedMesh&&De.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&De.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&De.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&De.instancingMorph===!1&&B.morphTexture!==null||De.envMap!==ve||W.fog===!0&&De.fog!==te||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==oe.numPlanes||De.numIntersection!==oe.numIntersection)||De.vertexAlphas!==Fe||De.vertexTangents!==Be||De.morphTargets!==Pe||De.morphNormals!==et||De.morphColors!==gt||De.toneMapping!==Ut||De.morphTargetsCount!==xt)&&(at=!0):(at=!0,De.__version=W.version);let Pn=De.currentProgram;at===!0&&(Pn=ic(W,F,B));let Fr=!1,In=!1,Xo=!1,Pt=Pn.getUniforms(),Xn=De.uniforms;if(ae.useProgram(Pn.program)&&(Fr=!0,In=!0,Xo=!0),W.id!==_&&(_=W.id,In=!0),Fr||b!==E){ae.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Pt.setValue(I,"projectionMatrix",E.projectionMatrix),Pt.setValue(I,"viewMatrix",E.matrixWorldInverse);let yn=Pt.map.cameraPosition;yn!==void 0&&yn.setValue(I,re.setFromMatrixPosition(E.matrixWorld)),Me.logarithmicDepthBuffer&&Pt.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Pt.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),b!==E&&(b=E,In=!0,Xo=!0)}if(B.isSkinnedMesh){Pt.setOptional(I,B,"bindMatrix"),Pt.setOptional(I,B,"bindMatrixInverse");let dn=B.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),Pt.setValue(I,"boneTexture",dn.boneTexture,Ve))}B.isBatchedMesh&&(Pt.setOptional(I,B,"batchingTexture"),Pt.setValue(I,"batchingTexture",B._matricesTexture,Ve),Pt.setOptional(I,B,"batchingIdTexture"),Pt.setValue(I,"batchingIdTexture",B._indirectTexture,Ve),Pt.setOptional(I,B,"batchingColorTexture"),B._colorsTexture!==null&&Pt.setValue(I,"batchingColorTexture",B._colorsTexture,Ve));let qn=H.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&ie.update(B,H,Pn),(In||De.receiveShadow!==B.receiveShadow)&&(De.receiveShadow=B.receiveShadow,Pt.setValue(I,"receiveShadow",B.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Xn.envMap.value=ve,Xn.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&F.environment!==null&&(Xn.envMapIntensity.value=F.environmentIntensity),In&&(Pt.setValue(I,"toneMappingExposure",M.toneMappingExposure),De.needsLights&&h0(Xn,Xo),te&&W.fog===!0&&$.refreshFogUniforms(Xn,te),$.refreshMaterialUniforms(Xn,W,V,Y,p.state.transmissionRenderTarget[E.id]),To.upload(I,Rf(De),Xn,Ve)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(To.upload(I,Rf(De),Xn,Ve),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Pt.setValue(I,"center",B.center),Pt.setValue(I,"modelViewMatrix",B.modelViewMatrix),Pt.setValue(I,"normalMatrix",B.normalMatrix),Pt.setValue(I,"modelMatrix",B.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let dn=W.uniformsGroups;for(let yn=0,Lh=dn.length;yn<Lh;yn++){let qs=dn[yn];Ye.update(qs,Pn),Ye.bind(qs,Pn)}}return Pn}function h0(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function u0(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,F,H){let W=me.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),me.get(E.texture).__webglTexture=F,me.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:H,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){let H=me.get(E);H.__webglFramebuffer=F,H.__useDefaultFramebuffer=F===void 0};let d0=I.createFramebuffer();this.setRenderTarget=function(E,F=0,H=0){R=E,S=F,A=H;let W=!0,B=null,te=!1,de=!1;if(E){let ve=me.get(E);if(ve.__useDefaultFramebuffer!==void 0)ae.bindFramebuffer(I.FRAMEBUFFER,null),W=!1;else if(ve.__webglFramebuffer===void 0)Ve.setupRenderTarget(E);else if(ve.__hasExternalTextures)Ve.rebindTextures(E,me.get(E.texture).__webglTexture,me.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Pe=E.depthTexture;if(ve.__boundDepthTexture!==Pe){if(Pe!==null&&me.has(Pe)&&(E.width!==Pe.image.width||E.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(E)}}let Fe=E.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(de=!0);let Be=me.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Be[F])?B=Be[F][H]:B=Be[F],te=!0):E.samples>0&&Ve.useMultisampledRTT(E)===!1?B=me.get(E).__webglMultisampledFramebuffer:Array.isArray(Be)?B=Be[H]:B=Be,C.copy(E.viewport),D.copy(E.scissor),U=E.scissorTest}else C.copy(ye).multiplyScalar(V).floor(),D.copy(He).multiplyScalar(V).floor(),U=ot;if(H!==0&&(B=d0),ae.bindFramebuffer(I.FRAMEBUFFER,B)&&W&&ae.drawBuffers(E,B),ae.viewport(C),ae.scissor(D),ae.setScissorTest(U),te){let ve=me.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+F,ve.__webglTexture,H)}else if(de){let ve=F;for(let Fe=0;Fe<E.textures.length;Fe++){let Be=me.get(E.textures[Fe]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Fe,Be.__webglTexture,H,ve)}}else if(E!==null&&H!==0){let ve=me.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ve.__webglTexture,H)}_=-1},this.readRenderTargetPixels=function(E,F,H,W,B,te,de,Se=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=me.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&de!==void 0&&(ve=ve[de]),ve){ae.bindFramebuffer(I.FRAMEBUFFER,ve);try{let Fe=E.textures[Se],Be=Fe.format,Pe=Fe.type;if(!Me.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Me.textureTypeReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-W&&H>=0&&H<=E.height-B&&(E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Se),I.readPixels(F,H,W,B,Re.convert(Be),Re.convert(Pe),te))}finally{let Fe=R!==null?me.get(R).__webglFramebuffer:null;ae.bindFramebuffer(I.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(E,F,H,W,B,te,de,Se=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=me.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&de!==void 0&&(ve=ve[de]),ve)if(F>=0&&F<=E.width-W&&H>=0&&H<=E.height-B){ae.bindFramebuffer(I.FRAMEBUFFER,ve);let Fe=E.textures[Se],Be=Fe.format,Pe=Fe.type;if(!Me.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Me.textureTypeReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let et=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,et),I.bufferData(I.PIXEL_PACK_BUFFER,te.byteLength,I.STREAM_READ),E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Se),I.readPixels(F,H,W,B,Re.convert(Be),Re.convert(Pe),0);let gt=R!==null?me.get(R).__webglFramebuffer:null;ae.bindFramebuffer(I.FRAMEBUFFER,gt);let Ut=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await dm(I,Ut,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,et),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,te),I.deleteBuffer(et),I.deleteSync(Ut),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,H=0){let W=Math.pow(2,-H),B=Math.floor(E.image.width*W),te=Math.floor(E.image.height*W),de=F!==null?F.x:0,Se=F!==null?F.y:0;Ve.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,H,0,0,de,Se,B,te),ae.unbindTexture()};let f0=I.createFramebuffer(),p0=I.createFramebuffer();this.copyTextureToTexture=function(E,F,H=null,W=null,B=0,te=null){te===null&&(B!==0?(co("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=B,B=0):te=0);let de,Se,ve,Fe,Be,Pe,et,gt,Ut,St=E.isCompressedTexture?E.mipmaps[te]:E.image;if(H!==null)de=H.max.x-H.min.x,Se=H.max.y-H.min.y,ve=H.isBox3?H.max.z-H.min.z:1,Fe=H.min.x,Be=H.min.y,Pe=H.isBox3?H.min.z:0;else{let qn=Math.pow(2,-B);de=Math.floor(St.width*qn),Se=Math.floor(St.height*qn),E.isDataArrayTexture?ve=St.depth:E.isData3DTexture?ve=Math.floor(St.depth*qn):ve=1,Fe=0,Be=0,Pe=0}W!==null?(et=W.x,gt=W.y,Ut=W.z):(et=0,gt=0,Ut=0);let xt=Re.convert(F.format),De=Re.convert(F.type),Ct;F.isData3DTexture?(Ve.setTexture3D(F,0),Ct=I.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ve.setTexture2DArray(F,0),Ct=I.TEXTURE_2D_ARRAY):(Ve.setTexture2D(F,0),Ct=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,F.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,F.unpackAlignment);let at=I.getParameter(I.UNPACK_ROW_LENGTH),Pn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Fr=I.getParameter(I.UNPACK_SKIP_PIXELS),In=I.getParameter(I.UNPACK_SKIP_ROWS),Xo=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,St.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,St.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Fe),I.pixelStorei(I.UNPACK_SKIP_ROWS,Be),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Pe);let Pt=E.isDataArrayTexture||E.isData3DTexture,Xn=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){let qn=me.get(E),dn=me.get(F),yn=me.get(qn.__renderTarget),Lh=me.get(dn.__renderTarget);ae.bindFramebuffer(I.READ_FRAMEBUFFER,yn.__webglFramebuffer),ae.bindFramebuffer(I.DRAW_FRAMEBUFFER,Lh.__webglFramebuffer);for(let qs=0;qs<ve;qs++)Pt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,me.get(E).__webglTexture,B,Pe+qs),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,me.get(F).__webglTexture,te,Ut+qs)),I.blitFramebuffer(Fe,Be,de,Se,et,gt,de,Se,I.DEPTH_BUFFER_BIT,I.NEAREST);ae.bindFramebuffer(I.READ_FRAMEBUFFER,null),ae.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(B!==0||E.isRenderTargetTexture||me.has(E)){let qn=me.get(E),dn=me.get(F);ae.bindFramebuffer(I.READ_FRAMEBUFFER,f0),ae.bindFramebuffer(I.DRAW_FRAMEBUFFER,p0);for(let yn=0;yn<ve;yn++)Pt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,qn.__webglTexture,B,Pe+yn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,qn.__webglTexture,B),Xn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,dn.__webglTexture,te,Ut+yn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,dn.__webglTexture,te),B!==0?I.blitFramebuffer(Fe,Be,de,Se,et,gt,de,Se,I.COLOR_BUFFER_BIT,I.NEAREST):Xn?I.copyTexSubImage3D(Ct,te,et,gt,Ut+yn,Fe,Be,de,Se):I.copyTexSubImage2D(Ct,te,et,gt,Fe,Be,de,Se);ae.bindFramebuffer(I.READ_FRAMEBUFFER,null),ae.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Xn?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(Ct,te,et,gt,Ut,de,Se,ve,xt,De,St.data):F.isCompressedArrayTexture?I.compressedTexSubImage3D(Ct,te,et,gt,Ut,de,Se,ve,xt,St.data):I.texSubImage3D(Ct,te,et,gt,Ut,de,Se,ve,xt,De,St):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,te,et,gt,de,Se,xt,De,St.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,te,et,gt,St.width,St.height,xt,St.data):I.texSubImage2D(I.TEXTURE_2D,te,et,gt,de,Se,xt,De,St);I.pixelStorei(I.UNPACK_ROW_LENGTH,at),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Pn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Fr),I.pixelStorei(I.UNPACK_SKIP_ROWS,In),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Xo),te===0&&F.generateMipmaps&&I.generateMipmap(Ct),ae.unbindTexture()},this.initRenderTarget=function(E){me.get(E).__webglFramebuffer===void 0&&Ve.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ve.setTextureCube(E,0):E.isData3DTexture?Ve.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ve.setTexture2DArray(E,0):Ve.setTexture2D(E,0),ae.unbindTexture()},this.resetState=function(){S=0,A=0,R=null,ae.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var Lt=(...i)=>new L(...i);function Eo(i=7){return()=>((i=Math.imul(1664525,i)+1013904223|0)>>>0)/4294967296}function Ro(i=1e3){let e=[],t=[],n=Eo(1307);for(let r=0;r<9300;r++){let o=Lt().setFromSphericalCoords(i,Math.acos(n()*2-1),n()*6.283185);e.push(...o.toArray());let a=.008+Math.pow(n(),8)*.95,c=n()>.4;t.push(a*(c?.76:1),a*.89,a*(c?1:.72))}let s=new st;return s.setAttribute("position",new ke(e,3)),s.setAttribute("color",new ke(t,3)),new $n(s,new Is({sizeAttenuation:!1,size:1.25,vertexColors:!0,fog:!1}))}var ps;function Oi(){if(ps)return ps;let i=Eo(3691),e=256,t=new Uint8Array(e*e*4);for(let n=0;n<t.length;n++)t[n]=i()*256;return ps=new pn(t,e,e,Wt),ps.wrapS=ps.wrapT=bn,ps.minFilter=ps.magFilter=It,ps.needsUpdate=!0,ps}var Co=`
uniform sampler2D noiseTex;
float n(vec2 p){
 vec2 k=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return texture2D(noiseTex,(k+f+.5)/256.).x;
}
float fbm(vec2 p){
 float v=0.,a=.48;
 for(int i=0;i<7;i++){v+=a*n(p);p=mat2(1.72,1.16,-1.16,1.72)*p+vec2(9.87,5.13);a*=.52;}
 return v;
}
`,Xm=`
varying vec3 pos,norm,localP;
void main(){
 pos=(modelMatrix*vec4(position,1.)).xyz;
 norm=normalize(mat3(modelMatrix)*normal);
 localP=normalize(position);
 gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}`;function qm(i,e,t){let n=new Ke({vertexShader:Xm,uniforms:{noiseTex:{value:Oi()},sun:{value:e.clone().normalize()},clock:{value:0}},fragmentShader:Co+`
 varying vec3 pos,norm,localP;
 uniform vec3 sun;
 uniform float clock;
 void main(){
 vec3 N=normalize(norm),V=normalize(cameraPosition-pos),L=normalize(sun),P=normalize(localP);
 float mu=clamp(dot(N,V),0.,1.),day=dot(N,L);
 vec2 uv=vec2(atan(P.x,P.z),asin(clamp(P.y,-1.,1.)));
 `+(t?`
 vec2 p=uv*53.;
 float basalt=fbm(p*.18);
 float val=.18+fbm(p)*.42+fbm(p*28.)*.22+.16*smoothstep(.42,.57,basalt);
 float shade=0.;
 for(int i=0;i<5;i++){
  vec2 cell=floor(p),f=fract(p)-.5;
  vec4 seed=texture2D(noiseTex,(cell+.5)/256.);
  f+=(seed.xy-.5)*.29;
  float rad=.028+.228*pow(seed.z,4.);
  float d=length(f)/rad;
  float pit=(1.-smoothstep(.72,1.04,d));
  shade+=dot(f,vec2(-.92,-.36))/rad*(pit*(-.64)+.65*exp(-pow(abs(d-1.09)*7.,2.)))-pit*.1;
  p=p*2.48+11.82;
 }
 vec3 col=vec3(1.,.963,.92)*pow(max(0.,val+shade*.46),2.)*(smoothstep(-.088,.16,day)*(.14+.5*max(day,0.))+.007);
 `:`
 vec2 p=uv*2.6+vec2(21.25,41.72);
 float terrain=fbm(p*1.5+.84*fbm(p*2.));
 float land=smoothstep(.565,.569,terrain);
 float coast=smoothstep(.531,.561,terrain);
 float d=smoothstep(-.09,.19,day);
 float diff=max(.0,day);
 vec3 sea=mix(vec3(.002,.028,.096),vec3(.004,.114,.164),coast);
 vec3 rock=mix(vec3(.04,.097,.049),vec3(.183,.143,.064),smoothstep(.56,.73,terrain));
 vec3 col=mix(sea,rock,land);
 col=mix(col,vec3(.8),smoothstep(1.10,1.37,abs(uv.y)+.32*terrain));
 float spec=pow(max(dot(reflect(-L,N),V),0.),68.);
 col+=vec3(.88,.73,.52)*spec*(1.-land);
 vec2 q=p*1.86+vec2(clock*.0013,0.);
 float w=fbm(q*.79);
 vec2 sector=fract(.48*q)-.5;
 float turn=2.85*exp(-dot(sector,sector)*21.6);
 q+=.87*(mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*sector-sector);
 q+=vec2(.82*sin(w*10.),.8*cos(w*10.));
 float cloud=fbm(q*1.6+fbm(q*3.)*.52);
 float fine=fbm(q*34.);
 float wisps=fbm(q*vec2(7.,19.)+cloud*1.1);
 float opacity=smoothstep(.471,.694,cloud*.79+fine*.13+.08*wisps);
 opacity=max(opacity,.25*smoothstep(.50,.67,wisps));
 col=mix(col,vec3(.89,.94,1.)*(.35+.99*fine),opacity);
 col=mix(col,vec3(.023,.093,.24),.15+.23*pow(1.-mu,1.5));
 col=col*(.086+1.24*diff)*d+vec3(.00015,.00061,.0025);
 float lights=smoothstep(.48,.77,n(p*344.))*smoothstep(.514,.649,fbm(p*16.))*land*(1.-d)*(1.-opacity);
 col+=vec3(2.03,.93,.33)*lights;
 float scatter=pow(1.-mu,3.6),rim=pow(1.-mu,11.);
 col+=vec3(.022,.19,.55)*(scatter+.018)*(.2+d)+vec3(.24,.55,1.)*rim*(.25+d);
 col+=vec3(.95,.3,.065)*exp(-abs(day)*19.)*(.05+.9*scatter);
 `)+`
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`}),s=new Ge(new Vt(i,192,112),n);if(!t){let r=new Ge(new Vt(i*1.022,192,112),new Ke({vertexShader:Xm,side:Bt,transparent:!0,depthWrite:!1,blending:Qn,uniforms:n.uniforms,fragmentShader:`
  varying vec3 pos,norm;uniform vec3 sun;
  void main(){
   vec3 V=normalize(cameraPosition-pos),N=normalize(norm);
   float s=dot(N,V),alt=max(0.,1.022*sqrt(max(0.,1.-s*s))-1.);
   float light=.08+.92*smoothstep(-.22,.21,dot(normalize(N-V*s),normalize(sun)));
   vec3 c=mix(vec3(.34,.62,1.),vec3(.015,.15,.94),smoothstep(0.,.006,alt));
   gl_FragColor=vec4(c,light*exp(-alt*230.));
   #include <colorspace_fragment>
  }`}));s.add(r)}return s}var Sr=(i,e=Lt(.85,.46,.32))=>qm(i,e,!1),Ym=(i,e=Lt(.72,.49,.33))=>qm(i,e,!0);function Zm(i,e,t,n){let s=e.getObjectByName("Arboretum"),r=new Ca,o=new Ot(1,1);r.setIndex(o.index),r.setAttribute("position",o.attributes.position),r.setAttribute("uv",o.attributes.uv);let a=s.geometry.attributes.position,c=s.geometry.attributes.color,l=[],u=[],h=Eo(38626);for(let f=0;f<a.count;f++){if(h()<.24)continue;let g=.87+h()*3.22;l.push(a.getX(f),a.getY(f),a.getZ(f),g),u.push(c.getX(f),c.getY(f),c.getZ(f))}r.setAttribute("branch",new pi(new Float32Array(l),4)),r.setAttribute("tint",new pi(new Float32Array(u),3));let d=new Ge(r,new Ke({uniforms:{time:t,noiseTex:{value:Oi()},angle:n},vertexShader:`
   uniform float time,angle;
   attribute vec4 branch;attribute vec3 tint;
   varying vec3 colorLeaf;varying vec3 tex;varying float mist;
   void main(){
    vec3 q=branch.xyz;
    vec3 n=normalize(vec3(0.,500.-q.y,-q.z));
    float r=fract(sin(dot(q,vec3(.3,4.,1.)))*147.1);
    float d=length(cameraPosition-q);
    vec4 eye=viewMatrix*vec4(q,1.);
    eye.x+=branch.w*.065*sin(.96*time+r*18.);
    eye.xy+=position.xy*branch.w;
    tex=vec3(uv,r);
    colorLeaf=tint*mix(.36,1.65,clamp(dot(n,vec3(0.,cos(angle),sin(angle)))*.5+.37*r,0.,1.));
    mist=1.-exp(-d*d*.0000024);
    gl_Position=projectionMatrix*eye;
    if(d>680.)gl_Position=vec4(0.,0.,2.,1.);
   }`,fragmentShader:`
   varying vec3 colorLeaf;varying vec3 tex;varying float mist;
   uniform sampler2D noiseTex;
   void main(){
    float r=length(tex.xy-.5);
    vec2 n=texture2D(noiseTex,tex.xy*.034+tex.z).rg;
    vec2 fine=texture2D(noiseTex,tex.xy*.16+tex.z).rg;
    if(r>.12+.25*n.x+.18*fine.x)discard;
    vec3 c=colorLeaf*(.52+.82*n.y+.76*fine.y)*(.24+.99*tex.y);
    c+=vec3(.32,.18,.039)*(.32*tex.y+.48*pow(tex.y,4.))*fine.x;
    gl_FragColor=vec4(mix(c,vec3(.18,.29,.45),mist),1.);
   }`}));d.frustumCulled=!1,i.add(d);for(let f of["Aegean","Recess","Travertine","Alabaster","Porcelain"]){let g=e.getObjectByName(f);if(!g)continue;let v=g.material,m=f==="Recess"||f==="Aegean";v.onBeforeCompile=p=>{p.uniforms.noiseTex={value:Oi()},p.vertexShader=`varying vec3 site;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 site=position;`),p.fragmentShader=`uniform sampler2D noiseTex;varying vec3 site;
`+p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    float floorHeight=500.-length(vec2(site.y-500.,site.z));
    float bay=site.x+.95*500.*atan(-site.z,500.-site.y);
    float windows=texture2D(noiseTex,(floor(vec2(bay*.39,floorHeight*.301))+.5)/256.).x;
    float open=1.-smoothstep(.44,.48,abs(fract(bay*.4)-.5));
    diffuseColor.rgb*=.64+.34*texture2D(noiseTex,site.xz*.014+floorHeight*.021).g+.23*smoothstep(2.,16.,floorHeight);
    ${m?`
     diffuseColor.rgb*=.45+windows*.7;
     diffuseColor.rgb+=vec3(.075,.111,.13)*open;
     diffuseColor.rgb+=vec3(.07,.06,.045)*(1.-open);
     if(windows>.835)diffuseColor.rgb+=vec3(.51,.3,.092)*open;
    `:""}`)},v.customProgramCacheKey=()=>f}}var Tr=class i extends Ge{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new ct;let n=this,s=t.color!==void 0?new fe(t.color):new fe(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||i.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new Kn,h=new L,d=new L,f=new L,g=new Ce,v=new L(0,0,-1),m=new je,p=new L,x=new L,y=new je,M=new Ce,w=this.camera,S=new en(r,o,{samples:l,type:gn}),A=new Ke({name:c.name!==void 0?c.name:"unspecified",uniforms:Yl.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});A.uniforms.tDiffuse.value=S.texture,A.uniforms.color.value=s,A.uniforms.textureMatrix.value=M,this.material=A,this.onBeforeRender=function(R,_,b){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(b.matrixWorld),g.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),p.subVectors(d,f),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(d),g.extractRotation(b.matrixWorld),v.set(0,0,-1),v.applyMatrix4(g),v.add(f),x.subVectors(d,v),x.reflect(h).negate(),x.add(d),w.position.copy(p),w.up.set(0,1,0),w.up.applyMatrix4(g),w.up.reflect(h),w.lookAt(x),w.far=b.far,w.updateMatrixWorld(),w.projectionMatrix.copy(b.projectionMatrix),M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(w.projectionMatrix),M.multiply(w.matrixWorldInverse),M.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,d),u.applyMatrix4(w.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let D=w.projectionMatrix;y.x=(Math.sign(m.x)+D.elements[8])/D.elements[0],y.y=(Math.sign(m.y)+D.elements[9])/D.elements[5],y.z=-1,y.w=(1+D.elements[10])/D.elements[14],m.multiplyScalar(2/m.dot(y)),D.elements[2]=m.x,D.elements[6]=m.y,D.elements[10]=m.z+1-a,D.elements[14]=m.w,n.visible=!1;let U=R.getRenderTarget(),O=R.xr.enabled,G=R.shadowMap.autoUpdate;R.xr.enabled=!1,R.shadowMap.autoUpdate=!1,R.setRenderTarget(S),R.state.buffers.depth.setMask(!0),R.autoClear===!1&&R.clear(),R.render(_,w),R.xr.enabled=O,R.shadowMap.autoUpdate=G,R.setRenderTarget(U);let k=b.viewport;k!==void 0&&R.state.viewport(k),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),n.material.dispose()}}};Tr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function Ky(i){if(i.getAttribute("panelDepth"))return;let e=i.getAttribute("position"),t=i.index?.array,n=e.count,s=new Uint32Array(n);for(let l=0;l<n;l++)s[l]=l;function r(l){for(;s[l]!==l;)s[l]=s[s[l]],l=s[l];return l}if(t)for(let l=0;l<t.length;l+=3){let u=r(t[l]);s[r(t[l+1])]=u,s[r(t[l+2])]=u}else s.fill(0);let o=new Float32Array(n).fill(1/0),a=new Float32Array(n).fill(-1/0);for(let l=0;l<n;l++){let u=r(l),h=e.getY(l);o[u]=Math.min(o[u],h),a[u]=Math.max(a[u],h)}let c=new Float32Array(n*2);for(let l=0;l<n;l++){let u=s[l],h=e.getY(l);c[2*l]=(a[u]-h)*1e3,c[2*l+1]=(h-o[u])*1e3}i.setAttribute("panelDepth",new At(c,2))}var jy=`
 varying vec3 finishP;
 float finishHash(vec2 p){
  vec3 m=fract(p.xyx*vec3(.1031,.1030,.0973));
  m+=dot(m,m.yzx+33.33);
  return fract((m.x+m.y)*m.z);
 }
 float finishNoise(vec2 p){
  vec2 width=fwidth(p),f=fract(p),i=floor(p);
  f=f*f*(3.-2.*f);
  float v=mix(mix(finishHash(i),finishHash(i+vec2(1.,0.)),f.x),
              mix(finishHash(i+vec2(0.,1.)),finishHash(i+1.),f.x),f.y);
  return (v-.5)*(1.-smoothstep(.33,1.53,max(width.x,width.y)));
 }`,Jy=`
 // Flight direction is -Z. A faint buff along the streamlines softens
 // the forward edges of the carbon tiles, especially around the nose.
 vec2 path=vec2(finishP.x+.31*finishP.y,finishP.z);
 float fibre=finishNoise(path*vec2(7.3,1.2));
 float polish=finishNoise(path*vec2(.74,.28));
 float hot=.39+.61*(1.-smoothstep(-19.,4.,finishP.z));
 diffuseColor.rgb*=1.+hot*(.087*fibre+.079*polish);
 roughnessFactor+=hot*(.073*fibre+.054*polish);`,$y=`
 // Temper colours stay on the annular collars and nozzle skirts.
 vec2 radial=vec2(abs(finishP.x)-2.46,finishP.y);
 float z=finishP.z;
 float arc=atan(radial.y,radial.x+.00001);
 float bore=smoothstep(15.61,16.17,z)*(1.-smoothstep(2.56,2.68,length(radial)));
 float turn=finishNoise(vec2(arc*4.81,z*21.));
 float tint=finishNoise(vec2(arc*1.82,z*2.6));
 float heat=bore*smoothstep(18.44,19.88,z);
 float seam=exp(-abs(z-18.27)*6.)+exp(-abs(z-20.18)*8.);
 diffuseColor.rgb*=1.+bore*(.101*turn-.11*seam)+vec3(.072,.014,-.084)*tint*heat;
 roughnessFactor+=bore*(.056*turn+.049*seam)+.033*heat;`,Qy=`
 vec2 crossFlow=mat2(.829,.559,-.559,.829)*finishP.xz;
 float height=finishP.y;
 // The long central tube and the exterior frame are continuous meshes.
 // Each course sheds water downwards from the joint immediately above it.
 float pitch=RING_PERIOD;
 float first=FIRST_RING;
 float course=mod(first-height,pitch);
 float top=min(finishEdges.x,height>=first-pitch&&height<19998.?course:1.e5);
 float seam=min(finishEdges.y,top);
 if(height>=first&&height<19998.)seam=min(seam,pitch-course);
 float ground=1.-smoothstep(8168.,10800.,height);
 float face=smoothstep(.35,2.,finishEdges.x+finishEdges.y);
 float field=finishNoise(crossFlow*.084+height*vec2(.012,.007));
 float streak=finishNoise(crossFlow*.42+height*vec2(.019,.016));
 float grain=finishNoise(crossFlow*3.+height*vec2(.22,.109));
 float wet=smoothstep(-.084,.32,.74*streak+.72*field+.21*grain);
 float run=face*wet*exp2(-top/(2.1+9.8*wet))*(.29+.91*ground);
 float rim=face*exp2(-seam*.87)*(.48+.65*ground);
 float rub=finishNoise(vec2(dot(crossFlow,vec2(.38,.24)),height*3.6));
 diffuseColor.rgb*=1.+(.097*rub-.076)*rim-RAIN_TINT*run;
 roughnessFactor+=.103*run+.049*grain+.094*rim*rub;`,Km=new WeakSet;function jm(i,e){let t=i.material;if(!t?.isMeshStandardMaterial)return;let n=t.name,s,r,o;if(e==="halcyon")if(/Carbon ceramic|Woven graphite/.test(n))s="ceramic",r=Jy;else if(/Compressor ring|Milled titanium|Iridium|Pale alloy|\bJet\b/.test(n))s="engine",r=$y;else return;else if(e==="meridian"){let l=n.match(/^(Duplex|Alloy|Iron|Porcelain|Primer|Basalt|Cement)/)?.[1];if(!l)return;Ky(i.geometry),o=l==="Iron"||l==="Primer"?"vec3(.14,.24,.31)":l==="Porcelain"?"vec3(.12,.13,.15)":"vec3(.19,.21,.23)";let u=l==="Porcelain";s="runoff"+o,r=Qy.replace("RAIN_TINT",o).replace("RING_PERIOD",u?"100.":"80.").replace("FIRST_RING",u?"8047.":"8400.")}else return;if(Km.has(t))return;Km.add(t);let a=t.onBeforeCompile,c=t.customProgramCacheKey();t.customProgramCacheKey=()=>c+"-surface-"+s,t.onBeforeCompile=(l,u)=>{a.call(t,l,u);let h=o?`varying vec2 finishEdges;
`:"",d=o?`attribute vec2 panelDepth;
`:"",f=o?"finishP=position*1000.;finishEdges=panelDepth;":"finishP=position;";l.vertexShader=d+h+`varying vec3 finishP;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+f),l.fragmentShader=h+jy+`
`+l.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+r)}}function pd(i,e){if(e===Vu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Mo||e===Oa){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Mo)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Ql=class extends Ii{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Md(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new xd(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new Ud(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=hs.extractUrlBase(e);o=hs.resolveURL(l,this.path)}else o=hs.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new mo(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===tg){try{o[Je.KHR_BINARY_GLTF]=new Fd(e)}catch(h){s&&s(h);return}r=JSON.parse(o[Je.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Gd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case Je.KHR_MATERIALS_UNLIT:o[h]=new _d;break;case Je.KHR_DRACO_MESH_COMPRESSION:o[h]=new Od(r,this.dracoLoader);break;case Je.KHR_TEXTURE_TRANSFORM:o[h]=new Bd;break;case Je.KHR_MESH_QUANTIZATION:o[h]=new kd;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function eM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},xd=class{constructor(e){this.parser=e,this.name=Je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new fe(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Qt);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ht(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Li(u),l.distance=h;break;case"spot":l=new fr(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Bi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},_d=class{constructor(){this.name=Je.KHR_MATERIALS_UNLIT}getMaterialType(){return zt}extendParams(e,t,n){let s=[];e.color=new fe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Qt),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Gt))}return Promise.all(s)}},yd=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Md=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ie(a,a)}return Promise.all(r)}},bd=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Sd=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Td=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new fe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Qt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Gt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},wd=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Ad=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new fe().setRGB(a[0],a[1],a[2],Qt),Promise.all(r)}},Ed=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Rd=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new fe().setRGB(a[0],a[1],a[2],Qt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Gt)),Promise.all(r)}},Cd=class{constructor(e){this.parser=e,this.name=Je.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Pd=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Id=class{constructor(e){this.parser=e,this.name=Je.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Ld=class{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Dd=class{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Nd=class{constructor(e){this.name=Je.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},Ud=class{constructor(e){this.name=Je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==ti.TRIANGLES&&l.mode!==ti.TRIANGLE_STRIP&&l.mode!==ti.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,f=[];for(let g of h){let v=new Ce,m=new L,p=new Sn,x=new L(1,1,1),y=new mn(g.geometry,g.material,d);for(let M=0;M<d;M++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,M),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,M),c.SCALE&&x.fromBufferAttribute(c.SCALE,M),y.setMatrixAt(M,v.compose(m,p,x));for(let M in c)if(M==="_COLOR_0"){let w=c[M];y.instanceColor=new pi(w.array,w.itemSize,w.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&g.geometry.setAttribute(M,c[M]);mt.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),f.push(y)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},tg="glTF",ka=12,Jm={JSON:1313821514,BIN:5130562},Fd=class{constructor(e){this.name=Je.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ka),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==tg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ka,r=new DataView(e,ka),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Jm.JSON){let l=new Uint8Array(e,ka+o,a);this.content=n.decode(l)}else if(c===Jm.BIN){let l=ka+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Od=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=Vd[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Vd[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=Po[d.componentType];l[h]=f.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let g in f.attributes){let v=f.attributes[g],m=c[g];m!==void 0&&(v.normalized=m)}h(f)},a,l,Qt,d)})})}},Bd=class{constructor(){this.name=Je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},kd=class{constructor(){this.name=Je.KHR_MESH_QUANTIZATION}},eh=class extends os{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,g=e*l,v=g-l,m=-2*f+3*d,p=f-d,x=1-m,y=p-d+h;for(let M=0;M!==a;M++){let w=o[v+M+a],S=o[v+M+c]*u,A=o[g+M+a],R=o[g+M]*u;r[M]=x*w+y*S+m*A+p*R}return r}},tM=new Sn,zd=class extends eh{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return tM.fromArray(r).normalize().toArray(r),r}},ti={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Po={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},$m={9728:$t,9729:It,9984:ul,9985:vo,9986:gr,9987:On},Qm={33071:wi,33648:ro,10497:bn},md={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Vd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ls={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},nM={CUBICSPLINE:void 0,LINEAR:sr,STEP:ir},gd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function iM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ei({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Nn})),i.DefaultMaterial}function wr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Bi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function sM(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],d=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function rM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function oM(i){let e,t=i.extensions&&i.extensions[Je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+vd(t.attributes):e=i.indices+":"+vd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+vd(i.targets[n]);return e}function vd(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Hd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function aM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var cM=new Ce,Gd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new eM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Ea(this.options.manager):this.textureLoader=new Pa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new mo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return wr(r,a,s),Bi(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Je.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(hs.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=md[s.type],a=Po[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new At(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=md[s.type],l=Po[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,v,m;if(f&&f!==h){let p=Math.floor(d/f),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,y=t.cache.get(x);y||(v=new l(a,p*f,s.count*f/u),y=new ar(v,f/u),t.cache.add(x,y)),m=new Ps(y,c,d%f/u,g)}else a===null?v=new l(s.count*c):v=new l(a,d,s.count*c),m=new At(v,c,g);if(s.sparse!==void 0){let p=md.SCALAR,x=Po[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,w=new x(o[1],y,s.sparse.count*p),S=new l(o[2],M,s.sparse.count*c);a!==null&&(m=new At(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,R=w.length;A<R;A++){let _=w[A];if(m.setX(_,S[A*c]),c>=2&&m.setY(_,S[A*c+1]),c>=3&&m.setZ(_,S[A*c+2]),c>=4&&m.setW(_,S[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=$m[d.magFilter]||It,u.minFilter=$m[d.minFilter]||On,u.wrapS=Qm[d.wrapS]||bn,u.wrapT=Qm[d.wrapT]||bn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==$t&&u.minFilter!==It,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let d=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(v){let m=new Zt(v);m.needsUpdate=!0,d(m)}),t.load(hs.resolveURL(h,r.path),g,void 0,f)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),Bi(h,o),h.userData.mimeType=o.mimeType||aM(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Je.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Je.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[Je.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Is,on.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new ns,on.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Ei}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[Je.KHR_MATERIALS_UNLIT]){let h=s[Je.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new fe(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Qt),a.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,Gt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Et);let u=r.alphaMode||gd.OPAQUE;if(u===gd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===gd.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==zt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ie(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==zt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==zt){let h=r.emissiveFactor;a.emissive=new fe().setRGB(h[0],h[1],h[2],Qt)}return r.emissiveTexture!==void 0&&o!==zt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Gt)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Bi(h,r),t.associations.set(h,{materials:e}),r.extensions&&wr(s,h,r),h})}createUniqueName(e){let t=_t.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return eg(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=oM(l),h=s[u];if(h)o.push(h.promise);else{let d;l.extensions&&l.extensions[Je.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=eg(new st,l,t),s[u]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?iM(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let f=0,g=u.length;f<g;f++){let v=u[f],m=o[f],p,x=l[f];if(m.mode===ti.TRIANGLES||m.mode===ti.TRIANGLE_STRIP||m.mode===ti.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new va(v,x):new Ge(v,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===ti.TRIANGLE_STRIP?p.geometry=pd(p.geometry,Oa):m.mode===ti.TRIANGLE_FAN&&(p.geometry=pd(p.geometry,Mo));else if(m.mode===ti.LINES)p=new cr(v,x);else if(m.mode===ti.LINE_STRIP)p=new is(v,x);else if(m.mode===ti.LINE_LOOP)p=new _a(v,x);else if(m.mode===ti.POINTS)p=new $n(v,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&rM(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Bi(p,r),m.extensions&&wr(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&wr(s,h[0],r),h[0];let d=new Ft;r.extensions&&wr(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new ct(qu.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ls(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Bi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let d=new Ce;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new xa(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],g=s.samplers[f.sampler],v=f.target,m=v.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,x=s.parameters!==void 0?s.parameters[g.output]:g.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",x)),l.push(g),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],g=h[2],v=h[3],m=h[4],p=[];for(let y=0,M=d.length;y<M;y++){let w=d[y],S=f[y],A=g[y],R=v[y],_=m[y];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let b=n._createAnimationTracks(w,S,A,R,_);if(b)for(let C=0;C<b.length;C++)p.push(b[C])}let x=new Aa(r,void 0,p);return Bi(x,s),x})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,cM)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new fo:l.length>1?u=new Ft:l.length===1?u=l[0]:u=new mt,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Bi(u,r),r.extensions&&wr(n,u,r),r.matrix!==void 0){let h=new Ce;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Ft;n.name&&(r.name=s.createUniqueName(n.name)),Bi(r,n),n.extensions&&wr(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof on||d instanceof Zt)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];Ls[r.path]===Ls.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(Ls[r.path]){case Ls.weights:l=Ri;break;case Ls.rotation:l=Ci;break;case Ls.translation:case Ls.scale:l=Pi;break;default:switch(n.itemSize){case 1:l=Ri;break;case 2:case 3:default:l=Pi;break}break}let u=s.interpolation!==void 0?nM[s.interpolation]:sr,h=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let g=new l(c[d]+"."+Ls[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Hd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ci?zd:eh;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function lM(i,e,t){let n=e.attributes,s=new Un;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new L(c[0],c[1],c[2]),new L(l[0],l[1],l[2])),a.normalized){let u=Hd(Po[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new L,c=new L;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let v=Hd(Po[d.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Tn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function eg(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Vd[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return tt.workingColorSpace!==Qt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${tt.workingColorSpace}" not supported.`),Bi(i,e),lM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?sM(i,e.targets,t):i})}var gi={};async function ng(){let i=new Ql;await Promise.all(Object.entries(packedMeshes).map(async([e,t])=>{let n=t,s=new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip")),{scene:r}=await i.parseAsync(await new Response(s).arrayBuffer(),"");r.updateMatrixWorld(),r.traverse(o=>{o.isMesh&&(o.castShadow=o.receiveShadow=!0,(e==="halcyon"||e==="meridian")&&jm(o,e))}),gi[e]=r,delete packedMeshes[e]}))}function ig(i){let n=new Uint16Array(524288),s=new L,r=new L(1,.24,-.51).normalize();for(let l=0;l<512*256;l++){let u=(l%512+.5)*Math.PI*2/512-Math.PI,h=((Math.floor(l/512)+.5)/256-.5)*Math.PI;s.set(Math.cos(h)*Math.cos(u),Math.sin(h),Math.cos(h)*Math.sin(u));let d=Math.max(0,r.dot(s)),f=s.y,g=Math.exp(-Math.abs(f+.12)*12),v=f>0?.12*Math.exp(-f*2):.48*Math.exp(-f*f),m=42*d**520+2.8*d**24,p=.13*Math.sin(u*4+Math.sin(h*8))**8,x=[.04+.3*v+g+m+p,.065+.74*v+g+m*.84+p,.12+1.38*v+1.15*g+m*.67+p,1];for(let y=0;y<4;y++)n[4*l+y]=ua.toHalfFloat(x[y])}let o=new pn(n,512,256,Wt,gn);o.mapping=go,o.needsUpdate=!0;let a=new wo(i),c=a.fromEquirectangular(o);return a.dispose(),o.dispose(),c.texture}var{sin:En,cos:vi,PI:Io,exp:hM}=Math,Bn=Zs.r,Lo=2*Io*Bn,uM=Lo/8,Wd=Lt(1,0,0),Xd=[["Mirror Lake","A fleet of little sails crosses the drinking-water reservoir."],["The Forum","The public library opens onto a circular square. The tall buildings across the green are homes."],["The Nurseries","Under the glass roofs, gardeners keep a living collection of seeds from Earth."],["The Harvest","The growing terraces run across the slope. A single train gathers the harvest."],["The Grove","The cherry trees here began with one passenger\u2019s packet of seeds."],["Sunport","People arrive along the axis, then descend through the towers to the inhabited rim."],["The Highlands","Conifers hold the soil around the headwaters. Looking straight up, you can see the nurseries."],["The Upper City","The theatre opens to the sky. On the far side of the wheel, the grain is turning gold."]],Er=Lo,za=(i,e,t)=>Lt(i,Bn-(Bn-t)*vi(e/Bn),-(Bn-t)*En(e/Bn)),th=i=>Lt(0,vi(i/Bn),En(i/Bn));function nh(i,e){return(i-e*uM+Lo*2.5)%Lo-Lo/2}var Ar=(i,e,t)=>hM(-((nh(i,e)/t)**2)),sg=Lt(-.85,.474,-.56).normalize();function dM(i,e,t){let n=new Ge(new Vt(1,32,18),new Ke({depthWrite:!1,side:Bt,uniforms:{time:e,sun:{value:sg},angle:t,noiseTex:{value:Oi()}},vertexShader:"varying vec3 ray;void main(){ray=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*ray,1.);gl_Position=p.xyww;}",fragmentShader:Co+`
   varying vec3 ray;uniform vec3 sun;uniform float angle,time;
   void main(){
    vec3 r=normalize(ray);
    vec3 d=vec3(r.x,dot(r.yz,vec2(cos(angle),sin(angle))),dot(r.yz,vec2(-sin(angle),cos(angle))));
    float f=clamp(dot(d,sun),0.,1.),g=1.-f;
    vec3 horizon=mix(vec3(.038,.087,.171),vec3(.47,.226,.121),pow(f,3.));
    vec3 col=mix(vec3(.0007,.002,.009),horizon,exp(-abs(d.y+.19)*3.6));
    vec2 q=vec2(atan(r.z,r.x),asin(r.y));
    float dust=fbm(q*vec2(6.8,5.35)+time*.00056);
    col+=vec3(.055,.121,.245)*pow(dust,3.)*exp(-abs(d.y+.5*d.x-.14)*5.);
    col+=vec3(1.15,.58,.25)*(.004/(g+.004)+.19*pow(f,9.));
    col+=vec3(13.,10.,6.)*(1.-smoothstep(.0001,.00028,g));
    gl_FragColor=vec4(col,1.);
   }`}));n.frustumCulled=!1,n.renderOrder=-200,i.add(n)}function fM(i){let e=[],t=new Jn(3.46,2.91,11.6),n=new Ei({color:16775654}),s=new Ei({color:1258569,metalness:.48,roughness:.19}),r=new zt({color:new fe(3.6,2.1,1)}),o=new Vt(1,24,14),a=c=>za(106+10*vi(4*c/Bn),c,35+5*vi(5*c/Bn)+12*Ar(c,6,190));for(let c=0;c<4;c++)for(let l=0;l<6;l++){let u=new Ft;for(let[h,d,f]of[[n,1,0],[s,.47,.15],[r,.051,-.62]]){let g=new Ge(t,h);g.position.y=f,g.scale.set(d===1?1:1.019,d,d===1?1:.96),u.add(g)}if(l===0||l===5){let h=new Ge(o,n);h.position.z=l?5.62:-5.62,h.scale.set(1.72,1.455,4.2),u.add(h)}i.add(u),e.push(h=>{let d=h*24+c*Lo/4-l*12.86;u.position.copy(a(d)),u.up.copy(th(d)),u.lookAt(a(d-4))})}return c=>e.forEach(l=>l(c))}function pM(i){let e=new Ft,t=[],n=Eo(984),s=new zt({color:16774873,side:Et}),r=new st;r.setAttribute("position",new ke([0,0,-.27,1.23,.07,.16,.34,0,.12,.34,0,.12,0,0,.25,0,0,-.27],3));for(let o=0;o<35;o++){let a=new Ft,c=[];for(let d of[-1,1]){let f=new Ge(r,s);f.scale.x=d,a.add(f),c.push(f)}let l=n()*41,u=n()*64,h=n()*8;e.add(a),t.push(d=>{let f=u+d*8+45,g=38-1.1*d+2*l-40;a.position.copy(za(g,f,10+.39*l+4*En(d*.43+h))),a.rotation.set(f/Bn,-.16,.19*vi(d*.39+h));for(let v of c)v.rotation.z=v.scale.x*(.23+.35*En(d*6.5+h*9)*Math.max(0,En(.8*d+h)))})}return i.add(e),o=>t.forEach(a=>a(o%68))}function mM(i,e,t){let n=new Tr(new Ot,{textureWidth:768,textureHeight:432,multisample:0}),s=new Ce,r={value:new L};e.material=new Ke({uniforms:{noiseTex:{value:Oi()},time:t,projection:{value:s},reflection:{value:n.getRenderTarget().texture},light:r},vertexShader:`
 varying vec3 pt;void main(){pt=position;gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);}`,fragmentShader:Co+`
 varying vec3 pt;uniform sampler2D reflection;uniform mat4 projection;uniform float time;uniform vec3 light;
 void main(){
  float dist=distance(cameraPosition,pt);
  vec3 up=normalize(vec3(0.,500.,0.)-vec3(0.,pt.yz)),tangent=cross(up,vec3(1.,0.,0.));
  vec2 uv=vec2(pt.x,atan(-pt.z,500.-pt.y)*500.);
  vec2 p=uv*vec2(.49,.97);
  vec2 q=vec2(n(p+time*.85)+n(.12*p+time*.29),n(p*2.34-time*.65)+n(.47*p+time*.38))-1.;
  vec4 w=projection*vec4(pt,1.);
  vec3 refl=texture2D(reflection,clamp(w.xy/w.w+.027*q,vec2(.004),vec2(.996))).rgb;
  vec3 v=normalize(cameraPosition-pt),N=normalize(up+.115*q.x*vec3(1.,0.,0.)+.136*q.y*tangent);
  float g=clamp(dot(reflect(-v,N),light),0.,1.);
  float f=pow(clamp(1.-dot(v,N),0.,1.),2.5);
  vec3 aqua=mix(vec3(.012,.133,.182),vec3(.022,.37,.29),n(uv*.037));
  vec3 col=mix(aqua,refl,.26+.56*f);
  col+=vec3(3.,2.,1.)*(pow(g,380.)+.06*pow(g,18.));
  col=mix(col,vec3(.53,.72,.76),smoothstep(115.,460.,dist));
  gl_FragColor=vec4(col,1.);
 }`}),e.castShadow=!1;let o=0;return e.onBeforeRender=(a,c,l)=>{e.visible&&(e.visible=!1,n.onBeforeRender(a,c,l),s.copy(n.material.uniforms.textureMatrix.value).multiply(new Ce().copy(n.matrixWorld).invert()),e.visible=!0)},(a,c)=>{o=a+26;let l=Math.min(Math.abs(nh(a,0)),Math.abs(nh(a,5)),Math.abs(nh(a,7)));e.visible=!0,n.position.copy(za(0,o,0)),n.rotation.x=-Io/2+o/Bn,n.updateMatrixWorld(),r.value.copy(c)}}function rg(){let i=new tn,e=new ct(63,1,.34,4800),t=gi.garden;i.add(t);let n={value:0},s={value:0};dM(i,n,s),Zm(i,t,n,s),i.fog=new ts(8031904,.00143);let r=Sr(590,Lt(-1,.29,-.42)),o=Ro(2500);i.add(r,o);let a=new Ht(16768940,6.65);a.castShadow=!0,a.shadow.autoUpdate=!1,a.shadow.mapSize.set(2048,2048),Object.assign(a.shadow.camera,{left:-226,right:226,top:175,bottom:-180,near:1,far:860}),a.shadow.camera.updateProjectionMatrix(),a.shadow.normalBias=.08,a.shadow.bias=-122e-6;let c=new Fn(12509183,15504759,.74);i.add(a,a.target,c);let l=new Ht(16766876,.91);i.add(l,l.target);let u=fM(i),h=pM(i),d=mM(i,t.getObjectByName("Lagoon"),n);for(let v of["Living_soils","Arboretum","Grain"]){let m=t.getObjectByName(v);m&&(m.material.onBeforeCompile=p=>{p.uniforms.vegetation={value:Oi()},p.vertexShader=`varying vec3 acre;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
acre=position;`),p.fragmentShader=`uniform sampler2D vegetation;varying vec3 acre;
`+p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    vec2 p=vec2(acre.x,500.*atan(-acre.z,500.-acre.y))+.38*acre.y;
    vec2 grain=texture2D(vegetation,p*.028).rg;
    float leaves=texture2D(vegetation,p*.057).b;
    if(${v==="Arboretum"?"true":"false"}&&grain.y+.7*leaves<.46)discard;
    float stain=texture2D(vegetation,p*.0014).r;
    diffuseColor.rgb*=.32+.71*grain.r+.45*stain+.21*(leaves-.5);
    diffuseColor.rgb+=vec3(.138,.078,.016)*pow(grain.g,4.)*grain.x;
   `)})}let f=Lt(),g=NaN;return{scene:i,camera:e,update(v,m,p,x,y){let M=x==="explore";n.value=v;let w=it(v/18),S=M?y.walk:-105+430*w,A=S/Bn;s.value=A;let R=En(A*4+.6),_=M?59+24*R+10*En(A*7)-49*Ar(S,0,130):89-64*Math.sin(w*Io*.97)**2,b=M?y.lift:0,C=Math.max(13,39*Ar(S,1.26,64),39*Ar(S,2.56,64),39*Ar(S,5.18,64),39*Ar(S,7.62,64),15+10*Ar(S,6,170)),D=Math.min(110,Math.max(C,_+b)),U=M?8*En(A*3)+y.slide:-8+17*vi(w*5.3),O=M?y.e:.035+.148*En(Io*w*1.73)-.105*vi(w*Io*2)+.05*p,G=M?y.a:-.4+.64*En(w*Io*.53)+.09*m,k=Lt(-En(G)*vi(O),En(O),-vi(G)*vi(O)).applyAxisAngle(Wd,A);e.position.copy(za(U,S,D)),e.up.copy(th(S)),e.lookAt(k.add(e.position)),r.position.copy(Lt(1800,830,-2550).applyAxisAngle(Wd,A+.06*En(.125*v))).add(e.position),r.rotation.y=.6+v*19e-5,o.position.copy(e.position),o.rotation.x=A+.121*En(.1*v),e.rotateZ(.094*vi(2.8*A));let Y=f.copy(sg).applyAxisAngle(Wd,A);c.position.copy(th(S)),l.position.copy(th(S)).add(Lt(-1,0,0)),(!Number.isFinite(g)||Math.abs(g-S)>1.2)&&(g=S,a.target.position.copy(za(0,S+60,19)),a.position.copy(a.target.position).addScaledVector(Y,412),a.shadow.needsUpdate=!0),d(S,Y),u(v),h(v)}}}function og(i,e,t){let n=new tn,s=new ls(-1,1,1,-1,0,1),r=Array.from({length:5},()=>new en(1,1,{depthBuffer:!1,type:gn})),o=new Ie;e.depthTexture=new lr(e.width,e.height,Ni);let a={zMap:{value:e.depthTexture},clipInfo:{value:new je},ambient:{value:0},first:{value:e.texture},second:{value:t.texture},source:{value:null},stepSize:{value:o},exposure:{value:1},mixing:{value:0},isFirst:{value:0},clock:{value:0}};r.forEach((d,f)=>a["m"+f]={value:d.texture});let c=d=>new Ke({uniforms:a,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D first,second,source,m0,m1,m2,m3,m4;
   uniform vec2 stepSize;uniform float mixing,isFirst,clock,exposure;
   vec3 plate(vec2 p){
    vec3 a=texture2D(first,p).rgb;
    return mixing>0.?mix(a,texture2D(second,p).rgb,mixing):a;
   }`+d}),l=c(`
   vec3 readTap(vec2 o){
    vec2 p=v+o*stepSize;
    if(isFirst<.5)return texture2D(source,p).rgb;
    vec3 rgb=min(vec3(13.),plate(p));
    return rgb*smoothstep(.29,1.62,max(max(rgb.x,rgb.y),rgb.z));
   }
   void main(){
    vec3 g=(readTap(vec2(1.,1.))+readTap(vec2(-1.,1.))+readTap(vec2(1.,-1.))+readTap(vec2(-1.,-1.)))*.16;
    g+=readTap(vec2(0.))*.36;
    gl_FragColor=vec4(g,1.);
   }`),u=c(`
  uniform sampler2D zMap;
  uniform vec4 clipInfo;
  uniform float ambient;
  vec3 at(vec2 p){
   float d=texture2D(zMap,p).x;
   float z=clipInfo.x/(1.-d*(1.-clipInfo.x/clipInfo.y));
   return vec3((2.*p-1.)*clipInfo.zw,-1.)*z;
  }
  // Reconstruct the front surface from the shortest depth differences.
  // A small view-space hemisphere darkens contact points and sheltered gaps.
  float contact(vec2 texel){
   vec3 c=at(v);
   if(-c.z>min(clipInfo.y*.6,3500.*clipInfo.x))return 1.;
   vec2 u=vec2(texel.x,0.),w=vec2(0.,texel.y);
   vec3 l=c-at(v-u),r=at(v+u)-c,d=c-at(v-w),t=at(v+w)-c;
   vec3 normal=cross(abs(l.z)<abs(r.z)?l:r,abs(d.z)<abs(t.z)?d:t);
   normal/=max(length(normal),1.e-16);
   float unit=-2.*c.z*clipInfo.w*texel.y;
   float radius=clamp(.021/texel.y,11.,31.);
   float a=6.2831853*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
   vec2 dir=vec2(cos(a),sin(a));
   float shade=0.;
   for(int j=0;j<18;j++){
    float q=(float(j)+.6)/18.,k=1.2+q*q*radius;
    vec3 delta=at(v+round(k*dir)*texel)-c;
    float len2=dot(delta,delta);
    float range=unit*radius*1.62;
    float weight=1.-smoothstep(.02,1.,len2/(range*range));
    shade+=max(0.,(dot(delta,normal)-unit*.24)*inversesqrt(max(1.e-16,len2))-.065)*weight;
    dir=mat2(-.73737,-.67549,.67549,-.73737)*dir;
   }
   return 1.-min(.68,shade*.134);
  }
  vec3 wide(sampler2D m){
   vec2 p=1./vec2(textureSize(m,0));
   return .25*(texture2D(m,v+p*.5).rgb+texture2D(m,v-p*.5).rgb+texture2D(m,v+p*vec2(.5,-.5)).rgb+texture2D(m,v+p*vec2(-.5,.5)).rgb);
  }
  void main(){
   vec3 c=plate(v);
   if(ambient>.001)c*=mix(1.,contact(1./vec2(textureSize(zMap,0))),ambient);
   vec2 d=v-.5;
   vec3 bloom=texture2D(m0,v).rgb*.045+texture2D(m1,v).rgb*.052+wide(m2)*.06+wide(m3)*.079+wide(m4)*.12;
   c+=bloom*vec3(1.055,.965,.895);
   c*=1.05-.96*dot(d,d);
   c=max(vec3(0.),c*1.13-vec3(.0013));
   // Filmic shoulder. Keep the hue of the cool reflected light in the shadows.
   c=c*(1.+.17*c)/(1.+.92*c);
   float y=dot(c,vec3(.2126,.7152,.0722));
   c=mix(vec3(y),c,1.095);
   c+=vec3(.0007,.0011,.0021)*(1.-smoothstep(.01,.23,y));
   gl_FragColor=vec4(max(vec3(0.),c),1.);
   #include <colorspace_fragment>
   gl_FragColor.rgb*=smoothstep(0.,1.,exposure);
   gl_FragColor.rgb+=(fract(52.982*fract(dot(gl_FragCoord.xy+floor(24.*clock)*.64,vec2(.06711056,.00583715))))-.5)*.012;
  }`),h=new Ge(new Ot(2,2),l);return n.add(h),function(f,g,v=1){a.exposure.value=v;let m=e.opticalCamera;if(a.ambient.value=m?(e.contactStrength||0)*(1-f):0,m){let x=Math.tan(m.fov*Math.PI/360);a.clipInfo.value.set(m.near,m.far,x*m.aspect,x)}a.mixing.value=f,a.clock.value=g;let p=e;h.material=l;for(let x of r)x.setSize(Math.max(1,p.width>>1),Math.max(1,p.height>>1)),a.isFirst.value=+(p===e),a.source.value=p.texture,o.set(.91/p.width,.91/p.height),i.setRenderTarget(x),i.render(n,s),p=x;h.material=u,i.setRenderTarget(null),i.render(n,s)}}var Va=new L;function ni(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Va.copy(e),Va[n]=0,Va.normalize();let l=.5*o/(o+a),u=1-Va.angleTo(i)/c;return Math.sign(Va[t])===1?u*l:a/(o+a)+l+l*(1-u)}var Ha=class i extends Jn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new L,l=new L,u=new L(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=h.length/6,v=new L,m=.5/o;for(let p=0,x=0;p<h.length;p+=3,x+=2)switch(c.fromArray(h,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),h[p+0]=u.x*Math.sign(c.x)+l.x*r,h[p+1]=u.y*Math.sign(c.y)+l.y*r,h[p+2]=u.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:v.set(1,0,0),f[x+0]=ni(v,l,"z","y",r,n),f[x+1]=1-ni(v,l,"y","z",r,t);break;case 1:v.set(-1,0,0),f[x+0]=1-ni(v,l,"z","y",r,n),f[x+1]=1-ni(v,l,"y","z",r,t);break;case 2:v.set(0,1,0),f[x+0]=1-ni(v,l,"x","z",r,e),f[x+1]=ni(v,l,"z","x",r,n);break;case 3:v.set(0,-1,0),f[x+0]=1-ni(v,l,"x","z",r,e),f[x+1]=1-ni(v,l,"z","x",r,n);break;case 4:v.set(0,0,1),f[x+0]=1-ni(v,l,"x","y",r,e),f[x+1]=1-ni(v,l,"y","x",r,t);break;case 5:v.set(0,0,-1),f[x+0]=ni(v,l,"x","y",r,e),f[x+1]=1-ni(v,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var kn=Math.PI*2,qd=i=>Math.max(0,Math.min(1,i)),ih=i=>{let e=qd(i);return e*e*(3-2*e)};function ms(i,e,t,n=0,s=0,r=0){let o=new Ge(e,t);return o.position.set(n,s,r),i.add(o),o}function sh(i,e=0,t=0,n=0){let s=new Ft;return s.position.set(e,t,n),i.add(s),s}var vn=(i,e=3355443,t=42,n={})=>new rs({color:i,specular:e,shininess:t,...n}),Yd=i=>new zt({color:i}),gM=(i,e,t=i,n=48)=>new ss(i,t,e,n).rotateX(Math.PI/2);function ag(i){let e=new Map,t=new mt;function n(r,o,a,c,l,u=1,h=1,d=1,f=0,g=0,v=0){e.has(o)||e.set(o,new Map);let m=e.get(o);m.has(r)||m.set(r,[]),t.position.set(a,c,l),t.rotation.set(g,v,f,"ZXY"),t.scale.set(u,h,d),t.updateMatrix(),m.get(r).push(t.matrix.clone())}function s(){e.forEach((r,o)=>r.forEach((a,c)=>{let l=new mn(c,o,a.length);a.forEach((u,h)=>l.setMatrixAt(h,u)),i.add(l)})),e.clear()}return{add:n,flush:s}}function Do(i,e,t,n=!1,s=!1){let r=[],o=[],a=[];for(let l=0;l<=i;l++)for(let u=0;u<=(s?e-1:e);u++){if(r.push(...t(l/i,u/e)),a.push(l/i,u/e),l>=i||u>=e)continue;let h=l*(s?e:e+1)+u,d=s&&u===e-1?h-u:h+1,f=h+(s?e:e+1),g=f+d-h;o.push(...n?[h,d,f,f,d,g]:[h,f,d,f,g,d])}let c=new st;return c.setAttribute("position",new ke(r,3)),c.setAttribute("uv",new ke(a,2)),c.setIndex(o),c.computeVertexNormals(),c}function vM(){return new Ke({transparent:!0,depthWrite:!1,blending:Qn,uniforms:{time:{value:0},power:{value:1}},vertexShader:`
      varying vec2 v;
      varying vec3 axis,eye;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        eye=-p.xyz;axis=normalMatrix*normal;v=uv;
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      varying vec2 v;
      varying vec3 axis,eye;
      uniform float time,power;
      void main(){
        // Clamp interpolants on partially covered samples at the open rim.
        // Fractional powers of a negative value poison the bloom pyramid.
        float z=1.-clamp(v.y,0.,1.);
        float lambert=clamp(dot(normalize(axis),normalize(eye)),0.,1.);
        float axial=65.*z-22.*z*z;
        float lanes=6.2831853*v.x;
        float jet=sin(12.*lanes+time*2.+5.*z)*cos(9.*lanes-time*3.);
        float haze=.47*sin(111.*z-time*24.+jet)+.31*sin(241.*z-time*32.+2.*jet);
        float swell=.5+.5*cos(axial+.17*haze);
        float ripple=sin(301.59289*v.x+time*4.)*.031+sin(150.79645*v.x-time*8.)*.041;
        float radiant=pow(1.-z,3.48)*(.82+.55*swell+ripple+.17*haze+.06*jet);
        float facing=.02+1.72*pow(lambert,2.1);
        vec3 color=mix(vec3(.048,.191,.986),vec3(.67,1.12,1.74),exp(-6.*z));
        color+=vec3(3.47,2.03,.794)*exp(-27.*z);
        gl_FragColor=vec4(color,radiant*facing*power);
        #include <colorspace_fragment>
      }`})}function cg(){let i=gi.halcyon,e=sh(i),t=vM(),n=Yd(new fe(3.45,3.78,4.2));n.transparent=!0,n.depthWrite=!1;for(let s of[-1,1]){let r=sh(e,s*2.46,0,21);ms(r,new Ma(1.76,48),n,0,0,.01);for(let o of[1,.54]){let a=new ss(1.76*o,6.1*o,37*o,48,1,!0).rotateX(-Math.PI/2);ms(r,a,t,0,0,18.5*o)}}return i.userData.exhaust=e,i.userData.update=(s,r=1)=>{e.visible=r>.002,n.opacity=ih(r*1.27),t.uniforms.time.value=s,t.uniforms.power.value=r;for(let o of e.children)o.scale.z=(.02+.98*r)*(.993+.007*Math.sin(17*s))},i}var xM=`
uniform float startU;
uniform float track;
varying vec2 st;
varying float dist;

attribute float radius;
const float K=9.80665/(852.*852.);
float curve(float u){return K*(5.02413634-1.97586366*cos(6.2831853*clamp(u,0.,1.)));}
void main(){
  float d=position.z-track;
  // Simpson integration of the local curvature. Tangent and normal are
  // evaluated in the vehicle's co-moving frame. Straighten in the pylon.
  float h=min(d,18000.*(1.-startU));
  float k0=curve(startU),km=curve(startU+h/36000.),k1=curve(startU+h/18000.);
  float angle=(k0+4.*km+k1)*h/6.;
  float cy=(k0+2.*km)*h*h/6.+sin(angle)*(d-h);
  float cz=d-h*angle*angle/6.-(d-h)*(1.-cos(angle));
  float a=position.x;
  vec3 p=vec3(cos(a)*radius,cy+sin(a)*radius*cos(angle),-cz+sin(a)*radius*sin(angle));
  st=vec2(a,position.z);
  dist=d;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`,_M=`
varying vec2 st;
varying float dist;
uniform float trackOffset;
uniform float startU;
const vec3 amber=vec3(1.,.563,.224);
const vec3 ivory=vec3(1.,.84,.57);
const vec3 blue=vec3(.246,.493,1.);

float glint(float d,float r){return exp2(-abs(d)*r);}
float line(float d,float w,float a){return (1.-smoothstep(w-a,w+a,abs(d)))*min(1.,w/a);}
void main(){
  float a=st.x;
  float z=st.y+trackOffset;
  float d=max(dist,0.);
  float az=fwidth(st.y);
  float x=a*16.;
  float ax=max(.012,fwidth(x));
  float arc=sin(a);
  float foot=clamp(.5-.5*arc,0.,1.);
  float zenith=1.-foot;
  float warm=smoothstep(.33,1.,startU);
  float bays=abs(sin(a*6.-1.5707963))*2.6667;
  float rails=abs(cos(a*2.))*8.;
  float gold=abs(sin(a-.5*3.14159265))*16.;
  float horizon=abs(arc)*16.;
  float course=abs(cos(2.*a)*.5+.22)*16.;
  // Slow light fields on the polished tube reveal the passing induction bays.
  float reflection=.5+.5*cos(z*.00137+arc*1.55);
  float wave=.5+.5*cos(z*.003+sin(a*3.)*.65);
  float indirect=.32+.63*reflection+.38*wave;
  float station=abs(mod(z+251.,502.)-251.);
  float slit=abs(mod(z+50.2,100.4)-50.2);
  float bevel=smoothstep(37.,246.,d);
  float ribs=cos(z*.07854);
  float blocks=cos(z*.015708);
  float etch=sin(a*182.0)*sin(a*432.);
  float satin=pow(abs(cos(6.*a-18.)),6.);
  vec3 nickel=mix(vec3(.010,.021,.043),vec3(.064,.106,.163),zenith);
  vec3 rgb=(.35+.48*satin+.42*indirect+.09*etch)*nickel;
  rgb*=.59+.098*blocks+.028*ribs;
  rgb*=1.-.87*line(bays,.55,ax);
  rgb*=1.-.61*glint(rails,1.13);
  rgb+=blue*glint(bays-.85,5.)*.036;
  rgb+=ivory*glint(bays-.59,16.)*(.054+.088*satin);
  // The passing coils are plated with a warmer finish at their front lips.
  rgb*=1.-(.03+.75*bevel)*glint(slit, .077);
  rgb+=mix(blue,ivory,warm)*glint(slit-7.5,.29)*(.002+.19*bevel)*indirect;
  rgb*=1.-bevel*.78*line(slit,3.,1.5+az);
  rgb+=bevel*ivory*.16*line(slit-4.,.97,1.+az);
  float band=glint(station,.031);
  rgb+=mix(blue,amber,warm)*.089*band*(.2+.8*bevel);
  rgb+=ivory*line(station-5.,2.6,6.2+az)*(.643+.16*arc)*bevel;
  float cap=glint(abs(cos(6.*a+.21))+.1,6.);
  rgb+=ivory*.31*line(bays-.79,.015,ax)*(.14+.78*wave);
  rgb+=ivory*.23*cap*band;
  rgb+=vec3(.49,.77,1.)*glint(bays-.98,1.54)*.18*wave;
  rgb*=1.-.63*line(bays-.936,.069,ax);
  rgb+=amber*.29*line(bays-1.02,.014,ax)*(.72+.26*blocks);
  rgb+=ivory*line(bays-1.12,.054,ax)*.046;
  // Inlaid longitudinal paths and their broad glancing reflections.
  rgb+=vec3(.72,.865,1.)*(.025+.043*indirect)*glint(rails-1.,1.16);
  rgb+=blue*(.15+.13*wave)*glint(rails,2.);
  rgb+=vec3(.633,.84,1.)*line(rails,.128,ax)*(.98+.87*wave);
  rgb+=ivory*line(rails-.47,.019,ax)*.53;
  rgb+=amber*glint(horizon,1.73)*indirect*.46;
  rgb+=ivory*line(horizon,.079,ax)*1.75;
  rgb+=ivory*line(horizon-.485,.031,ax)*.51;
  rgb+=amber*glint(course,1.2)*.087*reflection;
  rgb+=ivory*line(course,.032,ax)*.57;
  rgb+=ivory*glint(gold,1.32)*indirect*.089;
  rgb+=ivory*line(gold,.07,ax)*(.7+.42*reflection);
  // Reflected daylight closes gently around the vanishing point.
  vec3 scatter=mix(vec3(.26,.49,.88),vec3(.98,.65,.32),warm);
  float depth=d*(.0011+warm*.00245);
  rgb=mix(rgb,scatter*.55,1.-exp(-depth*depth));
  rgb+=mix(vec3(.82,.92,1.),ivory,warm)*3.8*smoothstep(.52,2.2,depth);
  rgb+=ivory*depth*.041;
  gl_FragColor=vec4(rgb,1.);
  #include <colorspace_fragment>
}`;function lg(){let i=new tn,e=new ct(44,1,.08,2700);i.background=new fe(5,4.4,3.9);let t=112,n=[],s=[],r=[];for(let l=0;l<=220;l++)for(let u=0;u<=t;u++){let h=(l-2)*12;if(n.push(u/t*kn,0,h),s.push(16.02),l>0&&u>0){let d=l*(t+1)+u,f=d-1,g=d-t-1,v=g-1;r.push(v,g,f,f,g,d)}}let o=new st;o.setAttribute("position",new ke(n,3)),o.setAttribute("radius",new ke(s,1)),o.setIndex(r);let a={startU:{value:0},track:{value:0},trackOffset:{value:0}},c=ms(i,o,new Ke({side:Et,uniforms:a,vertexShader:xM,fragmentShader:_M}));return c.frustumCulled=!1,{scene:i,camera:e,update(l,u=0,h=0){let d=qd(l/17),f=18e3*d;a.startU.value=d,a.track.value=f%12,a.trackOffset.value=f-f%12;let g=Math.sin(Math.PI*d),v=g*Math.sin(4.61*d);e.fov=49-30*g,e.position.set(1.89*v+.25*u,1.28-3.37*g+h*.27,0),e.lookAt(.34*v+u*4,2.49+1.26*g+h*3.2,-103),e.rotateZ(.251*v+u*.021)}}}function yM(){let i=vn(594199,4343892,108);return i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 ref=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
      float strip=abs(abs(ref.x)-ref.y*.48);
      float lamp=(1.-smoothstep(.011,.045,strip))*smoothstep(.02,.17,ref.y);
      float glass=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);
      outgoingLight+=vec3(.052,.093,.146)*max(0.,ref.y)+vec3(.042,.079,.117)*glass;
      outgoingLight+=vec3(2.65,2.1,1.7)*lamp*max(0.,ref.y);
      outgoingLight+=vec3(.48,.19,.07)*exp(-abs(ref.y)*18.);
      #include <opaque_fragment>
    `)},i}function MM(i){let e=sh(i),t=ag(e),n=new Ha(1,1,1,1,.163),s=new Vt(1,16,10),r=new Vt(1,32,18),o=vn(15328987,6448235,74),a=vn(16446169,6845824,54),c=vn(725273,2171434),l=vn(8881541,11444888,80),u=vn(1385526,526863,10),h=vn(14330734,14982751,57),d=vn(12106423,1513753,11),f=yM(),g=Yd(16773065),v=gM(1,1,1,20);function m(_,...b){t.add(n,_,...b)}function p(_,b,C,D,U,O,G,k=0){t.add(s,_,b,C,D,U,O,G,0,k)}let x=(_,b)=>Math.sign(_)*Math.pow(Math.abs(_),b);function y(_,b,C,D=6){let U=Do(D,92,(O,G)=>{let k=_+(b-_)*O,Y=Math.cos(kn*G),V=ih((Y+.07)/.75),ne=x(Math.sin(kn*G),.57),le=x(Y,.52),ye=.86+.15*Math.sin(1.89*k),He=.09*(1-k)**3,ot=(.38+.079*V+.036*(1-Y*Y))*ye;return[ne*ot,-.141+(.4+.25*V-.052*ne**2)*k,(1.063-He)*le]},!1,!0);C.side=Et,t.add(U,C,0,0,0)}y(0,.725,o,8),y(.725,.755,h,1),y(.755,.95,u,3),y(.95,.967,g,1),y(.967,1,h,1);let M=Do(7,92,(_,b)=>{let C=Math.cos(kn*b),D=x(Math.sin(kn*b),.57),U=.38+.079*ih((C+.07)/.75)+.036*(1-C*C),O=Math.cos(.25*kn*_);return[.86*U*D*O,-.141-.066*Math.sin(.25*kn*_),.973*x(C,.52)*O]},!1,!0);t.add(M,o,0,0,0),m(o,0,-.051,0,.594,.181,1.818),m(u,0,.086,0,.686,.186,1.818),m(u,0,.184,.7,.53,.149,.39),m(u,0,.18,.879,.308,.286,.086);for(let _ of[-1,1]){m(u,.306*_,.135,.251,.072,.157,1.128),m(u,.299*_,.218,.686,.092,.228,.409),m(l,.335*_,.218,-.012,.05,.047,.44),t.add(v,h,.384*_,-.043,0,.117,.117,.052,0,0,Math.PI/2),t.add(v,c,.411*_,-.043,0,.088,.088,.025,0,0,Math.PI/2),t.add(v,l,.421*_,-.043,0,.079,.079,.014,0,0,Math.PI/2),p(d,.113*_,.281,-.22,.118,.125,.272,-.19),p(d,.113*_,.273,-.61,.095,.102,.254,.207),p(c,.113*_,.321,-.433,.109,.108,.117),m(h,.113*_,.342,-.68,.133,.012,.025),m(c,.113*_,.31,-.865,.18,.278,.177),m(o,.113*_,.312,-.946,.174,.268,.033),m(l,.113*_,.4,-.819,.15,.025,.056),p(d,.251*_,.3,.357,.086,.109,.182),p(d,.251*_,.3,.103,.079,.09,.154,-.11),p(a,.257*_,.29,.439,.097,.117,.106),m(u,.257*_,.394,.439,.09,.015,.074),m(h,.257*_,.404,.439,.051,.011,.025),m(l,.257*_,.296,-.014,.146,.147,.042),p(u,.265*_,.299,-.096,.074,.057,.103);for(let b=0;b<4;b++)m(c,.22*_+b*.029*_,.3,-.157,.025,.064,.089,0,.36);m(c,.103*_,.449,.293,.057,.033,.45,0,-.1,.229*_),m(l,.116*_,.479,.343,.064,.019,.064,0,-.1,.229*_),m(h,.116*_,.489,.347,.049,.011,.026,0,-.1,.229*_),m(c,.128*_,.399,.075,.276,.042,.059,0,0,_*.13),m(u,.121*_,.43,.51,.074,.092,.12),t.add(v,c,.158*_,.394,.703,.081,.081,.05,0,0,Math.PI/2),t.add(v,l,.177*_,.394,.703,.066,.066,.035,0,0,Math.PI/2),t.add(v,a,.19*_,.394,.703,.051,.051,.02,0,0,Math.PI/2),m(g,.201*_,.391,.703,.004,.02,.045)}m(d,0,.307,.281,.409,.244,.55),p(d,0,.298,.009,.219,.105,.134),m(c,0,.361,.535,.298,.172,.078),t.add(r,a,0,.391,.723,.184,.19,.2),t.add(new Vt(1,32,14,0,kn,0,1.484),c,0,.391,.723,.191,.199,.209,0,-.22),t.add(new Vt(1,32,14,0,kn,0,1.403),f,0,.391,.723,.194,.201,.211,0,-.22),m(c,0,.349,.916,.112,.048,.016),m(l,0,.351,.929,.096,.032,.01),t.add(v,l,0,.425,.074,.064,.064,.049,0,Math.PI/2),t.add(v,h,0,.457,.074,.043,.043,.026,0,Math.PI/2),m(c,0,.439,.261,.105,.029,.112),m(l,0,.457,.26,.072,.019,.079),m(g,0,.468,.27,.055,.005,.014),t.flush();let w=[];for(let _ of[...e.children]){let b=new mn(_.geometry,_.material,_.count*12);b.frustumCulled=!1,b.instanceMatrix.setUsage(Gu);let C=Array.from({length:_.count},(D,U)=>{let O=new Ce;return _.getMatrixAt(U,O),O});e.remove(_),e.add(b),w.push({inst:b,poses:C})}let S=new Ce,A=new Ce,R=-10;return function(b){if(!(Math.abs(R-b)<15e-5)){R=b;for(let C=0;C<12;C++){S.makeRotationX(-b),S.setPosition((C%2?1:-1)*1.08,.568,5.725-2.29*Math.floor(C/2));for(let{inst:D,poses:U}of w)for(let O=0;O<U.length;O++)D.setMatrixAt(C*U.length+O,A.multiplyMatrices(S,U[O]))}for(let{inst:C}of w)C.instanceMatrix.needsUpdate=!0}}}function bM(i,e,t){let n={travel:e,sun:t},s=`
  varying vec3 P;
  void main(){P=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;function r(x){return new Ke({uniforms:n,side:Et,vertexShader:s,fragmentShader:`
      varying vec3 P;
      uniform float travel,sun;
      const vec3 dawn=vec3(1.,.53,.177);
      const vec3 day=vec3(.235,.563,1.);
      const vec3 honey=vec3(1.,.81,.483);
      float light(float d,float w){return exp(-abs(d)*w);}
      float line(float d,float w){
        float aa=max(.00045,fwidth(d));
        return (1.-smoothstep(w-aa,w+aa,abs(d)))*min(1.,w/aa);
      }
      void main(){
        float x=abs(P.x),y=P.y,z=P.z;
        float phase=mod(z,2.29)-1.145;
        float v=abs(phase);
        float rib=1.145-v;
        float wave=.5+.5*sin(3.3*travel-z*1.23+P.x);
        vec3 ray=normalize(P-cameraPosition);
        vec3 col=vec3(0.);
        ${x}
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`})}let o=r(`
    float theta=atan(y-1.29,x);
    float high=smoothstep(.33,3.51,y);
    float side=sign(P.x);
    float panel=cos(phase*2.74375);
    float lateral=.31+.69*smoothstep(-1.94,2.56,P.x);
    vec3 material=mix(vec3(.012,.026,.052),vec3(.094,.128,.153),high);
    material*=.79+.14*panel+.085*cos(theta*32.);
    material*=.26+.74*smoothstep(.084,.31,rib);
    col=material*.55;
    // Continuous luminous keystone high in the vaulted ceiling.
    float roof=smoothstep(2.2,3.4,y);
    col+=day*light(x-.15,1.64)*roof*.115;
    col+=honey*light(x-.147,7.)*roof*.24;
    col+=vec3(2.16,1.83,1.31)*line(x-.109,.028)*roof;
    col+=day*line(x-.39,.0025)*roof*.28;
    col+=honey*line(x-.56,.003)*roof*.29;
    col+=dawn*light(theta-.59,4.)*lateral*.16;
    // Each window is a long oval with a double champagne surround.
    float port=length(vec2((phase-.026)*1.28,(y-1.467)*2.64));
    float zone=1.-smoothstep(.83,.91,port);
    col*=1.-.64*light(port-1.02,2.2);
    col+=honey*(.059+.26*panel)*light(port-.999,44.);
    col+=honey*.62*line(port-.958,.009);
    vec3 glass=vec3(.002,.007,.021)+day*.049*light(y-1.259,9.);
    float h=ray.y-.057-.03*side;
    float pass=.81+.19*sin(travel*5.72-3.8*z);
    glass+=dawn*1.69*light(h,19.)*pass;
    glass+=day*.31*light(h+.228,15.)*pass;
    glass+=honey*2.4*line(h,.012)*pass;
    glass+=honey*.72*light(h-.059,77.)*pass;
    col=mix(col,glass,zone);
    float rail=abs(theta-.356);
    col+=dawn*light(rail,9.)*(.072+.082*wave);
    col+=honey*line(rail,.002)*1.28;
    col+=dawn*light(y-.341,4.)*.077;
    col+=honey*line(y-.324,.011)*1.08;
    col+=day*light(theta-.94,4.)*.083;
    col+=day*line(theta-.954,.0017)*.39;
    col+=dawn*sun*light(z+8.,.68)*.52;
  `),a=r(`
    float rim=abs(x-.404);
    float glimmer=light(x,2.)*light(z+8.,.177);
    col=vec3(.011,.019,.028)*(.91+.09*cos(phase*2.74375));
    col*=1.-.89*light(x-1.08,2.3);
    col+=honey*glimmer*sun*(.4+.12*wave);
    col+=dawn*light(rim,11.)*.067;
    col+=honey*line(rim,.005)*.82;
    col+=honey*line(rim-.029,.001)*.32;
    col+=day*light(x-.25,14.)*.036;
    col+=day*.044*light(abs(phase)-.51,3.2)*light(x-.66,8.);
    col+=dawn*.24*light(abs(phase)-1.,9.)*light(x-.69,5.);
    col+=honey*.021*light(rib,28.);
    float base=length(max(vec2(0.),abs(vec2(x-1.08,phase))-vec2(.228,.299)));
    col*=.068+.932*smoothstep(0.,.39,base);
    col*=1.-.84*light(x-1.08,2.4);
    col+=dawn*.138*light(base-.082,61.);
    col+=dawn*.389*line(base-.06,.003);
    col*=1.-.49*smoothstep(.75,1.78,x);
  `),c=r(`
    float rad=length(vec2(x,y-1.307));
    float angle=atan(y-1.307,x);
    float shade=.4+.38*sin(angle)+.21*cos(6.*angle);
    col=vec3(.021,.037,.066)*(.72+shade);
    col+=dawn*sun*light(rad-.86,1.87)*.63;
    col+=day*light(rad-1.276,5.4)*.14;
    col*=1.-.89*line(rad-.785,.083);
    col+=honey*line(rad-.844,.006)*2.1;
    col+=honey*line(rad-1.096,.003)*1.45;
    col+=honey*line(rad-1.106,.002)*.41;
    col+=honey*line(rad-1.405,.002)*.37;
    float spokes=pow(abs(cos(73.*angle)),16.);
    col+=honey*.31*spokes*line(rad-.996,.009);
    col+=honey*.64*pow(abs(cos(12.*angle)),36.)*line(rad-.987,.014);
    col+=honey*.14*light(rad-.986,33.);
    col*=.52+.48*light(rad-.8,1.71);
    col+=honey*line(rad-.756,.019)*2.46;
    col+=day*line(rad-1.543,.012)*.29;
    float r=rad/.738;
    if(r<1.){
      float horizontal=y-1.292;
      vec3 sky=day*vec3(.96,.68,.62)*(.39+.34*horizontal);
      sky+=dawn*light(horizontal,3.)*sun*1.83;
      sky+=honey*light(horizontal,23.)*sun*1.63;
      sky+=honey*light(rad,4.68)*sun*3.56;
      sky+=honey*(1.-smoothstep(.156,.175,r))*sun*5.46;
      sky+=day*.28*light(r-1.,12.);
      col=sky;
    }
  `),l=(x,y,M=1)=>[2.141*M*Math.cos(x),1.29+2.42*M*Math.sin(x),y];ms(i,Do(154,1,(x,y)=>l(x*kn,-8.11+16.9*y)),o),ms(i,Do(1,1,(x,y)=>[(x-.5)*4.4,-.354,-8.1+16.85*y]),a),ms(i,Do(1,1,(x,y)=>[(x-.5)*4.5,-.45+4.26*y,-8.02]),c);let u=vn(9140064,14860940,59),h=vn(15123333,15976855,88),d=sh(i,0,1.307,-8.018);ms(d,new ur(.818,.014,10,120),h),ms(d,new ur(.781,.022,10,120),u),ms(d,new ur(1.154,.008,10,120),h);let f=ag(i);function g(x,y,M,w){let S=Do(140,10,(A,R)=>{let _=kn*A,b=R*kn,C=.84+.17*Math.sin(_);return l(_,x+C*Math.cos(b)*y,.969+M/2.2+C*Math.sin(b)*y*.6)});w.side=Et;for(let A=-3;A<=3;A++)f.add(S,w,0,0,A*2.29)}g(-.043,.095,.014,vn(11383990,8493474,37)),g(.017,.043,-.042,vn(3159356,12758164,67)),g(.035,.007,-.087,Yd(new fe(.88,.556,.279))),g(.062,.026,-.033,vn(16380646,13803875,73));let v=vn(1516341,4473924,62),m=vn(14987371,9927506,75),p=new Ha(1,1,1,2,.21);for(let x=0;x<6;x++)for(let y of[-1,1]){let M=5.725-x*2.29;f.add(p,v,1.08*y,-.12,M,.529,.51,.706),f.add(p,m,1.08*y,.093,M,.544,.022,.68),f.add(p,v,1.08*y,.259,M,.438,.416,.527)}f.flush()}function SM(i){let e=new Set;i.traverse(t=>{let n=t.material;if(!n?.isMeshPhongMaterial||e.has(n))return;e.add(n);let s=n.onBeforeCompile,r=n.customProgramCacheKey();n.customProgramCacheKey=()=>r+"-pearl",n.onBeforeCompile=(o,a)=>{s.call(n,o,a),o.fragmentShader=o.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 q=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
        vec2 p=vec2(abs(q.x),q.y);
        float phase=mod(q.z,2.29)-1.145;
        float shade=1.-.677*exp(-abs(p.y+.36)*3.);
        if(p.x>.531&&p.x<1.645&&p.y<1.38){
          float dx=abs(p.x-1.08);
          float dz=phase*.307;
          float occl=abs(p.y-.66-dz);
          float helmet=length(vec3(dx,p.y-.98-dz,phase-.59));
          shade*=.53+.47*smoothstep(.063,.26,occl);
          shade*=.48+.52*smoothstep(.157,.298,helmet);
          shade*=.57+.43*smoothstep(.012,.124,abs(dx-.329));
        }
        outgoingLight*=shade;
        vec3 incident=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
        float housing=exp(-abs(incident.y-.119)*14.);
        float ceiling=exp(-abs(abs(incident.x)-.067)*31.)*max(0.,incident.y);
        outgoingLight+=vec3(.69,.398,.166)*housing*.13+vec3(.12,.17,.23)*ceiling;
        #include <opaque_fragment>
      `)}})}function TM(i){let e=10661,t=()=>(e=e*16807%2147483647)/2147483647,n=new st,s={value:0},r=[];for(let a=0;a<318;a++)r.push((t()-.5)*3.33,t()*2.65+.297,11.8*t()-7.89);n.setAttribute("position",new ke(r,3));let o=new $n(n,new Ke({transparent:!0,depthWrite:!1,blending:Qn,uniforms:{time:s},vertexShader:`
      uniform float time;
      varying float light;
      void main(){
        vec3 p=position+vec3(.07*cos(time*.27+position.z*5.),-.024*time,.026*time);
        vec4 eye=modelViewMatrix*vec4(p,1.);
        float far=clamp(-eye.z*.22,0.,1.);
        light=.48*exp(-abs(p.z+7.)*.242)*smoothstep(.02,.54,far);
        light*=.49+.47*cos(p.y*23.+time*.2);
        gl_PointSize=1.+2.*(1.-far);
        gl_Position=projectionMatrix*eye;
      }`,fragmentShader:`
      varying float light;
      void main(){
        float d=length(gl_PointCoord-.5);
        gl_FragColor=vec4(1.,.73,.51,light*(1.-smoothstep(.034,.52,d)));
      }`}));return i.add(o),s}function hg(){let i=new tn,e=new ct(53,1,.027,40);i.background=new fe(198169);let t={value:0},n={value:.58},s=TM(i);bM(i,t,n);let r=MM(i);SM(i),i.add(new Fn(11785215,2301488,.379));let o=new Ht(16768175,1.93);o.position.set(-1.3,.83,-1.99),i.add(o);let a=new Ht(13363711,.77);a.position.set(-2,2.9,1.51),i.add(a);let c=new Ht(16760420,1.22);c.position.set(1.32,.14,-.345),i.add(c);let l=new Li(16764288,12.38,9);l.position.set(.06,1.3,-7.38),i.add(l);let u=new Li(16772038,2.85,5.33);return i.add(u),{scene:i,camera:e,update(h,d=0,f=0){let g=qd(h/14),v=852/(3*9.80665)*g,m=852*.5*v*g;r(Math.PI*.1*(1-ih((v-26.96)/2))),s.value=h,t.value=m/857,n.value=.43+.79*g,u.position.set(1.58*Math.cos(3.51*g),1.57,7-13*g),o.intensity=1.39+.87*g,c.intensity=.94+.47*Math.sin(2.53*t.value);let p=Math.sin(Math.PI*g)**2,x=Math.sin(kn*g),y=7.35-g*11.24;e.fov=46.32+8.4*p,e.position.set(.527*x+.088*d,1.737+.685*p-.427*g+f*.079,y),e.lookAt(-.966*x+.45*d,1.384-.94*p+f*.335,y-3.28),e.rotateZ(-.025*x+.011*d)}}}var Ds=i=>(i=it(i),i*i*(3-2*i)),Ga=6,ug=12.7,wM=14.5;function rh(i){let e=Yo(47+i),t=it(e.b/sc),n=Math.PI,s=Math.atan2(e.side,e.vy),r=it((i-Ga)/(ug-Ga)),o=(e.vy*(Mn.side-e.side)/Mn.tau+9.80665*e.side)/(e.vy*e.vy+e.side*e.side)*Pf/Ga,a=(Math.PI/2-s)*(1-Ds(r))-o*(ug-Ga)*r*(1-r)**2,c=Ds((i-Ga)/.3)*(1-Ds((i-wM+.12)/.12)),l=e.bankAlt/1e3+(200-e.bankAlt/1e3)*Ds(t),u=(Mn.side*e.bank-Mn.tau*e.side)/1e3+t*t*1270,h=Ds(i/6.7),d=Ds((i-6.7)/8.7),f=2.16+.12*h-1.14*d,g=.035+.041*h+.153*d-.084*Math.sin(Math.PI*d),v=110-22*h-16*Ds((i-7.95)/2.85)+45*Ds((i-10.9)/4.4),m=[0,-.55-1.65*h+2.2*d,-3.1*d];return{roll:n,pitch:a,thrust:c,altitude:l,travel:u,az:f,el:g,d:v,focus:m}}var B2=Math.PI*2;function AM(i){let e={noiseTex:{value:Oi()},height:{value:10},travel:{value:0},sunAngle:{value:.21},time:{value:0}},t=new Ge(new Vt(1,32,16),new Ke({uniforms:e,side:Bt,depthWrite:!1,vertexShader:"varying vec3 ray;void main(){ray=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}",fragmentShader:Co+`
  varying vec3 ray;
  uniform float height,travel,time,sunAngle;
  float layer(vec2 p,float h){
   float w=fbm(p*.077);
   p+=vec2(sin(w*9.),cos(5.*w))*1.47;
   float v=fbm(p*.78+fbm(p*1.15)*.49);
   return smoothstep(.36,.78,v*.72+.36*w+.28*(fbm(p*14.)-.5)-h);
  }
  void main(){
   vec3 r=normalize(ray);
   float R=6374.,k=6371.+height;
   float dh=sqrt(1.-R*R/(k*k)),a=r.y+dh;
   vec3 sun=normalize(vec3(-sin(sunAngle),-.049,-cos(sunAngle)));
   float lit=max(0.,dot(sun,r)),glow=pow(lit,18.);
   float scale=1.+height*.018;
   vec3 c=vec3(.0007,.0016,.005);
   if(a>0.){
    float d=a*scale;
    c+=vec3(.010,.097,.285)*exp(-d*11.)+vec3(.173,.41,.65)*exp(-d*42.);
    c+=vec3(.91,.34,.08)*exp(-d*166.);
    c+=vec3(.025,.065,.13)*exp(-height*.22)*max(0.,1.-r.y);
    vec2 sky=vec2(atan(r.z,r.x),asin(r.y))*410.;
    vec3 star=texture2D(noiseTex,(floor(sky)+.5)/256.).xyz;
    float point=1.-smoothstep(.0,.33,length(fract(sky)-.5));
    c+=vec3(.8,.9,1.)*smoothstep(.16,.68,d)*step(.994,star.x)*point*star.z;
   }else{
    float dist=-k*r.y-sqrt(max(0.,R*R-k*k*(1.-r.y*r.y)));
    vec2 p=(r.xz*dist-vec2(0.,travel))*.023;
    float terrain=fbm(.084*p+vec2(15.7,28.43));
    float land=smoothstep(.513,.521,terrain);
    vec3 sea=mix(vec3(.002,.037,.105),vec3(.01,.135,.165),smoothstep(.463,.522,terrain));
    vec3 ground=mix(sea,vec3(.028,.087,.072)*(.5+fbm(p*1.9)),land);
    vec3 norm=normalize(vec3(r.x*dist,k+r.y*dist,r.z*dist));
    float spec=pow(max(dot(reflect(-sun,norm),-r),.0),75.);
    ground+=vec3(1.,.68,.32)*spec*(1.-land);
    float cloud=layer(p,.051);
    float shadow=layer(p+.062,.058);
    float detail=fbm(p*5.8);
    vec3 cloudColor=mix(vec3(.061,.16,.32),vec3(1.24,1.09,.92),clamp(cloud-shadow+.25+detail*.68,.0,1.));
    float sunset=smoothstep(-.98,.24,dot(vec3(r.x,0.,r.z),sun)-.04);
    float back=clamp(pow(lit,5.)+.46*sunset,.0,1.);
    vec3 dusk=vec3(.058,.143,.289)+vec3(1.,.659,.312)*back*back;
    float road=abs(fbm(p*1.71)+.04*n(p*84.)-.47);
    float grid=step(.85,n(p*49.))*smoothstep(.47,.68,fbm(p*3.9));
    float network=(grid+.5*(1.-smoothstep(.0,.0055,road)))*land*step(.32,n(p*52.));
    c=mix(ground*(1.-shadow*.69)+vec3(1.9,.78,.21)*network*(1.-back),cloudColor,cloud)*dusk;
    c+=vec3(.88,.37,.18)*pow(lit,21.)*pow(max(0.,cloud-shadow),2.)*1.3;
    c=mix(c,vec3(.075,.184,.46),1.-exp(-dist*.00098));
    c+=vec3(.092,.235,.48)*exp(a*18.*scale);
    c+=vec3(.76,.39,.25)*exp(a*161.*scale);
   }
   c+=glow*vec3(.91,.325,.092)*exp(-abs(a)*9.)+pow(lit,484.)*vec3(2.4,1.54,.83);
   c+=vec3(1.41,.48,.089)*pow(lit,7.)*exp(-abs(a)*47.)+.11*vec3(.85,.32,.19)*pow(lit,9.);
   c+=pow(lit,2980.)*vec3(3.48,2.56,1.7);
   c+=vec3(.003,.087,.17)*exp(-120.*abs(a*scale-.065))*smoothstep(68.,160.,height);
   c+=smoothstep(.999955,.999987,lit)*vec3(12.,11.,9.);
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
  }`}));return t.frustumCulled=!1,t.renderOrder=-500,i.add(t),e}function dg(){let i=new tn,e=new ct(48,1,.25,4e4),t=new Ht(16765843,4.7),n=new Ht(8634367,1.38);return t.position.set(-.9,.22,-1),n.position.set(.81,.17,.32),i.add(t,n,new Fn(12899583,10538751,1.05)),{scene:i,camera:e,u:AM(i)}}function fg(){let{scene:i,camera:e,u:t}=dg(),n=new Ft;for(let s of gi.meridian.children)n.add(s.clone());return n.scale.setScalar(1e3),n.position.y=-8e3,i.add(n),i.fog=new ts(5402001,48e-6),{scene:i,camera:e,update(s,r,o){let a=Yo(31+s),c=s/16;t.sunAngle.value=.23,t.height.value=a.height/1e3,t.travel.value=0;let l=-.35+c*.95,u=363+340*c+850*Math.exp(-c*19)+35*Math.sin(c*7);e.position.set(Math.sin(l)*u,a.height-8e3+215*Math.exp(-c*16),Math.cos(l)*u),e.lookAt(Math.sin(l+Math.PI-.72*Math.atan(.445*e.aspect)+r*.065)*u+e.position.x,e.position.y+u*(.1-c*.25+.064*o),Math.cos(l+Math.PI-.72*Math.atan(.445*e.aspect)+r*.065)*u+e.position.z),e.rotateZ(.14-.18*c)}}}function pg(){let{scene:i,camera:e,u:t}=dg(),n=cg();return i.add(n),e.fov=37,{scene:i,camera:e,orbit:{radius:22,center:Lt()},markers:()=>[Lt(0,0,-21),Lt(-3.16,2.66,-7.2),Lt(12.39,2.65,15.18),Lt(2.46,0,21)].map(s=>n.localToWorld(s)),update(s,r,o,a){let c=rh(s);n.rotation.set(c.pitch,0,c.roll,"YXZ"),n.userData.update(s,c.thrust),t.height.value=c.altitude,t.travel.value=c.travel,t.sunAngle.value=.86;let l=c.d*Math.max(1,.91/e.aspect);e.position.setFromSphericalCoords(l,Math.PI/2-c.el-.055*o,c.az+.093*r),e.lookAt(...c.focus)}}}function mg(){let i=new tn,e=new ct(4.35,1,50,48e4),t=Ym(1737.4,Lt(-.92,.18,.035));t.rotation.set(0,.73,.13),i.add(t,Ro(29e4));let n=Sr(6371,Lt(.32,.63,.49));return i.add(n),{scene:i,camera:e,update(s,r,o){let a=-.32+.014*s+.012*r;e.position.set(Math.sin(a)*1890,0,Math.cos(a)*1890);let c=Lt(Math.cos(a),0,-Math.sin(a)).multiplyScalar(.91926).addScaledVector(e.position.clone().normalize(),-.39365),l=e.position.clone().normalize().multiplyScalar(.91926).addScaledVector(Lt(Math.cos(a),0,-Math.sin(a)),.39365);e.up.copy(l),e.lookAt(e.position.clone().add(c).addScaledVector(l,.01+o*.004)),e.rotateZ(-.145),n.position.copy(e.position).addScaledVector(c,384400).addScaledVector(l,9510-1570*s),n.rotation.y=.5+.002*s}}}var Wa=[[5.89,4.2949],[6.91,3.285827],[4.38,5.8877],[5.95,3.622842],[7.2,3.033042],[6.83,4.116027],[5.72,4.344818],[5.71,4.863506],[7.2,2.624347],[5.58,4.307845],[6.91,3.010176],[6.89,3.936482]];var{sin:vt,cos:Cr,abs:xi,PI:Uo,exp:gg,max:zn,min:Fo,hypot:Zd,floor:ki}=Math,yt=i=>i<=0?0:i>=1?1:i*i*(3-2*i);function ch(i){return()=>(i=i*16807%2147483647)/2147483647}var RM=ch(7001),vg=Uint8Array.from({length:256*256},()=>256*RM()),ii=new pn(vg,256,256,vr);ii.wrapS=ii.wrapT=bn;ii.magFilter=ii.minFilter=It;ii.needsUpdate=!0;var oh=(i,e)=>vg[(i&255)+((e&255)<<8)]/255;function Tt(i,e){let t=ki(i),n=ki(e),s=yt(i-t),r=yt(e-n);return(1-s)*((1-r)*oh(t,n)+r*oh(t,n+1))+s*((1-r)*oh(t+1,n)+r*oh(t+1,n+1))}function ah(i,e,t=7){let n=0,s=.5;for(let r=0;r<t;r++){let o=1-xi(Tt(i,e)*2-1);n+=o*o*s,s*=.48;let a=i*1.61+e*1.33+10;e=e*1.61-i*1.33,i=a}return n}function CM(i,e){let t=Zd(i,e);if(t<.43)return 8;let n=ah(i*.085+7,e*.082-14),s=Fo(t*.34,1),r=2.35+4.95*n,o=8-zn(t-.42,0)*.57+(n-.52)*3.9*s+1.1*s*ah(i*.34,e*.34,3)-.49*s;return 8+yt((t-.43)/.41)*(Fo(7.99,zn(r,o))-8)}function PM(i){return Wa[(Math.round(i*6/Uo)+12)%12][1]}function qa(i){return .48*vt(.73*i)+.18*vt(i*1.5+1)+.22*vt(i*.24)}function IM(i,e){return zn(0,xi(i-qa(e))-.12-.087*Tt(i*9,e*2)-.018*vt(16*e))}var Us=-4.04,No=[[.346,.635],[.233,.399],[.163,.321],[.099,.139],[.044,0]];function Rr(i,e){return .54*i+.014*vt(54*i+e)+.009*vt(121*i-2*e)+.006*vt(207*i+3*e)+.013*(Tt(i*194,e*16)-.5)}function Xa(i,e){return e===4?0:.013*vt(i*72-3*e)+.009*(Tt(i*102,e*13)-.5)+.005*Cr(i*179+e)}function Kd(i){return .118*vt(5*(i-.346))**2-.175*yt((i-.65)/.46)}function LM(i,e){let t=e-Us;if(i<-.128||i>4.84||t>1.89||t<-4.2)return 0;let n=.026+.37*yt((xi(t)-.09)/.49),s=.46*Tt(i*3.2,e*4.7)+.38*Tt(i*8,e*9.1)+.16*Tt(i*17,e*24),r=.115*(Tt(e*12,i*3)-.5)+.052*(Tt(e*49,i*5)-.5),o=.364+.53*t+.79*t*t+n*(s-.5)+r,a=yt((i-o+.163)/.179)*yt((1.55-xi(t))/.94)*yt((1.89-i)/.89),c=yt((i-.42-.78*(t+.33)**2+1*s)/1.55)*yt((i-.61)/.34)*yt((4.6-i)/2.48),l=yt((i-.7+.7*s)/1.31)*yt((3.4-xi(t+1.48))/1.7)*yt((4.75-i)/1.98),u=zn(.66*a*(.926+.168*Tt(6*i,3*e)+r),(.47+s*.41)*c,(.43+s*.47+.365*Tt(i*2.8,e*1.95))*l),h=xi(t-Kd(zn(.346,i))),d=(1-yt((h-.114)/.235))*(1-yt((i-.98)/.27));if(!d)return u;let f=0,g=.022*(Tt(i*26,e*43)-.46)+.012*(Tt(i*53,e*97)-.5);for(let v=0;v<4;v++){let[m,p]=No[v],x=m+Rr(t,v)+.038*(Tt(t*19,v*2)-.48);f=zn(f,(p-.012+g+Xa(t,v))*yt((i-x+.033)/.034))}return i>.32&&(f+=yt((i-.32)/.18)*(.079*(i-.346)+yt((h-.03)/.053)*(.058+s*.095))),u+(f-u)*d}function DM(i,e){let t=Fo(IM(i,e),zn(0,Zd(i-.066,e-Us)-.179)),n=.61*ah(i*.63+17,e*.59-10,6)+.39*Tt(i*.84,e*.91),s=(1-gg(-t*3))*(.014+.115*n)+zn(0,t-.33)*(.046+.28*n),r=.18+(1.16+3.25*ah(i*.22-24,e*.22+17))*yt((xi(e)-8)/14),o=.94+1.27*Tt(i*.23,e*.33),a=LM(i,e);return zn(Fo(s,o),a)+r*yt((-e-10)/11)-.005}var NM=`
 varying vec3 vP, vN;
 void main(){
  vP=(modelMatrix*vec4(position,1.)).xyz;
  vN=normalize(normal);
  gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
 }
`,Fs=`
 uniform float uT;
 uniform sampler2D uNoise;
 varying vec3 vP,vN;
 float noiseAt(vec2 p){return texture2D(uNoise,(p+.5)/256.).r;}
 float fbm(vec2 p){
  float s=.0;
  mat2 m=mat2(1.63,1.29,-1.29,1.63);
  float f=.5;
  for(int i=0;i<6;i++){ s+=noiseAt(p)*f; p=m*p+8.; f*=.5; }
  return s;
 }
 #ifdef VALLEY
  const vec3 axis=vec3(-.203,.176,-1.);
 #else
  const vec3 axis=vec3(.239,-.021,-1.);
 #endif
 vec3 skyColor(vec3 c){
  float r=length(c-normalize(axis));
  #ifdef VALLEY
   vec3 zenith=vec3(.08,.269,.462);
   vec3 horizon=vec3(.953,.779,.574);
   float h=max(c.y-.085,.0);
   float glow=.393*exp(-3.8*r);
  #else
   vec3 zenith=vec3(.027,.118,.238);
   vec3 horizon=vec3(.695,.804,.885);
   float h=max(c.y+.061,.0);
   float glow=.431*exp(-3.45*r);
  #endif
  vec3 base=mix(zenith,horizon,exp(-h*5.87));
  return base+vec3(1.07,.516,.196)*(glow+.67*exp(-8.*r));
 }
`,lh=`
 gl_FragColor=vec4(sRGBTransferEOTF(vec4(max(col,.0),1.)).rgb,1.);
 #include <colorspace_fragment>
`,UM=Fs+`
 void main(){
  vec3 dir=normalize(vP-cameraPosition);
  vec3 col=skyColor(dir);
  float a=length(dir-normalize(axis));
  vec2 uv=vec2(atan(dir.x,-dir.z),dir.y);
  float b=fbm(uv*vec2(3.,12.)+uT*.002);
  float cirrus=smoothstep(.44,.8,fbm(uv*vec2(4.,44.)-uT*.016+b*.88));
  col+=vec3(.61,.46,.37)*cirrus*.29*smoothstep(-.08,.12,dir.y)*(1.-smoothstep(.22,.74,dir.y));
  col+=vec3(1.,.75,.46)*(.005/(a+.007)+.504*exp(-a*24.)+4.8*(1.-smoothstep(.0066,.0085,a)));
  #ifndef VALLEY
   vec2 tiles=uv*343.;
   vec2 cell=fract(tiles)-.5;
   float star=pow(noiseAt(floor(tiles)),100.);
   float bright=exp(-dot(cell,cell)*13.);
   col+=star*bright*smoothstep(.103,.656,dir.y)*vec3(.63,.78,.99);
  #endif
  `+lh+"}",FM=Fs+`
 #ifdef VALLEY
  uniform sampler2D uShade;
 #endif
 void main(){
  vec3 ray=vP-cameraPosition;
  vec3 d=normalize(ray);
  float dist=length(ray);
  vec3 normal=normalize(vN);
  vec2 uv=vP.xz+vP.y*vec2(.4,.7);
  float field=fbm(uv*8.);
  float grit=fbm(uv*44.);
  float crag=fbm((vP.xz+vP.y*vec2(.23,-.3))*vec2(2.,12.));
  float micro=grit-.5;
  normal=normalize(normal+vec3(.54*micro,.19*(crag-.5),.5*(field-.5)));
  #ifdef VALLEY
   vec3 sun=normalize(axis);
   float granite=smoothstep(.23,.67,1.-normal.y);
   float warm=max(0.,dot(normal,sun));
   float snow=smoothstep(1.58,2.1,vP.y+normal.y*.68+field*.54+micro*.5);
   vec3 bank=mix(vec3(.047,.185,.185),vec3(.43,.57,.285),field*normal.y);
   float flutes=fbm(vP.xz*vec2(76.,21.)+vP.y*vec2(1.5,3.));
   vec2 cliff=vec2(vP.x+vP.z,vP.y);
   float ledge=fbm(cliff*vec2(8.,78.)+flutes*1.9);
   float hang=fbm(cliff*vec2(35.,9.)+ledge*.84);
   vec3 rock=mix(vec3(.097,.163,.186),vec3(.67,.58,.47),.47*ledge+.29*hang+.24*flutes);
   rock=mix(rock,vec3(.118,.281,.167),smoothstep(.51,.63,hang+vP.y*.046));
   float gorge=(1.-smoothstep(.19,.6,abs(vP.z+4.04)))*(1.-smoothstep(.28,.82,vP.x))*smoothstep(-.065,.045,vP.x);
   if(gorge>.0){
    vec2 strata=vec2(vP.x*.63+vP.z,vP.y+.032*field+.004*hang);
    float strataA=fbm(strata*vec2(13.,143.));
    vec2 fault=vec2(vP.z+.72*vP.x+.053*vP.y,vP.y);
    float split=abs(noiseAt(fault*vec2(35.,2.2)+vec2(.11*ledge+.16*field,0.))-.51);
    float cracks=noiseAt(strata*vec2(88.,12.)+vec2(.16*ledge,0.));
    float seam=smoothstep(.24,.53,strataA+.13*(cracks-.5));
    vec3 slate=mix(vec3(.044,.08,.087),vec3(.64,.58,.49),seam*(.19+.72*hang+.27*micro));
    slate+=vec3(.11,.119,.071)*smoothstep(.49,.79,flutes+normal.y*.27);
    slate*=.64+.49*smoothstep(.008,.099,split);
    slate+=vec3(.145,.146,.093)*smoothstep(.017,.054,split)*(1.-smoothstep(.059,.104,split))*smoothstep(.43,.65,cracks);
    rock=mix(rock,slate,gorge);
   }
   vec3 col=mix(bank,rock,max(granite,smoothstep(.98,1.53,vP.y+.44*field)));
   col=mix(col,vec3(.81,.84,.92),snow);
   col*=vec3(.31,.49,.68)+warm*vec3(1.64,1.3,.77);
   float shadow=noiseAt(vP.xz*vec2(1.6,1.3))*.49+noiseAt(vP.xz*6.7)*.24+grit*.27;
   col*=mix(vec3(.57,.65,.75),vec3(1.14,1.09,1.02),smoothstep(.3,.71,shadow));
   float wood=texture2D(uShade,vP.xz/vec2(8.,18.)+vec2(.5,.694444)).r;
   col*=1.-wood*.55;
   col+=.174*micro;
   col+=(.18*(ledge-.5)+.13*(hang-.5))*.86*granite;
   col+=vec3(.284,.207,.118)*exp(-abs(vP.y-.63)*10.)*smoothstep(.55,.82,hang);
   col+=vec3(.12,.083,.038)*exp(-512.*abs(vP.y));
   float glow=pow(max(0.,dot(sun,d)),11.);
   vec3 air=mix(vec3(.39,.53,.61),vec3(1.16,.887,.543),glow);
   col=mix(col,air,1.-exp(-dist*(.067+.026*glow)));
   col+=skyColor(d)*.34*glow*exp(-length(d-sun)*5.5)*smoothstep(4.,18.,dist);
   float cloud=exp(-max(.0,vP.y-.07)*5.0)*smoothstep(.34,.69,fbm(vP.xz*vec2(.7,2.)+uT*.019));
   col=mix(col,vec3(.98,.82,.64),.22*cloud*smoothstep(.7,3.5,dist));
  #else
   vec3 sun=normalize(vec3(.96,.24,.13));
   float warm=max(0.,dot(normal,sun));
   float snow=smoothstep(.38,.693,normal.y+field*.55+grit*.81+vP.y*.042-.95);
   vec3 rock=vec3(.155,.14,.124)+(.13*field+.13*crag+.11*micro);
   vec3 ice=vec3(.86,.86,.93)+.27*micro;
   vec3 col=mix(rock,ice,snow);
   col*=vec3(.325,.417,.553)+warm*vec3(.94,.60,.31);
   col=mix(col,skyColor(d),1.-exp(-max(.0,dist-13.)*.026));
   float cloud=1.-smoothstep(4.34,7.,vP.y+1.7*field+micro+.65*fbm(vP.xz*.45+uT*.017));
   col=mix(col,vec3(.41,.56,.67)*(.43+field)+.18*micro,cloud*.62);
  #endif
  `+lh+"}";function xg(i){let e=new tn,t=new ct(i?53:46,1,.013,460),n={value:0},s=u=>new Ke({uniforms:{uNoise:{value:ii},uT:n},defines:i?{VALLEY:1}:{},vertexShader:NM,fragmentShader:u,side:Et}),r=new Ge(new Vt(310,48,24),s(UM));e.add(r);let o=i?404:392,a=new Ot(2,2,o,o),c=a.attributes.position;for(let u=0;u<c.count;u++){let h=c.getX(u),d=-c.getY(u),f=i?h*(3+34*h**6):h*(15+90*h**4),g=i?d*(7+20*d**4):d*(15+90*d**4);c.setXYZ(u,f,i?DM(f,g):1.38+(CM(f,g)+2.55*yt((Zd(f,g)-16)/26)-1.38)*yt((zn(xi(f),xi(g))-7.65)/3.5),g)}a.computeVertexNormals();let l=s(FM);return e.add(new Ge(a,l)),{scene:e,camera:t,shader:s,uT:n,ground:l,geom:a}}function OM(i,e,t,n){let s=new st;s.setAttribute("position",new ke(e,3)),s.setAttribute("color",new ke(t,3));let r=new $n(s,new Ke({uniforms:{size:{value:n}},transparent:!0,depthWrite:!1,blending:Qn,vertexColors:!0,vertexShader:`varying vec3 vC; uniform float size;
   void main(){vC=color;vec4 q=modelViewMatrix*vec4(position,1.);
    gl_PointSize=clamp(size/-q.z,3.,size*.37);
    gl_Position=projectionMatrix*q;}`,fragmentShader:`varying vec3 vC; void main(){vec2 j=(gl_PointCoord-.5);float r=dot(j,j);
   gl_FragColor=vec4(vC*(.34*exp(-26.*r)+1.7*exp(-250.*r)),1.);
   #include <colorspace_fragment>
  }`}));return i.add(r),r}function BM(i,e){let t={value:1};for(let n=0;n<2;n++){let s=new Ot(2,2,201,201),r=s.attributes.position;for(let c=0;c<r.count;c++){let l=r.getX(c),u=-r.getY(c),h=l*(24+127*l**4),d=u*(24+127*u**4),f=.54*Tt(.27*h,.35*d)+.27*Tt(.61*h,.67*d)+.19*Tt(1.43*h,1.24*d);r.setXYZ(c,h,(n?7.49:6.39)+(f-.48)*(n?.87:1.42),d)}s.computeVertexNormals();let o=e(Fs+`
   uniform float ceiling;
   void main(){
    vec3 ray=vP-cameraPosition;
    vec3 dir=normalize(ray);
    float dist=length(ray);
    vec2 w=vP.xz*vec2(.34,.396)-vec2(.011,-.003)*uT;
    float warp=fbm(w*.74+uT*.003);
    w+=.67*warp;
    float body=fbm(w);
    float foam=fbm(w*7.+4.1*body);
    float vapor=fbm(w*21.+2.*foam);
    float shape=body+.33*(foam-.5)+.16*(vapor-.5);
    float light=smoothstep(.14,.92,shape+.61*vN.x);
    float shadow=exp(-.47*pow(abs(vP.z-vP.x*.15),2.)-.12*abs(vP.x))*smoothstep(-.41,.74,-vP.x);
    float shine=pow(max(0.,dot(dir,normalize(axis))),12.);
    vec3 ice=vec3(.22,.348,.498)+.17*warp;
    vec3 day=vec3(1.13,.924,.756)+.14*foam;
    vec3 col=mix(ice,day,.87*light+.06);
    col+=vec3(.49,.25,.061)*shine*(.52+light);
    col+=.06*(foam-.5)+.1*(vapor-.5);
    col*=1.-.33*shadow;
    col=mix(col,skyColor(dir),1.-exp(-max(.0,dist-18.)*.019));
    #ifdef HIGH
     float alpha=.83*smoothstep(.257,.796,shape+.065*vN.x);
    #else
     float alpha=1.;
    #endif
    alpha*=ceiling*smoothstep(.0,.72,cameraPosition.y-vP.y)*(1.-smoothstep(114.,150.,dist));
    gl_FragColor=vec4(sRGBTransferEOTF(vec4(max(col,.0),1.)).rgb,alpha);
    #include <colorspace_fragment>
   }`);o.uniforms.ceiling=t,n&&(o.defines.HIGH=1),o.transparent=!0,o.depthWrite=!1,o.forceSinglePass=!0;let a=new Ge(s,o);a.renderOrder=n+1,i.add(a)}return t}function kM(i,e){let t=new Ke({uniforms:{uNoise:{value:ii},uT:e},depthWrite:!1,transparent:!0,vertexShader:`
   varying vec2 coord;varying float life,seed;
   uniform float uT;
   void main(){
    coord=uv-.5;
    vec3 origin=instanceMatrix[3].xyz;
    seed=instanceMatrix[0].x;
    life=fract(uT*.12+seed);
    origin+=vec3(-.053*life+.005*sin(seed*138.),.035*(1.-exp(-life*3.)),.012*life+.0014*sin(seed*798.));
    vec4 p=modelViewMatrix*vec4(origin,1.);
    p.xy+=coord*(.004+life*.041);
    gl_Position=projectionMatrix*p;
   }`,fragmentShader:`
   varying vec2 coord;varying float life,seed;
   uniform sampler2D uNoise;
   void main(){
    vec2 q=coord*vec2(.034,.018)+vec2(seed*32.,life*.011);
    float w=texture2D(uNoise,q).r*.71+.29*texture2D(uNoise,q*2.98).r;
    float a=(1.-smoothstep(.04,.5,length(coord)+.18*(w-.44)))*smoothstep(.18,.86,w)*smoothstep(0.,.16,life)*pow(1.-life,1.6);
    gl_FragColor=vec4(.72,.81,.9,a*.31);
    #include <colorspace_fragment>
   }`}),n=new mn(new Ot(1,1),t,112);for(let s=0;s<112;s++){let r=s%4,o=ki(s/4);n.setMatrixAt(s,new Ce().makeScale((o+.21*r+.5)/28,1,1).setPosition(-.395+.0414*(r%2),8.037,.17-.087*ki(r/2)))}return n.renderOrder=3,i.add(n),n}function _g(){let{scene:i,camera:e,uT:t,shader:n}=xg(!1),s=gi.meridian,r=[],o=[];s.traverse(v=>{v.isMesh&&v.name.startsWith("08")&&o.push(v),v.isMesh&&v.material.name.startsWith("Silver")&&(v.material=v.material.clone(),v.material.transparent=!0,v.material.depthWrite=!1,v.material.forceSinglePass=!0,r.push(v.material)),!(!v.isMesh||!v.name.startsWith("Aiguille"))&&(v.material.onBeforeCompile=m=>{m.uniforms.granite={value:ii},m.vertexShader=`varying vec3 bedrock;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
bedrock=position;`),m.fragmentShader=`varying vec3 bedrock;uniform sampler2D granite;
`+m.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    vec2 uv=(bedrock.xz+bedrock.y*vec2(.23,.78))*vec2(.395,.68);
    float grit=texture2D(granite,uv+texture2D(granite,uv*.24).r*.031).r;
    float crag=texture2D(granite,uv*vec2(.42,.072)).x;
    float chips=texture2D(granite,uv*vec2(7.,2.11)).x;
    float fleck=texture2D(granite,uv*vec2(23.,15.11)).x;
    float fac=clamp((fleck+chips)*.72-.38,0.,1.);
    diffuseColor.rgb*=.72+.48*fac;
    float rock=pow(clamp(1.-abs(grit-.45)*1.62,0.,1.),1.5);
    diffuseColor.rgb*=.22+.79*rock+.61*crag+.15*chips;
    diffuseColor.rgb+=vec3(.23,.3,.45)*smoothstep(.6,.82,.47*crag+.15*chips+.38*grit);
   `).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
     normal=normalize(normal+vec3((grit-.5)*.48,(crag-.5)*.24,(chips-.5)*.21));`)})});let a=BM(i,n),c=kM(i,t),l=[];for(let v=0;v<12;v++){let m=v*Uo/6;for(let p=1;p<=5;p++){let x=8+p*2,y=.031+.037*((20-x)/11.6)**1.46,M=Wa[v][0]+(p-3)*.009;l.push(new L(y*Cr(m),x,-y*vt(m)),new L(M*Cr(m),Wa[v][1],-M*vt(m)))}}let u=new cr(new st().setFromPoints(l),new ns({color:1583161,transparent:!0,depthWrite:!1}));i.add(u);let h=OM(i,[0,20,0],[2.8,1.67,.62],860);h.renderOrder=4;let d=new is(new st().setFromPoints([new L(0,8.09,.021),new L(0,19.98,.02)]),new ns({color:new fe(1.33,1.04,.69),transparent:!0,depthWrite:!1}));i.add(d);let f=new Ht(16768937,5.65);return f.position.set(12,11.9,-6.9),f.target.position.set(0,8,0),f.castShadow=!0,f.shadow.mapSize.set(2048,2048),Object.assign(f.shadow.camera,{left:-.76,right:.76,top:1.01,bottom:-.65,near:7,far:19}),f.shadow.camera.updateProjectionMatrix(),f.shadow.bias=-58e-6,f.shadow.normalBias=59e-5,f.shadow.autoUpdate=!1,f.shadow.needsUpdate=!0,i.add(s,f,f.target,new Fn(12047871,9806518,1.07)),i.fog=new ts(9874109,.011),{scene:i,camera:e,markers:()=>[new L(0,20,0),new L(0,14,0),new L(0,8,0),new L(Wa[0][0],PM(0),0)],orbit:{radius:11,center:new L(0,12,0)},update(v,m,p,x){t.value=x==="explore"?performance.now()*.001:v,a.value=x==="explore"?.29:1,h.visible=x!=="explore",h.material.uniforms.size.value=x==="cover"?815:608;let y=x==="film",M=y?Fo(1,v/17):.5;for(let C of o)C.position.z=y?.0068*v:0;let w=y?.63-1.29*M+.026*m:.099*vt(v*.075)+.086*m,S=y?.514*gg(3.96*(.3*M+1.9*M**3-1.2*M**5)):27+.37*Cr(v*.125);y&&S<2.5&&(f.shadow.needsUpdate=!0),c.visible=S<5||x==="explore",d.material.opacity=x==="explore"?0:.68*yt((S-9)/15),u.material.opacity=x==="explore"?.24:.088+.137*yt((S-1.2)/4.2);for(let C of r)C.opacity=x==="explore"?.01:.32*(1-yt((S-.61)/5));let A=y?8+S*(.21+.25*vt(Uo*M)+.067*M):10.91+.32*vt(v*.106),R=Cr(w),_=-vt(w);e.position.set(S*vt(w),A,S*Cr(w));let b=x==="cover"?(.16+.083*(1-yt((e.aspect-.5)/.63)))*e.aspect*S:0;e.lookAt(-b*R,y?8.034+S*(.128+.066*M)+p*.045:11.14+p*.23,-b*_)}}}function zM(i,e){let t={uniforms:{tDiffuse:{value:null},textureMatrix:{value:null},color:{value:null}},vertexShader:`
   varying vec3 vP,vN;
   varying vec4 point;
   uniform mat4 textureMatrix;
   void main(){
    point=textureMatrix*vec4(position,1.);
    vP=(modelMatrix*vec4(position,1.)).xyz;
    vN=vec3(0.,1.,0.);
    gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
   }`,fragmentShader:`#define VALLEY 1
`+Fs+`
   uniform sampler2D tDiffuse;
   varying vec4 point;
   void main(){
    vec3 ray=vP-cameraPosition;
    float dist=length(ray);
    vec3 view=normalize(ray);
    vec2 uv=vP.xz*vec2(92.,211.)+vec2(.26,-1.36)*uT;
    float waves=fbm(uv*.23+vec2(uT,.32*uT));
    float chop=fbm(uv+1.45*waves-uT*.44)-.5;
    vec2 twist=vec2(chop,.56*chop+waves-.5);
    vec3 dir=reflect(view,normalize(vec3(.195*twist.x,1.,.151*twist.y)));
    vec2 refUV=clamp(point.xy/point.w+twist*vec2(.041,.14),.002,.998);
    vec3 reflected=texture2D(tDiffuse,refUV).rgb;
    float angle=pow(max(.0,1.+view.y),2.1);
    float g=max(0.,dot(dir,normalize(axis)));
    vec2 delta=vP.xz-vec2(.034,-4.04);
    delta.x-=.31*delta.y;
    float rush=length(delta*vec2(1.3,.79));
    float foam=0.;
    if(rush<.8){
     vec2 current=delta*vec2(23.,12.)+vec2(.23,-.26)*uT;
     float eddy=fbm(current);
     float crest=fbm(current*3.8+vec2(eddy*5.8,2.*chop));
     float core=1.-smoothstep(.019,.16,rush+.159*(eddy-.48)+.097*chop);
     float tail=length(vec2((delta.x+.093+.106*delta.y+.048*sin(21.*delta.y)+.09*(eddy-.5))*1.23,delta.y*.24));
     float lace=(1.-smoothstep(.015,.19,tail))*smoothstep(-.03,.104,delta.y);
     foam=core*(.19+.93*crest)+(.71*lace+.51*(1.-smoothstep(.08,.31,rush)))*smoothstep(.477,.665,crest+.19*chop);
    }
    vec3 base=mix(vec3(.012,.093,.095),vec3(.029,.259,.208),fbm(vP.xz*7.+chop*.22));
    vec3 col=mix(base,min(reflected,vec3(1.52,1.14,.74)),.19+.77*angle);
    col+=vec3(1.24,.685,.309)*(.15*pow(g,30.)+2.8*pow(g,1040.));
    col=mix(col,vec3(.71,.852,.86),min(.93,foam));
    gl_FragColor=vec4(col,1.);
    #include <colorspace_fragment>
   }`},n=new Tr(new Ot(14,40),{textureWidth:704,textureHeight:396,multisample:0,shader:t});Object.assign(n.material.uniforms,{uT:e,uNoise:{value:ii}}),n.rotation.x=-Uo/2,i.add(n)}function VM(i,e,t,n){let s=n.attributes.position,r=n.parameters.widthSegments,o=r+1;function a(p,x){let y=0,M=r,w=0,S=r;for(;M-y>1;){let U=y+M>>1;s.getX(U)<p?y=U:M=U}for(;S-w>1;){let U=w+S>>1;s.getZ(U*o)<x?w=U:S=U}let A=y+w*o,R=(p-s.getX(A))/(s.getX(A+1)-s.getX(A)),_=(x-s.getZ(A))/(s.getZ(A+o)-s.getZ(A)),b=s.getY(A+1),C=s.getY(A+o),D=R+_<1?(1-R-_)*s.getY(A)+R*b+_*C:(R+_-1)*s.getY(A+o+1)+(1-_)*b+(1-R)*C;return n.attributes.normal.getY(A)<.32?0:D}let c=new Uint8Array(1024*2048),l=new pn(c,1024,2048,vr);l.magFilter=l.minFilter=It,l.needsUpdate=!0,t.uniforms.uShade={value:l};let u=ch(9183),h=new Ot(1,1).translate(0,.5,0),d=new Ke({side:Et,uniforms:{uT:e,uNoise:{value:ii}},vertexShader:`
   varying vec3 vCol,vWind,vHaze;
   varying float vFog,vFir;
   uniform float uT;
   void main(){
    vec3 p=position;
    vec3 foot=instanceMatrix[3].xyz;
    float phase=foot.x*24.5+foot.z*13.2;
    p.x+=.024*sin(uT*2.1+phase)*p.y*p.y;
    vec3 side=normalize(vec3(viewMatrix[0].x,0.,viewMatrix[2].x));
    vec3 world=foot+p.x*instanceMatrix[0].x*side+vec3(0.,p.y*instanceMatrix[1].y,0.);
    float dist=length(world-cameraPosition);
    vWind=vec3(uv,phase);
    vFir=instanceMatrix[2].z;
    vec3 dir=normalize(world-cameraPosition);
    float shin=max(0.,dot(dir,normalize(vec3(-.203,.176,-1.))));
    float air=pow(shin,11.);
    float fog=1.-exp(-dist*(.067+.026*air));
    float mist=(1.-smoothstep(.02,.245,world.y))*(.076+.076*sin(.19*uT+world.x*3.+world.z*6.));
    vCol=instanceColor;
    vHaze=mix(vec3(.39,.53,.61),vec3(1.16,.887,.543),air);
    vFog=fog+mist*(1.-fog);
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
   }
  `,fragmentShader:`
   varying vec3 vCol,vWind,vHaze;
   varying float vFog,vFir;
   uniform sampler2D uNoise;
   void main(){
    vec2 p=vWind.xy;
    float d=abs(p.x*2.-1.);
    float bark=texture2D(uNoise,p*vec2(.028,.041)+vWind.z).r;
    float grain=texture2D(uNoise,p*vec2(.139,.171)+vWind.z).r;
    float fleck=texture2D(uNoise,p*vec2(.42,.446)+vWind.z).r;
    float side;
    if(vFir>.5){
     float a=texture2D(uNoise,vec2(floor((p.y+.096*d)*23.)/256.,vWind.z)).r;
     side=d/max(.003,1.-p.y);
     if(side>.15+.4*a+.39*grain+.18*fract(p.y*12.))discard;
    }else{
     side=length(vec2(d,(p.y-.573)*2.24));
     if(side>.526+.31*bark+.188*grain+.1*fleck){
      if(d>.036||p.y>.45)discard;
      grain=.038;side=.04;
     }
    }
    float light=.127+.48*grain+.32*bark+.19*side+.19*fleck;
    vec3 c=vCol*light*(.19+1.07*p.y);
    c+=vec3(.235,.142,.057)*pow(p.y,3.)*(.23+1.21*bark);
    c+=vec3(.238,.183,.114)*smoothstep(.48,.767,(.47*grain+.53*fleck)*p.y);
    vec3 col=mix(c,vHaze,vFog);
    `+lh+"}"}),f=new mn(h,d,84e3),g=new Ce,v=new fe,m=0;for(let p=0;p<104e3&&m<84e3;p++){let x=4.3-16.5*u(),y=qa(x)+(.12+3.13*u()**1.53)*(u()<.5?-1:1),M=a(y,x);if(M<.002||M>1.32+u()*.31||Tt(y*7,x*9)<.105||xi(x-Us-Kd(zn(.346,y)))<.14&&y<1.25&&y>-.038||x<-2.25&&x>-8.4&&y>.03&&y<3.41&&M>.14&&M<.59&&u()<.38)continue;let w=Tt(y*1.72,x*2.89)+u()*.48+M*.32>.95,S=(.024+.047*u())*(w?1.2:1),A=S*(w?.53+u()*.52:.81+u()*.54);g.makeScale(A,S,+w).setPosition(y,M-.009,x),f.setMatrixAt(m,g);let R=y*128+512,_=(x+12.5)*(2048/18),b=ki(390*S),C=zn(1,ki(A*44));for(let O=0;O<b;O++){let G=ki(_+O)*1024+ki(R+.24*O);for(let k=-C;k<=C;k++){let Y=225*(1-O/b)*(1-xi(k)/(C+1));Y>c[G+k]&&(c[G+k]=Y)}}let D=.07+.92*Tt(y*2.23,x*2.27),U=(.52+u()*.68)*(.57+Tt(y*1.64,x*1.22))*(w?.83:1)*(.63+.45*Tt(y*.84,x*.47));v.setRGB(.045+D*.244,.234+D*.218,.228-D*.064).multiplyScalar(U),f.setColorAt(m,v),m++}f.count=m,i.add(f)}function HM(i,e){let t=ch(5519),n=[],s=[],r=[],o=[];function a(x,y,M){let w=n.length/3;for(let S=0;S<=y;S++)for(let A=0;A<=x;A++){let R=A/x,_=S/y,[b,C,D,U,O,G]=M(R,_);n.push(b,C,D),s.push(R,_),r.push(U,O,G);let k=w+S*(x+1)+A;A<x&&S<y&&o.push(k,k+1,k+x+1,k+1,k+x+2,k+x+1)}}a(36,75,(x,y)=>{let M=(x-.5)*(.106+.023*vt(15*y)),w=.346+(1-y)*.74+Rr(M,0)*y;return[w,.637+.079*(w-.346)+.004*vt(28*y)+Xa(M,0)*y**6,Us+M+Kd(w),y*57,-1,1]});for(let x=0;x<4;x++){let[y,M]=No[x],[w,S]=No[x+1],A=Math.sqrt(2*(M-S)/.00981),R=[0,-.022,.004,.017,.026];for(let _=0;_<15;_++){let b=_<5?1:_<9?.69:.38,C=_<5?(_-2)*.022:(t()-.5)*.141,D=(.017+t()*.018)*b*(1+.053*x),U=.01*(t()-.5),O=.026*(t()-.5),G=(.009+t()*.016)*(1.52-b);a(10,31,(k,Y)=>{let V=C+(k-.5)*D*(1+.46*Y),ne=R[x]+V,le=R[x+1]+V*(x===3?1.22:.91)+O*.47,ye=ne+(le-ne)*Y+.004*vt(k*5+12*Y+_)*Y*Y,He=y+Rr(ne,x)+U,ot=w+Rr(le,x+1)+U,dt=He+(ot-He)*Y-G*vt(Y*Uo)-.004*vt(7*k+3*_+Y*11)*Y,nt=M+.011+Xa(ne,x),Z=nt-(nt-S+.012-Xa(le,x+1))*Y*Y+.003*vt(ye*147+x*3);return[dt,Z,Us+ye,A*Y+_*11.3+x*3.6,b,_+x*9]})}}let c=new st;for(let[x,y,M]of[["position",n,3],["uv",s,2],["flow",r,3]])c.setAttribute(x,new ke(y,M));c.setIndex(o);let l=new Ke({uniforms:{uT:e,uNoise:{value:ii}},side:Et,transparent:!0,forceSinglePass:!0,depthWrite:!1,vertexShader:`
   attribute vec3 flow;
   varying vec3 vP,vN,f;
   varying vec2 st;
   void main(){
    st=uv;f=flow;vP=position;vN=normal;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:Fs+`
   varying vec3 f;
   varying vec2 st;
   void main(){
    float fall=st.y;
    float flight=f.x-uT;
    float ripple=noiseAt(vec2(st.x*3.+f.z,flight*1.91));
    float lane=st.x+.19*(ripple-.5)*fall;
    float sheet=fbm(vec2(lane*5.6+f.z*7.,flight*.77));
    float threads=fbm(vec2(lane*24.+sheet*2.,flight*2.4));
    float marks=noiseAt(vec2(lane*59.+f.z,flight*7.));
    float density=.54*sheet+.32*threads+.14*marks;
    float edge=1.-smoothstep(.2,.51,abs(lane-.5)+.11*(threads-.5));
    float fade=smoothstep(.24,.72,density+.13*f.y-.11*fall);
    float a=edge*fade*(.19+.71*f.y)*(1.-smoothstep(.815,1.017,fall+.064*(ripple-.5)));
    float light=.53*density+.24*ripple+.27*f.y+.18*fall;
    vec3 c=mix(vec3(.088,.184,.24),vec3(.95,.936,.89),smoothstep(.19,1.04,light));
    c+=vec3(.136,.115,.092)*smoothstep(.55,.69,threads);
    if(f.y<0.){
     c=mix(vec3(.035,.125,.129),vec3(.51,.64,.64),.43*density+smoothstep(.86,1.,fall)*ripple);
     a=edge*smoothstep(.03,.3,fall);
    }
    float haze=1.-exp(-distance(vP,cameraPosition)*.071);
    gl_FragColor=vec4(mix(c,vec3(.51,.55,.54),haze),a);
    #include <colorspace_fragment>
   }`}),u=new Ge(c,l);u.renderOrder=1,i.add(u);let h=new mn(new Ot(1,1),new Ke({uniforms:{uT:e,uNoise:{value:ii}},transparent:!0,depthWrite:!1,vertexShader:`
   varying vec3 vP,vN;
   varying vec2 st;
   varying float drift;
   void main(){
    st=uv-.5;vP=instanceMatrix[3].xyz;vN=normal;
    drift=dot(vP,vec3(133.,102.,57.));
    vec4 p=viewMatrix*vec4(vP,1.);
    p.xy+=vec2(instanceMatrix[0].x,instanceMatrix[1].y)*st;
    gl_Position=projectionMatrix*p;
   }`,fragmentShader:Fs+`
   varying vec2 st;
   varying float drift;
   void main(){
    vec2 a=st*vec2(6.,5.)+drift-vec2(.29,.97)*uT;
    float boil=fbm(a+fbm(a*1.71-uT*.18));
    float mist=smoothstep(.22,.74,boil)*(1.-smoothstep(.052,.49,length(st)+.19*(boil-.44)));
    vec3 c=mix(vec3(.29,.408,.459),vec3(.92,.883,.81),boil+.24*st.y);
    gl_FragColor=vec4(c,mist*.45);
    #include <colorspace_fragment>
   }`}),72),d=new Ce;for(let x=0;x<72;x++){let y=1+ki(x/18),[M,w]=No[y],S=(t()-.49)*.137,A=(.043+.111*t())*(y===4?1.57:1);d.makeScale(A,A*(.67+t()*.61),1),d.setPosition(M+Rr(S,y)-.013-t()*.037,w+.009+A*(t()-.47)*.29,Us+S+.034),h.setMatrixAt(x,d)}h.frustumCulled=!1,h.renderOrder=3,i.add(h);let f=new st,g=[],v=[];for(let x=0;x<3600;x++){let y=x%4+1,[M,w]=No[y],S=(t()-.5)*.115,A=(y===4?1.24:.84)*(.23+.77*t()**2);g.push(M+Rr(S,y)-.012,w+Xa(S,y)+.008,Us+S+.017),v.push(-.026*t()*A,(.014+.022*t())*A,.041*(t()-.42)*A,t())}f.setAttribute("position",new ke(g,3)),f.setAttribute("velocity",new ke(v,4));let m=new $n(f,new Ke({uniforms:{uT:e},transparent:!0,depthWrite:!1,vertexShader:`
   attribute vec4 velocity;
   uniform float uT;
   varying float opacity;
   void main(){
    float life=2.*velocity.y/.00981;
    float age=fract(velocity.w+uT/life);
    float dt=age*life;
    vec3 p=position+velocity.xyz*dt;
    p.y-=.004905*dt*dt;
    opacity=.51*(1.-age);
    vec4 view=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*view;
    gl_PointSize=clamp((3.2+3.3*velocity.w)/-view.z,.8,4.);
   }`,fragmentShader:`
   varying float opacity;
   void main(){
    float alpha=opacity*(1.-smoothstep(.01,.48,length(gl_PointCoord-.5)));
    gl_FragColor=vec4(.83,.886,.922,alpha);
    #include <colorspace_fragment>
   }`}));m.renderOrder=4,i.add(m);let p=new mn(new Sa(1),new Ke({vertexShader:`
   varying vec3 vP,vN;
   void main(){
    vP=(instanceMatrix*vec4(position,1.)).xyz;
    vN=normalize(mat3(instanceMatrix)*normal);
    gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
   }`,fragmentShader:Fs+`
   void main(){
    float mineral=fbm(vec2((vP.x+vP.z)*53.,vP.y*166.));
    vec3 col=vec3(.068,.128,.151)+vec3(.27,.23,.19)*mineral*(.6+.62*vN.y);
    col+=.07*max(.0,-vN.z);
    `+lh+"}"}),132);for(let x=0;x<132;x++){let y=1+ki(x/33),[M,w]=No[y],S=(.029+.078*t())*(t()>.55?1:-1),A=.006+.025*t();d.makeRotationY(t()*6.28).scale(new L(A*1.34,A*.86,A*.82)),d.setPosition(M+Rr(S,y)+t()*.046+(y<4?.013:0),w-.012+.01*vt(x*1.22),Us+S+.006),p.setMatrixAt(x,d)}i.add(p)}function GM(i,e){for(let t=0;t<3;t++){let n=e(Fs+`
   void main(){
    float dist=distance(cameraPosition,vP);
    vec2 w=vP.xz+35.*vP.y;
    float veil=fbm(w*vec2(1.4,4.3)-uT*vec2(.025,.007));
    float cloud=smoothstep(.32,.796,veil)*exp(-abs(vP.x)*.73);
    float spray=1.-smoothstep(.077,.318,length(vP.xz-vec2(.075,-4.04))+.209*(veil-.5));
    float gorge=length((vP.xz-vec2(.118,-4.04))*vec2(1.,.83));
    float mist=(.175*cloud+.13*spray)*smoothstep(.68,3.15,dist)*smoothstep(.16,.52,gorge);
    gl_FragColor=vec4(vec3(.973,.846,.693),mist);
    #include <colorspace_fragment>
   }`);n.transparent=!0,n.depthWrite=!1,n.forceSinglePass=!0;let s=new Ot(12,18,96,164).rotateX(-Uo/2),r=s.attributes.position;for(let a=0;a<r.count;a++)r.setY(a,.042*(Tt(r.getX(a)*2.4+t*11,r.getZ(a)*2.6)-.5));let o=new Ge(s,n);o.position.set(0,.018+t*.031,-4.5),o.renderOrder=t+2,i.add(o)}}function WM(i){let e=ch(4598),t=new Ge(new st,new zt({color:2635319,side:Et})),n=Array.from({length:9},()=>[e(),e(),e()]),s=new ke(new Float32Array(n.length*54),3);return t.geometry.setAttribute("position",s),t.frustumCulled=!1,i.add(t),(r,o,a)=>{for(let c=0;c<n.length;c++){let[l,u,h]=n[c],d=qa(o-1.36)*.65+vt(r*.24-1.16)*1.83+l*.36-.24,f=a+.067+u*.14+.022*vt(.88*r+6*h),g=o-.94-h*.56,v=.004+.011*vt(8*r+h*12)*zn(0,vt(r*1.34+h*4));for(let m=0;m<2;m++){let p=c*18+m*9,x=m?1:-1;s.setXYZ(p,d-.007,f,g),s.setXYZ(p+1,d+.007,f,g),s.setXYZ(p+2,d+.004,f+v*.61,g+x*.009),s.setXYZ(p+3,d-.007,f,g),s.setXYZ(p+4,d+.004,f+v*.61,g+x*.009),s.setXYZ(p+5,d-.004,f+v*.56,g+x*.009),s.setXYZ(p+6,d-.004,f+v*.56,g+x*.009),s.setXYZ(p+7,d+.004,f+v*.61,g+x*.009),s.setXYZ(p+8,d-.013,f+v-.004,g+x*.024)}}s.needsUpdate=!0}}function yg(){let{scene:i,camera:e,shader:t,uT:n,ground:s,geom:r}=xg(!0);zM(i,n),VM(i,n,s,r),HM(i,n),GM(i,t);let o=WM(i);return{scene:i,camera:e,update(a,c,l,u){n.value=a;let h=u==="film",d=h?Fo(1,a/13):.5+.49*vt(a*.083),f=3.82-6.34*d,g=.214+.64*d*d+.083*d+.03*l;e.position.set(.79*qa(f)+.045*c,g,f),e.lookAt(.71*qa(f-1.85)+.05*c,g*.73-.046,f-2.51),e.rotateZ(.034*Cr(d*6.9+.2)),o(a,f,g)}}}var uh=2*Math.PI,Vn=Math.sin,vs=Math.cos,XM=Math.sqrt,gs=Math.abs,$e=(i=0,e=0,t=0)=>new L(i,e,t),wt=12831696,xn=16776695,ze=5464948,cn=1843756,jt=14264682,si=15846017,Jd=16775129,Mg=16751426,jd=(i,e,t)=>i+(e-i)*t;function dh(i){return Math.max(0,Math.min(1,i))}function Kt(i){let e=dh(i);return e*e*(3-2*e)}function $d(i){return()=>(i=i*16807%2147483647)/2147483647}function _n(i,e=0,t=0,n=0){let s=new Ft;return i.add(s),s.position.set(e,t,n),s}function bg(){let i=new Map,e=new mt,t=$e(0,1,0),n=[new rs({specular:3552566,shininess:30}),new zt,new rs({specular:11172153,shininess:50})],s=[new Jn,new ss(1,1,1,24),new Vt(1,12,8),new ss(1,1,1,8),new Ta(1,0)],r=new fe(.001,.002,.004);function o(d,f,g,v,m,p,x,y,M,w,S=0){let A=d.id+":"+f+":"+S;i.has(A)||i.set(A,{parent:d,kind:f,paint:S,data:[]}),e.position.set(g,v,m),e.scale.set(p,x,y),w?.isQuaternion?e.quaternion.copy(w):Array.isArray(w)?e.rotation.set(...w):e.rotation.set(0,0,w||0),e.updateMatrix(),i.get(A).data.push([e.matrix.clone(),new fe(M).add(r)])}let a=(d,...f)=>o(d,0,...f),c=(d,f,g,v,m,p,x,y,M)=>o(d,1,f,g,v,m,p,m,x,y,M),l=(d,...f)=>o(d,2,...f);function u(d,f,g,v,m,p=v){let x=$e(...g).sub($e(...f)),y=$e(...f).addScaledVector(x,.5);a(d,...y.toArray(),v,x.length(),p,m,new Sn().setFromUnitVectors(t,x.normalize()))}function h(){for(let{parent:d,kind:f,paint:g,data:v}of i.values()){let m=new mn(s[f],n[g],v.length);v.forEach(([p,x],y)=>{m.setMatrixAt(y,p),m.setColorAt(y,x)}),m.castShadow=g!==1,m.receiveShadow=g!==1,d.add(m)}i.clear()}return{box:a,pipe:c,beam:u,orb:l,part:o,finish:h}}function Sg(i,e){let t=new tn,n=new ct(i,16/9,.3,e);t.background=new fe(66052);let s=new Ht(16773595,3.1);t.add(s,s.target,new Fn(9479637,9403244,.4));let r=Ro(e*.75);return t.add(r),{scene:t,camera:n,sun:s,sky:r}}function qM(i){let e=$d(724),t=Float32Array.from({length:65536},()=>e()*2-1);function n(u,h){let d=Math.floor(u),f=Math.floor(h),g=d+256*f&65535,v=Kt(u-d),m=Kt(h-f);return jd(jd(t[g],t[g+1&65535],v),jd(t[g+256&65535],t[g+257&65535],v),m)}function s(u,h){let d=gs(u),f=Kt((d-5)/62),g=Math.max(0,d-70)*(1-.91*Kt((d-1180)/635)),v=1-.9*Kt((d-210)/940),m=gs(n(u*.0013,h*.0013))*.42+gs(n(u*.004,h*.004))*.29+v*(gs(n(u*.01,h*.01))*.15+gs(n(u*.023,h*.023))*.08+gs(n(u*.048,h*.048))*.06),p=g*(.21+.16*n(u*7e-4,h*7e-4))*(1.24-m)+f*(5+v*(9*n(u*.014,h*.019)+4*n(u*.038,h*.037)+1.3*n(u*.115,h*.11))),x=(.1+.5*f)*n(u*.42,h*.38);return(p+x)*(1-.95*Kt((100-h)/55)*Kt((h+230)/76)*Kt((85-u)/50)*Kt((u+70)/50))}let r=new Uint8Array(512*512*4);for(let u=0;u<512*512;u++){let h=u%512,d=Math.floor(u/512),f=184+52*n(h*.11,d*.11)+70*(e()-.5),g=Math.min(255,f);r.set([g,e()*255,e()*255,e()*255],u*4)}let o=new pn(r,512,512,Wt);o.wrapS=o.wrapT=bn,o.generateMipmaps=!0,o.magFilter=It,o.minFilter=On,o.anisotropy=2,o.needsUpdate=!0;let a=new rs({vertexColors:!0,map:o,bumpMap:o,bumpScale:.55,specular:855052,shininess:4});a.onBeforeCompile=u=>{let h=qe.shadowmap_pars_fragment.replace("return mix( 1.0, shadow, shadowIntensity );",`
    vec2 point=vMapUv*18.;
    vec2 edge=abs(shadowCoord.xy-.5);
    float nearMap=1.-smoothstep(.26,.485,max(edge.x,edge.y));
    float span=step(-14445.,point.y)*step(point.y,1.);
    float railCast=smoothstep(2.7,3.15,point.x)*(1.-smoothstep(10.8,11.23,point.x));
    float shed=abs(mod(-point.y-155.,417.)-208.);
    float stationCast=step(200.,-point.y)*(1.-smoothstep(14.,17.,shed))*
     (1.-smoothstep(11.,13.,abs(abs(point.x-9.5)-35.)));
    float projected=1.-span*max(railCast,stationCast);
    return mix(1.,mix(projected,shadow,nearMap),shadowIntensity);`);u.fragmentShader=u.fragmentShader.replace("#include <shadowmap_pars_fragment>",h),u.fragmentShader=u.fragmentShader.replace("#include <map_fragment>",`
    vec2 p=vMapUv;
    vec3 detail=texture2D(map,p*2.108).rgb*.6+texture2D(map,p*.45).rgb*.4;
    detail+=.54*(texture2D(map,p*.12).rgb-.68);
    vec2 ground=p*.18;
    float pits=0.;
    for(int i=0;i<4;i++){
     vec2 f=fract(ground)-.5;
     vec3 seed=textureLod(map,(floor(ground)+.5)/512.,0.).gba;
     f+=(seed.xy-.5)*.53;
     float r=.015+.19*pow(seed.z,2.);
     float d=length(f)/r;
     float outer=exp(-pow(abs(d-1.03)*7.,2.));
     float inside=1.-smoothstep(.70,1.,d);
     float l=dot(f,vec2(-.93,.36))/r;
     pits+=inside*(-.13-.66*l)+outer*(.24+.51*l);
     ground=ground*2.63+vec2(5.81,4.27);
    }
    float grit=texture2D(map,p*vec2(1.02,2.82)).x;
    diffuseColor.rgb*=max(.06,detail.r+pits*.55*smoothstep(.15,.85,abs(p.x))+.47*(grit-.71));
    diffuseColor.rgb*=1.-.67*(1.-smoothstep(.15,.24,abs(p.x)))*step(-802.3,p.y)*step(p.y,.4);
  `)};let c=118,l=148;for(let u=-1;u<21;u++){let h=new Ot(1,1,l,c),d=h.attributes.position,f=h.attributes.uv,g=new Float32Array(d.count*3),v=[];for(let p=0;p<26;p++){let x=5+70*e()**3;v.push([(e()>.5?1:-1)*(x+15+230*e()**2),-u*1e3-900*e()-50,x])}for(let p=0;p<d.count;p++){let x=d.getX(p)*2,y=.5+d.getY(p),M=24*x+1810*x**3,w=-1e3*u-(u===0?235*y+765*y**3:1e3*y),S=s(M,w)-Kt((-w-14435)/2750)*390-Math.max(0,-18e3-w)*.29,A=0;if(gs(M)<450)for(let[C,D,U]of v){if(gs(M-C)>1.22*U||gs(w-D)>1.22*U)continue;let O=XM((M-C)**2+(w-D)**2)/U;S+=Kt(Math.min(y,1-y)*14)*U*(.058*Math.exp(-((O-1)**2)*85)-.22*(1-Kt((O-.3)/.66))),A-=.055*(1-Kt(O/.99))}d.setXYZ(p,M,S,w),f.setXY(p,M/18,w/18);let R=s(M-6,w+2.4)-s(M,w),_=.14*n(M*.04,w*.04)+.08*n(M*.18,w*.18)+.1*n(M*.008,w*.008),b=Math.max(.045,.405+_+A)*(1-.61*Kt((R-1)/3));g.set([b*.94,b*.945,b],p*3)}h.setAttribute("color",new At(g,3)),h.computeVertexNormals();let m=new Ge(h,a);m.receiveShadow=!0,i.add(m)}return s}function YM(i,e,t){let{box:n,pipe:s,orb:r,beam:o}=i,a=_n(e);for(let h=0;h<11;h++){let d=23+t()*17,f=14-h*14,g=5+t()*10,v=2.2+t()*1.6;s(a,d,g*.5,f,v,g,h%3?xn:ze),r(a,d,g,f,v,v*.64,v,wt);for(let m=0;m<6;m++)s(a,d,g*(.16+m*.16),f,v+.09,.12,m===4?si:cn);for(let m=0;m<2;m++)s(a,d-v-.15,g*.55,f+m*.42,.12,g*1.09,ze);for(let m=0;m<5;m++){let p=m*.34;n(a,d-v*vs(p),g*.5,f+v*Vn(p),.12,g,.1,wt)}h%2&&n(a,d-v-.45,g-.45,f,.3,.25,.25,Jd,0,1)}for(let h=0;h<4;h++)n(a,17+h*.46,2,-60,.33,.37,160,h%2?xn:jt);for(let h=0;h<14;h++){let d=-11*h;n(a,17.6,1,d,2.75,2.2,.26,ze),n(a,13,1.42,d,2.8,2.7,6.3,t()>.5?wt:ze);for(let f=0;f<12;f++)n(a,11.54,1.65,d-2.7+f*.48,.11,1.9,.14,cn);n(a,11.48,.68,d,.15,.19,4.8,si)}for(let h=0;h<16;h++){let d=55+h%2*19,f=-30-22*Math.floor(h/2),g=4+9*t();n(a,d,g*.5,f,16,g,18,ze);for(let v=0;v<5;v++)n(a,d-8,g*.5,f-7+v*3.5,.42,g-1,3.4,wt),n(a,d-8.31,g*.7,f-7+v*3.5,.3,.41,2.97,v%3?cn:Jd,0,v%3?0:1),n(a,d-7+3*v,g+.5,f,1+t(),1,13,t()>.5?ze:wt);if(h%4===0){let v=g+15;for(let m of[-.69,.69])n(a,d+m,v/2,f,.12,v,.17,wt);for(let m=0;m<16;m++)o(a,[d-.69,v-m*1.4,f],[d+.69,v-(m+1)*1.4,f],.09,ze);n(a,d,v,f,1.5,.3,.3,Mg,0,1)}}for(let h=0;h<30;h++){let d=-19-h%3*20,f=9-Math.floor(h/3)*15,g=3.1;n(a,d,g*.5,f,.55,g,.55,ze);let v=_n(a,d,g,f);v.rotation.z=.68,n(v,0,0,0,12,.14,10,wt);for(let m=0;m<6;m++)for(let p=0;p<5;p++)n(v,-5+m*2,0,-4+p*2,1.95,.24,1.96,1520218);for(let m=0;m<6;m++)n(v,-5+m*2,-.13,0,.025,.03,10,si);n(v,0,-.15,0,12,.15,.17,xn);for(let m of[-1,1])o(v,[0,-1.22,0],[m*4.2,-.14,0],.1,ze)}let c=_n(e,9,2,-15);s(a,9,1,-15,2.8,2,ze);for(let h=0;h<3;h++)s(a,9,1.85-.34*h,-15,2.85,.16,h===1?si:cn);s(c,0,.25,0,1.6,.5,wt);let l=_n(c,0,1,0),u=_n(l,0,6,0);for(let[h,d]of[[l,6],[u,4.7]]){for(let f of[-1,1])n(h,0,d*.5,f*.46,.48,d,.28,14649906),n(h,-.29,d*.5,f*.46,.11,d*.87,.24,cn),s(h,.51,d*.46,f*.51,.1,d*.75,wt),s(h,.51,d*.26,f*.51,.17,d*.45,ze);for(let f of[-1,1])s(h,0,0,f*.7,.29,.14,si,[Math.PI/2,0,0]);s(h,0,0,0,.6,1.34,ze,[Math.PI/2,0,0])}n(u,0,4.8,0,1,.6,1.5,cn);for(let h=0;h<3;h++)n(u,0,5.16,h*.5-.5,.85,.7,.28,wt);return h=>{c.rotation.y=.13+.32*Vn(h*.38),l.rotation.z=.13+.12*Vn(h*.57),u.rotation.z=1.65+.31*vs(h*.57)}}function Tg(i,e){let{box:t}=i,n=_n(e),s=new fe(6.2,1.38,.16),r=new fe(1.8,3.65,5.1);t(n,0,0,0,2.62,1.75,6.22,ze),t(n,0,.07,0,2.26,1.83,6,xn),t(n,0,-1,0,2.95,.27,6.3,cn);for(let o of[-1,1]){t(n,1.32*o,0,0,.09,1.59,5.9,wt),t(n,1.39*o,.12,0,.09,1.22,5.8,ze),t(n,1.46*o,.1,0,.082,1.04,5.61,xn),t(n,1.49*o,-.025,0,.041,.08,5.62,jt),t(n,1.31*o,.797,0,.092,.496,6.06,xn,o*.78),t(n,1.52*o,.1,0,.025,.19,5.68,ze);for(let a=0;a<5;a++)t(n,1.54*o,.1,a-2,.038,.076,.94,a===0||a===4?s:si,0,1),t(n,1.49*o,.1,a-2,.028,1.05,.032,ze);for(let a of[-1,1])t(n,1.38*o,0,a*2.86,.31,1.54,.15,jt);t(n,1.41*o,-.57,0,.16,.18,5.8,si),t(n,0,.04,3.13*o,2.46,1.66,.12,wt),t(n,0,.04,3.21*o,2.18,1.43,.08,2437183);for(let a of[-1,1]){t(n,a*1.27,-.01,3.05*o,.26,2.17,.27,jt);for(let c of[-1,1])t(n,a*1.26,.84*c,3.14*o,.34,.27,.16,ze),t(n,a*1.26,.84*c,3.24*o,.22,.07,.07,c>0?r:s,0,1)}t(n,0,-.36,3.255*o,2.18,.14,.03,jt);for(let[a,c,l,u,h]of[[.635,.08,3.26,xn,0],[.51,.055,3.33,jt,2],[.445,.047,3.381,ze,0],[.393,.025,3.411,s,1],[.32,.024,3.438,2502201,0]])i.part(n,3,0,.13,l*o,a,c,a,u,[Math.PI/2,Math.PI/8,0],h);for(let a=0;a<8;a++){let c=a*uh/8;t(n,.55*vs(c),.13+.55*Vn(c),3.339*o,.057,.042,.034,ze,c)}t(n,0,.13,3.461*o,.336,.083,.04,jt);for(let a of[-1,1])t(n,a*.205,.13,3.46*o,.067,.202,.051,xn);for(let a of[-1,1]){t(n,a*.79,-.57,3.295*o,.38,.2,.092,ze),t(n,a*.83,-.57,3.36*o,.21,.12,.055,cn),t(n,a*.88,.22,3.335*o,.044,1.03,.04,ze),t(n,a*.728,.11,3.296*o,.052,.86,.048,s,0,1);for(let c=0;c<3;c++)t(n,a*.88,.1+.25*(c-1),3.363*o,.112,.054,.046,jt);for(let c=0;c<6;c++)t(n,(c*.113+.32)*a,-.36,3.295*o,.058,.135,.033,cn,-.42)}}for(let o=0;o<4;o++)t(n,0,1.015,-2.28+1.52*o,2.25,.074,1.48,xn);t(n,0,1.044,0,.61,.059,5.9,ze);for(let o of[-1,1])t(n,o*.96,1.045,0,.11,.069,6.03,jt),t(n,o*.21,1.08,0,.05,.047,5.95,s,0,1);for(let o=0;o<21;o++)t(n,0,1.087,o*.27-2.7,.31,.041,.1,wt);return n}function wg(){let{scene:i,camera:e,sun:t,sky:n}=Sg(43,7e4),s=$d(971),r=bg(),{box:o,beam:a,pipe:c,part:l}=r,u=qM(i),h=$e(-2.55,1,.96),d=Sr(690,h);i.add(d),t.intensity=4.3,t.color.setHex(16774370),t.castShadow=!0,t.shadow.mapSize.set(2048,2048),Object.assign(t.shadow.camera,{left:-118,right:191,top:70,bottom:-74,near:1,far:390}),t.shadow.camera.updateProjectionMatrix(),t.shadow.bias=-17e-5,t.shadow.normalBias=.024;let f=YM(r,i,s),g=_n(i),v=Wi.length;o(g,0,.23,3,8.2,.73,9.5,ze),o(g,0,1.27,2.5,6.1,1.9,4.8,cn);for(let S of[-1,1]){o(g,S*3.27,1.04,2.2,.64,1.97,6.6,xn),o(g,S*3.27,1.99,2.2,.69,.13,6.65,jt),o(g,S*2.16,2.61,4.025,1.2,1.41,.16,xn),o(g,S*2.16,2.61,4.14,.96,1.15,.12,ze);for(let A=0;A<6;A++)o(g,S*2.16,2.21+A*.16,4.23,.78,.07,.1,A===0?si:cn);for(let A=0;A<10;A++)o(g,S*(.21+A*.29),1.2,4.96,.145,1.29,.24,ze);o(g,1.95*S,2.82,-v/2,.82,.84,v+8,ze),o(g,1.93*S,3.27,-v/2,.72,.08,v+8,wt),o(g,1.92*S,3.32,-v/2,.29,.06,v+8,jt),o(g,1.1*S,2.42,-v/2,.65,.1,v+8,ze),o(g,2.51*S,2.72,-v/2,.29,.92,v+8,xn),o(g,2.55*S,3.18,-v/2,.4,.09,v+8,si),o(g,2.57*S,2.44,-v/2,.27,.06,v+8,jt);for(let A=0;A<34;A++){let R=-360-A*417,_=S*35,b=u(_,R)+2;o(g,_,b-12,R,6.2,25,31,cn),o(g,_,b+.82,R,7.6,.9,31,wt);for(let C=0;C<5;C++){let D=R-12+C*6;o(g,_,b+3.3,D,5.4,4,5.87,C%3?xn:ze),o(g,_-S*2.76,b+3.3,D,.23,2.55,4.69,cn),o(g,_-S*2.78,b+1.68,D,.24,.45,5.87,jt),o(g,_,b+5.56,D,4.25,.51,3.43,ze)}o(g,_,b+7.5,R+14,.46,13,.46,ze),o(g,_,b+14,R+14,.67,.85,.67,Mg,0,1);for(let C=0;C<3;C++)a(g,[_-S*2,b+.67,R+12+C*.5],[S*5,0,R+12+C*.5],.3,ze)}}for(let S=0;S>=-v;S-=12){o(g,0,2.3,S,5.25,.42,1,ze),o(g,0,2.12,S,4.76,.44,.85,wt);for(let A of[-1,1])o(g,1.82*A,.55,S,.64,3.4,.72,ze),o(g,2*A,.18,S,1.52,.75,1.88,wt)}let m=_n(i);for(let S=-30;S<145;S++){let A=-S*2;o(m,0,2.26,A,4.6,.26,.29,wt);for(let R of[-1,1]){o(m,2.31*R,2.81,A,.26,.89,1.85,wt),o(m,2.48*R,2.81,A,.13,.63,1.59,cn),o(m,1.58*R,2.84,A,.14,.66,1.94,jt);for(let _=0;_<6;_++)o(m,2.55*R,2.81,A-.65+_*.26,.1,.48,.22,jt);o(m,1.18*R,2.44,A,.42,.16,1.84,jt),o(m,1.22*R,2.55,A,.21,.08,1.86,wt),S%6===0&&(a(m,[1.84*R,1.94,A],[1.84*R,.3,A-3],.15,ze),a(m,[1.84*R,.3,A-3],[1.84*R,2,A-6],.15,ze),o(m,2.45*R,3.32,A,.31,.12,.37,Jd,0,1))}}for(let S=0;S<3400;S++){let A=(6+s()**2*166)*(s()>.5?1:-1),R=10-(S<1600?s()*300:s()*v),_=s()**5*.95+.07;l(i,4,A,u(A,R)+.05,R,_,_*(.31+s()*.56),_*1.35,s()>.52?8486521:9539209,[.22,s()*uh,s()*.32])}let p=Tg(r,i);r.finish();let x=new ga(new uo({transparent:!0,blending:Qn,depthWrite:!1})),y=new Uint8Array(4096*4);for(let S=0;S<4096;S++){let A=(S%64-31.5)/32,R=(Math.floor(S/64)-31.5)/32,_=A*A+R*R,b=Math.min(1,4*Math.exp(-120*_)+.42*Math.exp(-9*_));y.set([255,255,255,255*b],S*4)}x.material.map=new pn(y,64,64),x.material.map.magFilter=It,x.material.map.needsUpdate=!0,x.material.color.setRGB(4.1,1.28,.22),x.position.set(0,1.2,3.4),p.add(x);let M=new hr([$e(-6.5,7,14),$e(-3.2,5.52,12.7),$e(2,6.8,17),$e(19,25,63),$e(77,104,210),$e(123,174,373),$e(105,129,261),$e(19,30,67),$e(-1.3,7.62,15),$e(-4.3,6.55,12.6),$e(-12,4.6,32)]);function w(S,A,R,_){let b=Math.max(0,S-1.5-Wi.time),C=-Oh(S).d-Wi.v*b;p.position.set(0,3.76-.81*b*b,C);let D=dh(S/15),U=M.getPoint(D),O=dh((1.25-e.aspect)*1.3),G=1+Math.max(0,1.16-e.aspect)*.92,k=Kt((U.y-8)/88);x.material.opacity=k,x.scale.setScalar(.044*U.length());let Y=U.y-.81*b*b+R,V=U.x+1.4*A;e.position.set(V,Y,C+U.z*G),e.lookAt(.23*V*(1-O)+A*.8,3.9+.105*(Y-5)+R-.81*b*b,C-U.z*(.42+k*.22)*(1-.55*O)),e.rotateZ(.03+.114*k+.034*Vn(.53*S)),t.target.position.set(0,0,C-65),t.position.copy(t.target.position).addScaledVector(h,50),m.position.z=Math.max(-v+288,Math.min(-58,-Math.floor(-C/12)*12)),d.position.copy(e.position).add($e(-4550,4180,-39200)),n.position.copy(e.position),f(S)}return{scene:i,camera:e,update:w}}var hh=7438737;function ZM(i,e,t){let{box:n,pipe:s,beam:r,orb:o}=i,a=[Math.PI/2,0,0],c=_n(e,535,-1190,651);c.rotation.set(.64,.26,-.51);for(let d=0;d<7;d++){let f=84-d*51;s(c,0,0,f,29,51,ze,a),s(c,0,0,f,30,38,d%2?si:xn,a,d%2?2:0);for(let g=0;g<7;g++)s(c,0,0,f-22+g*7,31,.95,g%4?hh:cn,a);for(let g=0;g<18;g++){let v=uh*g/18;n(c,31.5*vs(v),31.5*Vn(v),f,2.45,2.5,52,g%2?wt:ze,v),n(c,33*vs(v),33*Vn(v),f-11+t()*18,4.35,5.6,t()*8+4,g%3?hh:si,v)}for(let g of[-1,1]){let v=_n(c,0,0,f);v.rotation.z=.26+.08*Vn(d),n(v,0,g*131,0,4,201,41,wt);for(let m=0;m<14;m++){let p=g*(40+m*13.62);n(v,0,p,0,5.15,13.1,37,d%2?5053717:3089192),n(v,-2.8,p,0,.8,.72,38,d%2?10043172:ze),m<6&&n(v,-2.97,p+4,0,.8,.46,36,10042898,0,1)}for(let m of[-1,1])n(v,0,g*132,20*m,5.5,209,1.6,ze);for(let m=0;m<3;m++){let p=22+m*7.5;n(c,p,-28*g,f,6.3,6.3,50,ze)}}}for(let d=0;d<7;d++){let f=uh*d/7;s(c,19*vs(f),19*Vn(f),112,7.6,16,ze,a),o(c,19*vs(f),19*Vn(f),120,7.3,7.3,7,wt),s(c,19*vs(f),19*Vn(f),118,7.8,1.5,jt,a)}let l=_n(c,-81,-44,-115);for(let d of[-1,1]){n(l,0,d*7,0,120,2,3,xn);for(let f=0;f<14;f++)r(l,[-60+9*f,-7,0],[-51+9*f,7,0],1.2,hh),r(l,[-60+9*f,7,0],[-51+9*f,-7,0],1.2,hh)}let u=_n(l,-54,0,0);s(u,0,0,0,7.2,15,cn,a),s(u,0,0,8,5.5,2,wt,a);let h=_n(u,0,43,0);s(h,0,0,0,6,13,ze,a),s(h,0,0,7.4,4,2,si,a);for(let d of[u,h]){for(let f=-1;f<=1;f++)n(d,0,21,f*4,6,42,2,13400867),s(d,-3,20,f*4,1,36,ze);for(let f=0;f<9;f++)n(d,0,7+f*3.4,0,6.5,.74,10,ze)}n(h,0,44,0,9,11,14,wt);for(let d of[-1,1])n(h,0,53,5*d,8,12,2,ze);return d=>{u.rotation.z=.46+.42*Vn(.28*d),h.rotation.z=1.43-.35*vs(.24*d)}}function Ag(){let{scene:i,camera:e,sun:t,sky:n}=Sg(39,7e4);e.near=1.35,e.updateProjectionMatrix();let s=bg(),r=$d(8334),o=_n(i),a={center:$e(),radius:Zs.r},c=gi.habitat;o.add(c);let l=c.getObjectByName("Rotor")||c;c.traverse(y=>{if(!y.isMesh)return;let M=y.material;M.name.includes("Atmosphere")&&(y.castShadow=y.receiveShadow=!1,M.depthWrite=!1,M.side=Nn,M.transparent=!0,M.opacity=.092),M.name.includes("reserve")&&(M.emissiveIntensity=.45,M.map.anisotropy=4),M.name==="Lagoon"&&(M.emissiveIntensity=.75)});let u=ZM(s,i,r),h=Sr(11120,$e(.94,.06,.88));h.position.set(13200,17e3,-21400),i.add(h);let d=new Ht(10405887,1.22);d.position.set(-3,.8,-1.2),i.add(d),t.color.setHex(16772558),t.intensity=4.12,t.position.set(1670,104,1620),t.castShadow=!0,t.shadow.mapSize.set(2048,2048),Object.assign(t.shadow.camera,{left:-566,right:566,top:566,bottom:-566,near:1450,far:3100}),t.shadow.camera.updateProjectionMatrix(),t.shadow.bias=-17e-5,t.shadow.normalBias=.23;let f=new Li(16772294,28e4,650,2);i.add(f);let g=new fr(16772555,48e4,975,1.09,.33);g.position.set(277,-66,218),g.target.position.set(0,440,0),g.castShadow=!0,g.shadow.mapSize.set(1536,1536),Object.assign(g.shadow.camera,{near:220,far:975}),g.shadow.camera.updateProjectionMatrix(),g.shadow.bias=-16e-5,g.shadow.normalBias=.16,i.add(g,g.target);let v=[];for(let y=0;y<3;y++){let M=_n(o);for(let w=0;w<5;w++){let S=Tg(s,M);S.position.z=-6.6*w}s.pipe(M,0,0,6,1.93,6,jt,[Math.PI/2,0,0]),s.pipe(M,0,0,9,1.5,1.8,ze,[Math.PI/2,0,0]);for(let w of[-1,1])s.box(M,w*7,0,6.5,12,.17,5,2306897);v.push(M)}s.finish();let m=new hr([$e(-505,-2280,1650),$e(-318,-1810,1120),$e(160,-1290,840),$e(431,-778,632),$e(282,-330,430),$e(191,-42,205),$e(222,241,71)]),p=new hr([$e(80,-43,-38),$e(-5,-51,-53),$e(-12,-76,-50),$e(-48,-32,-63),$e(-58,154,-42),$e(-118,333,12),$e(-183,437,51)]);function x(y,M,w,S){l.rotation.z=Or(y).angle,u(y);let A=S==="explore"?0:dh(y/17),R=1+Math.max(0,1.16-e.aspect)*.8;e.position.copy(m.getPoint(A)).multiplyScalar(1+(R-1)*(1-Kt((A-.3)/.42)));let _=1-.82*Kt(A);e.position.x+=M*48*_,e.position.z+=w*36*_,e.up.set(0,0,1),e.lookAt(p.getPoint(A)),e.rotateZ(.22-.46*Kt((A-.12)/.76)),n.position.copy(e.position),h.rotation.y=7292e-8*y;for(let b=0;b<v.length;b++){let C=v[b];C.position.set((b-1)*46,21*Vn(b*3.8),395+b*204-y*(8.4+b*1.2)),C.rotation.z=1.23*b+.03*y,b===0&&(C.position.set(-426+27*y,-1340+36*y,947-20*y),C.rotation.set(.76,-.16,.24))}}return{scene:i,camera:e,update:x,orbit:a,markers:()=>[o.localToWorld($e(0,0,76)),l.localToWorld($e(-500,0,0)),l.localToWorld($e(0,328,0)),o.localToWorld($e(209,-59,-81))]}}var Dt=[[0,"cabin","Twelve seats","Halcyon  /  Passenger cabin","There are twelve of us aboard. I can hear the man in front of me breathing. Somewhere inside the mountain, the coils switch on."],[14,"tunnel","Through the mountain","Meridian  /  Evacuated bore","Thirty seconds in, we\u2019re travelling at eight hundred and fifty metres a second. The tunnel turns us skyward. For an instant, I weigh seven times what I did at breakfast."],[31,"coast","Sixteen seconds","Meridian  /  Vertical ascent","My hands lift off my lap."],[47,"bank","The turn","Halcyon  /  20 km","Twenty kilometres up, we meet the air. A little pressure under the wings turns us towards the horizon. Only then do the engines light."],[62,"meridian","A timetable to orbit","Meridian  /  Earth terminal","Seven minutes later, we\u2019re in orbit. Down there, another crew is loading the next departure. The most remarkable thing about this mountain is that it keeps a timetable."],[79,"lunar","The Moon supplies the bricks","Lunar surface  /  14 km of track","See those rails? Fourteen kilometres of open track. The machines here dig aluminium out of the rock and send it up to the shipyards."],[94,"city","Between two worlds","Cis-lunar space  /  Orbital works","The first factory made parts for the second. Now they\u2019re building a city for ten thousand people. Nine tenths of its mass came from the Moon."],[111,"home","A port becomes a home","Habitat  /  The inhabited ring","My daughter came here on one of the early flights. She brought a packet of seeds. Today, for the first time, I sat in the shade of one of her trees."],[129,"river","The Earth breathes","Earth  /  The watershed","Back home, there\u2019s a valley where they would have mined the metal for these walls. Look what\u2019s growing there instead."],[142,"earthset","Our Pale Blue Dot","Earthset  /  Lunar horizon","It takes generations to build a cathedral. Sometimes, you have to go a long way to see what you\u2019ve built."]];var jM={meridian:[["Exit \xB7 20 km","The passenger meets air at 700 m/s and about 22 kPa. At the same altitude hardened freight meets 401 kPa."],["Vacuum tube","Halcyon coasts for 12 km inside the vacuum tube. The model places a clear 32 m bore inside a tapered frame with eight longitudinal members."],["Summit \xB7 8 km","The rock carries the launch reaction. The mast carries its own weight and the compression from its stays."],["Bedrock anchor","Five tiers of stays fan out to twelve rock anchors, 4.38 to 7.20 km from the centre. The model places them on exposed slopes to keep the cables above the terrain."]],bank:[["Nose \xB7 1 m radius","At 3 km/s the cargo nose sees an estimated 1.47 MW/m\xB2 peak and 7.4 MJ/m\xB2 integrated heating."],["Passenger deck","Twelve seats in six pairs. The black visor marks the top of the cabin. The visor faces downrange at exit and stays on the inside of the turn until it faces Earth."],["Wing \xB7 490 m\xB2","The lifting area includes the fuselage. The 16 m root chord belongs to the section estimate in C3. The artist chose a 24.88 m span including the edge lights."],["Hydrolox \xB7 465 s","The illustrated pair of nozzles represents 4.92 MN total in the passenger case. The thrust stays constant as mass falls."]],city:[["Transfer hub","Inbound containers approach along the spin axis. The non-rotating dock isolates orbital traffic from the turning rim."],["Deck \xB7 500 m","A 44.87 s revolution gives a nominal 1 g. The chosen radius, 320 m axial width and layout are illustrative."],["Spokes","Eight trussed connections rotate with the inhabited ring. The detailed load paths and radiation shielding remain open."],["Solar collectors","A fixed solar wing feeds the station. The adjacent foundry rejects heat through separate radiator panels."]]},Qd=[],Ya=-1;function Eg(i){let e=document.getElementById("anchors"),t=document.getElementById("detail");e.replaceChildren(),t.hidden=!0,Ya=-1,Qd=jM[i].map(([n,s],r)=>{let o=document.createElement("button");return o.className="tag",o.textContent="0"+(r+1),o.title=n,o.setAttribute("aria-label",n),o.onclick=()=>{Ya=Ya===r?-1:r,Qd.forEach((a,c)=>a.setAttribute("aria-pressed",c===Ya)),t.hidden=Ya<0,t.innerHTML="<small>"+n+"</small><p>"+s+"</p>"},e.append(o),o})}function Rg(i,e){let t=[];for(let n=0;n<i.length;n++){let s=i[n].project(e),r=Qd[n],o=(s.x+1)*.5*innerWidth,a=(1-s.y)*.5*innerHeight;r.hidden=o<15||a<15||o>innerWidth-15||a>innerHeight-15||s.z>=1||s.z<-1||t.some(([c,l])=>Math.hypot(c-o,l-a)<31),r.hidden||(t.push([o,a]),r.style.transform="translate("+Math.round(o-14)+"px,"+Math.round(a-14)+"px)")}}var JM={cabin:hg,tunnel:lg,coast:fg,bank:pg,meridian:_g,lunar:wg,city:Ag,home:rg,river:yg,earthset:mg},Nt={a:.9,e:.4,z:1,walk:14,lift:0,slide:0},Oo=Dt.map(([i,e],t)=>({start:i,key:e,end:Dt[t+1]?.[0]??153})),$M=i=>Math.max(0,Oo.findLastIndex(e=>e.start<=i));function Cg(i,e=!1){let t=new Jl({canvas:i,powerPreference:"high-performance",antialias:!1,alpha:!1});t.shadowMap.enabled=!0,t.shadowMap.type=Ia;let n=()=>new en(1,1,{type:gn,samples:2}),s=n(),r=n(),o=ig(t),a=og(t,s,r),c={},l,u,h=1,d=0,f=0,g=0,v=0,m=w=>c[w]??=JM[w]();function p(w,S,A,R,_,b){let{scene:C,camera:D,update:U,markers:O,orbit:G}=m(w.key);if(["meridian","home","bank","city"].includes(w.key)&&(C.environment=o,C.environmentIntensity={meridian:.34,home:.58,bank:.85,city:.41}[w.key]),D.aspect=l/u,U(S,A,R,_==="paused"?"film":_,Nt),_==="explore"&&G){let k=w.key==="meridian"&&Nt.summit,Y=k?new L(0,8.114,0):G.center,V=k?.64:G.radius*(w.key==="bank"?3.18:3.62);D.position.setFromSphericalCoords(V*Nt.z*Math.max(1,.86/D.aspect),Math.PI/2-Nt.e,Nt.a).add(Y),D.up.set(0,1,0),D.lookAt(Y),w.key==="city"&&D.rotateZ(-.19)}D.updateProjectionMatrix(),b.opticalCamera=D,b.contactStrength={meridian:1,lunar:.76,city:.73,coast:.75,bank:.53}[w.key]||0,t.setRenderTarget(b),t.render(C,D),_==="explore"&&O&&Rg(O(),D)}function x(){let w=Math.floor(innerWidth*Math.min(1.65,devicePixelRatio,2048/innerWidth)*h);(w!==l||Math.round(w*innerHeight/innerWidth)!==u)&&(l=w,u=Math.max(1,Math.round(l*innerHeight/innerWidth)),t.setSize(l,u,!1),s.setSize(l,u),r.setSize(l,u))}x();let y=new en(32,18,{type:gn,samples:2});for(let w of Oo)p(w,.2,0,0,"film",y);t.setRenderTarget(null),y.dispose();function M(w,S,A,R,_,b=0,C=!1){let D=_-d;d=_,!e&&D>0&&D<.135&&R!=="paused"&&v>6&&(f=D>.041?f+1:Math.max(0,f-1),g=D<.023?g+1:Math.max(0,g-1),(f>=8||g>=100)&&(h=it(h+(f>=8?-.12:.06),.54,1),f=g=0)),x();let U=$M(w),O=Oo[U],G=R==="cover"?Oo[4]:O;p(G,R==="cover"?_:R==="explore"&&(U===6||U===7)?b:w-O.start,S,A,R,s);let k=0,Y=C&&U===3?.29:.86;if(R==="film"&&O.end-w<Y&&(!e||U!==9)){let V=O.end-w;k=1-V/Y;let ne=U===9?Oo[4]:Oo[U+1];p(ne,U===9?_:0,S+V*.18,A+V*.06,U===9?"cover":"film",r)}a(k*k*(3-2*k),R==="paused"?w:_,e?Math.min(1,_/1.3,(153-_)/1.26):1),v++}return{paint:M}}var ut=i=>document.getElementById(i),tf=Er/8,QM=-88,Pg=document.body.classList,Bo=QM,mh=!0,ph=0,nf=-1,Za=0,Ka=0,fh=0,_i=0,Os,gh=!1,ef=0,Pr=new Set;function vh(){if(!Os){let i=scoreClips[0];Os=new Audio(URL.createObjectURL(new Blob([i],{type:"audio/mpeg"}))),Os.loop=!0,Os.volume=0}gh&&!document.hidden&&ut("sound").getAttribute("aria-pressed")==="true"?Os.play().catch(()=>{}):Os.pause()}function sf(i){mh=i,ut("glide").textContent=i?"Pause flight":"Resume flight",ut("glide").setAttribute("aria-pressed",i)}function rf(i){Bo=i*tf+Of[i],Za=Ka=fh=_i=0,ut("flyover").classList.remove("gone"),ut("world").animate([{opacity:.65},{opacity:1}],{duration:650,easing:"ease-out"})}Xd.forEach(([i],e)=>{let t=document.createElement("button");t.innerHTML="<i></i><span>"+i+"</span>",t.title=t.ariaLabel=i,t.onclick=()=>rf(e),ut("stops").appendChild(t)});ut("glide").onclick=()=>sf(!mh);ut("climb").onclick=()=>{_i=it(_i+28,-76,76)};ut("dive").onclick=()=>{_i=it(_i-28,-76,76)};ut("orient").onclick=()=>{Za=Ka=_i=0};ut("ambience").onclick=()=>{ut("sound").click(),ut("ambience").textContent=ut("sound").innerText.trim(),vh()};ut("wide").onclick=()=>ut("full").click();document.fullscreenEnabled||(ut("wide").hidden=!0);function Ig(){gh=!0,Pg.add("visiting"),ut("flyover").hidden=!1,ut("flyover").classList.remove("gone"),ut("ambience").textContent=ut("sound").innerText.trim(),rf(0),sf(!0),ph=performance.now(),nf=-1,vh()}function Lg(){gh=!1,Pr.clear(),ut("flyover").hidden=!0,Pg.remove("visiting"),vh()}function Dg(i,e){Za-=i*.005,Ka=it(Ka+e*.005,-1.56,1.31)}function Ng(i){_i=it(_i-i*.068,-76,76)}function Ug(i){let e=i.key.toLowerCase();e==="f"&&ut("wide").click(),e==="m"&&ut("ambience").click(),e===" "&&(i.preventDefault(),i.repeat||sf(!mh)),e==="r"&&ut("orient").click(),/^[1-8]$/.test(e)&&rf(+e-1),Pr.add(e)}addEventListener("keyup",i=>Pr.delete(i.key.toLowerCase()));addEventListener("blur",()=>Pr.clear());document.addEventListener("visibilitychange",()=>{gh&&(ph=performance.now(),vh())});function Fg(i,e,t){let n=Math.min(.16,Math.max(0,(i-ph)/1e3));ph=i;let s=(a,c)=>+Pr.has(a)-Pr.has(c),r=s("w","s")+s("arrowup","arrowdown");Bo+=n*(r?r*47:mh?Er/153:0),Math.abs(Bo)>2*Er&&(Bo%=Er),Za+=n*(s("a","d")+s("arrowleft","arrowright"))*1.09,_i=it(_i+n*29*s("e","q"),-76,76),fh+=(_i-fh)*(1-Math.exp(-n*3)),Object.assign(Nt,Bf(Bo,Za,Ka,fh));let o=Math.floor((Bo+Er*4+.53*tf)%Er/tf);if(o!==nf){nf=o;let[a,c]=Xd[o];ut("place").textContent=a,ut("story").textContent=c,ut("number").textContent="0"+(o+1)+"    /    08",[...ut("stops").children].forEach((l,u)=>l.setAttribute("aria-current",o===u))}ef+=n*(.42-ef),Os&&(Os.volume=it(ef)),ut("flyover").classList.toggle("gone",e>4700&&!t&&!Pr.size&&!document.querySelector("#flyover button:hover"))}var Rn=typeof scoreClips<"u",of,af=[],Ir,xh,cf=0,Og=!0;function Bg(i){Og=i,Ir&&Ir.gain.setTargetAtTime(i?.91:0,Ir.context.currentTime,.017)}function lf(i,e){let t=Dt[i][0];return(e?kr(t):t)+(i===2?8:1.4)}function hf(){cf++;for(let i of af)i.stop(),i.disconnect();af=[]}function kg(i,e,t,n,s){if(!Rn)return;hf();let r=cf;return of||(Ir=i.createGain(),Ir.gain.value=Og?.91:0,Ir.connect(e),xh=i.createGain(),xh.connect(t),of=Promise.all(scoreClips.map(o=>i.decodeAudioData(o.slice().buffer)))),of.then(([o,...a])=>{if(r!==cf)return;let c=n===null?0:Math.max(0,(performance.now()-n)/1e3),l=i.currentTime;function u(v,m,p){if(c>=m+v.duration)return;let x=i.createBufferSource();x.buffer=v,x.connect(p),x.start(l+Math.max(0,m-c),Math.max(0,c-m)),af.push(x)}let h=s?kr(61.5)-61.5:0,d=[[0,.43],[91+h,.43],[93+h,.7],[95+h,.44],[148+h,.44],[152+h,.75],[153+h,0]],f=xh.gain;f.cancelScheduledValues(l);let g=0;for(let v=1;v<d.length;v++){let[m,p]=d[v-1],[x,y]=d[v];m<=c&&x>c&&(g=p+(y-p)*(c-m)/(x-m))}f.setValueAtTime(g,l);for(let[v,m]of d)v>c&&f.linearRampToValueAtTime(m,l+v-c);for(let v=0;v<=(s?3:0);v++)u(o,h*v/3,xh);a.forEach((v,m)=>u(v,lf(m,s),Ir))})}var ff=[10.2,13.2,3.05,11.65,13.45,11.65,12.3,13.85,8.25,9.1],Vg=i=>Dt[i][0]+(i===2?8:1.4),xw=Math.PI*2,pf=i=>Math.max(0,Math.min(1,i));function yi(i){let e=pf(i);return e*e*(3-2*e)}var ri=(i,e,t,n,s)=>yi((i-e)/n)*yi((t-i)/s),zg=i=>440*2**((i-69)/12),ln,Ja,zi,Hg,_h=!1,Gg=!1,df=-1,uf=0,ja=[[0,35,47,54,57,62,66,69,74,76],[7,31,43,50,57,59,66,74,71,69],[14,38,50,57,62,64,69,66,69,74],[20,35,47,54,57,62,66,76,74,71],[25,33,45,52,59,62,69,69,71,76],[31,38,50,57,62,66,69,78,76,74],[47,40,47,55,59,62,67,71,74,76],[53,31,43,50,57,59,62,67,69,74],[57,33,45,52,57,62,64,71,76,81],[61.5,38,50,57,61,64,66,78,76,74],[68,37,45,52,57,61,64,69,73,76],[74,35,47,54,57,62,66,74,71,66],[79,28,47,52,55,59,62,67,71,74],[84,31,43,50,57,59,66,69,74,78],[89,33,45,52,57,62,64,76,81,78],[94,38,50,57,62,66,69,69,74,76],[99,37,45,52,57,61,64,78,76,73],[104,35,47,54,57,62,69,74,81,83],[111,31,43,50,55,59,66,83,81,78],[117,38,50,54,57,62,64,74,69,66],[123,40,47,52,55,59,66,71,74,76],[129,31,43,50,57,59,66,78,74,71],[135,33,45,52,57,61,64,69,73,76],[142,38,50,57,62,64,66,69,74,76],[153,38,50,57,62,64,66,74,69,62]];function eb(i){let e=i,t=1273,n=()=>(t=t*16807%2147483647)/2147483647;function s(J,Le){return J.connect(Le),J}function r(J,Le=0){let I=s(e.createGain(),J);return I.gain.value=Le,I}function o(J,Le){let I=s(e.createStereoPanner(),J);return I.pan.value=Le,I}function a(J,Le,I,Ne){let xe=s(e.createBiquadFilter(),J);return xe.type=Le,xe.frequency.value=I,xe.Q.value=Ne,xe}function c(J,Le,I="sine",Ne=0){let xe=s(e.createOscillator(),J);return typeof I=="string"?xe.type=I:xe.setPeriodicWave(I),xe.frequency.value=Le,xe.detune.value=Ne,xe.start(),xe}function l(...J){let Le=new Float32Array(J.length+1),I=new Float32Array(J.length+1);return I.set(J,1),e.createPeriodicWave(Le,I)}function u(J,Le=0){let I=e.createBuffer(2,Math.round(e.sampleRate*J),e.sampleRate);for(let Ne=0;Ne<2;Ne++){let xe=I.getChannelData(Ne);for(let Me=0;Me<xe.length;Me++){let ae=Me/e.sampleRate;xe[Me]=(2*n()-1)*(Le?Math.exp(-ae*Le)*yi(ae/.027):1)}}return I}let h=u(3.23);function d(J,Le){let I=s(e.createBufferSource(),J);return I.buffer=h,I.loop=!0,I.playbackRate.value=Le,I.start(),I}Ja=r(e.destination,Gg?0:1),zi=r(Ja);let f=s(e.createWaveShaper(),zi);f.curve=Float32Array.from({length:4097},(J,Le)=>.84*Math.tanh((Le/2048-1)*1.36));let g=a(Rn?r(f,.56):f,"highpass",24,.7),v=s(e.createConvolver(),a(r(g,.39),"lowpass",4600,.54));v.buffer=u(3.15,2.12);let m=a(g,"lowpass",5200,.45);Rn?m.disconnect():m.connect(v);let p=a(m,"lowpass",1600,.56),x=l(1,.51,.24,.065,.041,.028,.013,.008),y=l(1,.43,.265,.17,.098,.061,.053,.029,.028,.016,.013,.009),M=l(1,.29,.115,.08,.046,.03,.017),w=l(1,.17,.12,.27,.02,.07),S=[];for(let J=0;J<2;J++){let Le=r(p),I=[];for(let Ne=0;Ne<6;Ne++){let xe=r(Le,[.156,.103,.085,.078,.058,.047][Ne]),Me=[];for(let ae=0;ae<3;ae++){let rt=o(r(xe,ae===1?.47:.34),(ae-1)*(Ne<2?.31:.83)),me=c(rt,110,Ne<2?x:y,(ae-1)*5.5+n()-.5);c(r(me.detune,Ne<2?1.4:3.1),.21+.65*n()),Ne>=3&&c(r(me.detune,1.65),4.62+n()*.67),Me.push(me)}I.push(Me)}S.push({parts:I,level:Le,note:-1})}let A=[];for(let J=0;J<6;J++){let Le=r(o(m,(J%3-1)*.36)),I=c(Le,440,M,-1.7),Ne=c(r(Le,.29),880,w,3.1);A.push({amp:Le,toneA:I,toneB:Ne,note:-1})}let R=r(g),_=c(r(R,.092),49,x),b=c(r(R,.068),51),C=c(r(R,.028),98,y),D=r(g);d(a(D,"lowpass",233,.76),.76);let U=r(g);d(a(U,"bandpass",420,2.8),1.18);let O=r(g),G=a(O,"lowpass",790,.57);d(G,.84);let k=r(g),Y=a(k,"lowpass",198,.79);d(Y,.55),d(a(r(k,.24),"bandpass",385,.65),.92);let V=c(r(k,.065),44,x),ne=r(g);d(a(ne,"bandpass",735,.52),.73),d(a(r(ne,.22),"bandpass",4700,.83),1.17);let le=r(o(g,-.6)),ye=r(o(g,.48)),He=c(le,2200),ot=c(ye,2750),dt=r(m),nt=c(dt,164,M),Z=-2,K=0;function re(J,Le,I=.035){let Ne=e.currentTime;J.cancelScheduledValues(Ne),J.setTargetAtTime(Le,Ne,I)}function Ue(J,Le){J.frequency.setValueAtTime(zg(Le),e.currentTime)}function Ee(J,Le,I,Ne,xe,Me){let ae=ja[J],rt=S[Le];rt.note!==J&&(rt.parts.forEach((Qe,P)=>Qe.forEach(T=>Ue(T,ae[1+P]))),rt.note=J);let me=.94+.06*Math.cos(.72*e.currentTime);re(rt.level.gain,I*xe*me,.075);let Ve=Ne-ae[0],Rt=(ja[J+1]?.[0]??159)-ae[0];for(let Qe=0;Qe<3;Qe++){let P=A[Le*3+Qe],T=ae[Qe+7];P.note!==T&&(Ue(P.toneA,T),Ue(P.toneB,T+12),P.note=T);let z=Me?(e.currentTime+Le*.88)%8.25-Qe*2.27-.45:Ve-.48-Rt*(Qe===0?0:Qe===1?.27:.48),q=yi(z/.083)*Math.exp(-Math.max(0,z)*.86);re(P.amp.gain,q*I*(Ne>110?.091:.052),.024)}}return(J,Le)=>{let I=e.currentTime;for((J<Z||J>Z+.65)&&(K=0,Z>=0&&(zi.gain.cancelScheduledValues(I),zi.gain.setValueAtTime(0,I))),Z=J;K+1<ja.length&&J>=ja[K+1][0];)K++;let Ne=J-ja[K][0],xe=yi(Ne/1.85),Me=ri(J,53,61.5,.29,.16),ae=ri(J,0,31,5,.76),rt=ri(J,84,119,17,12),me=Le<.3,Ve=.75+.29*ae+.22*Me+.59*rt,Rt=me?.83+.17*Math.sin(.46*I):1;if(re(p.frequency,930+ae*1150+650*Me+1550*rt+210*Math.cos(.6*I),.14),Ee(K,K%2,K?Math.sin(xe*Math.PI/2):1,J,Ve*Rt,me),K)Ee(K-1,1-K%2,Math.cos(xe*Math.PI/2),J,Ve*Rt,me);else{re(S[1].level.gain,0);for(let be=3;be<6;be++)re(A[be].amp.gain,0)}let Qe=pf(J/30.5),P=ri(J,14,31,7,4),T=47+31*Qe+8*P;re(R.gain,ae*(.48+.59*Qe)),re(_.frequency,T),re(b.frequency,T+1.75+Qe*2.35),re(C.frequency,2*T+Qe*103),re(D.gain,ae*(.33+.27*P)),re(U.gain,ae*(.19+.14*Math.sin(4*J+.05*J*J))),re(O.gain,ri(J,47,58,.42,6)*.53),re(G.frequency,410+yi((J-47)/5)*1290),re(k.gain,Me*(.8+yi((J-53)/8)*.44)),re(Y.frequency,133+147*yi((J-53)/8)+20*Math.sin(I*8.4)),re(V.frequency,35+17*yi((J-53)/8)+.8*Math.cos(I*9.2));let z=J-79,q=Math.floor(z/.625);re(nt.frequency,zg([52,59,66,59,62,66,71,74][q&7]),.012),re(dt.gain,ri(J,79,98,2,4)*.051*Math.exp(-5*(z-q*.625)),.025);let $=ri(J,111,142,2.5,1.7);re(ne.gain,$*(.075+.097*yi((J-126)/5))*(.83+.17*Math.sin(I*.93)));let X=(J+1.77)%6.33,Te=(J-.72)%5.96;re(le.gain,$*.011*(ri(X,0,.34,.043,.2)+ri(X,.37,.67,.044,.16)),.019),re(He.frequency,1820+385*yi(X/.22)+130*Math.sin(X*32),.016),re(ye.gain,$*.006*ri(Te,.72,1.4,.14,.29),.022),re(ot.frequency,2320+460*Math.sin(Te*11)+110*Math.cos(Te*46),.015);let oe=J>=31&&J<47,we=ri(J,0,153,1.7,4.1)*(1-ri(J,30.18,47.92,.72,.92));oe?(zi.gain.cancelScheduledValues(I),zi.gain.setValueAtTime(0,I)):re(zi.gain,we,.024)}}function yh(i,e,t=e,n=!1){if(_h=i,!i){if(Rn&&hf(),ln){let s=ln.currentTime;zi.gain.cancelScheduledValues(s),zi.gain.setTargetAtTime(0,s,.014),clearTimeout(uf),uf=setTimeout(()=>{!_h&&ln.state==="running"&&ln.suspend().catch(()=>{})},220)}return}if(clearTimeout(uf),!ln){if(!globalThis.AudioContext)return;ln=new AudioContext,Hg=eb(ln)}(ln.state==="suspended"||ln.state==="interrupted")&&ln.resume().catch(()=>{}),df=-1,Rn&&kg(ln,Ja,zi,t,n),Number.isFinite(e)&&mf((performance.now()-e)/1e3,!0,1)}function Wg(i){if(Gg=i,ln){let e=ln.currentTime;Ja.gain.cancelScheduledValues(e),Ja.gain.setTargetAtTime(i?0:1,e,.021)}}function mf(i,e,t=1){if(ln){if(!e){_h&&yh(!1);return}_h||yh(!0),!(ln.currentTime-df<.013)&&(df=ln.currentTime,Hg(pf(i/153)*153,t))}}var Xg=["Bore","Bank","Burn","Freight","Moon","Cities","Limits","Source"],hn={degrees:20,length:18,n:4,alt:20,wing:0,nose:1,seconds:2.5,elapsed:210,dry:10,duty:7300,eff:70,price:3,interval:1,amort:500,capex:20,track:20,year:4,pax:.5,availability:90,local:1,housing:22.5,section:"E"},un=i=>"<p>"+i+"</p>",ks=(i,e)=>"<small>"+i+"</small><h3>"+e+"</h3>",zo=i=>'<div class="tiles">'+i.map(([e,t])=>"<div><label>"+e+"</label><b>"+t+"</b></div>").join("")+"</div>",xs=i=>"<dl>"+i.map(([e,t])=>"<dt>"+e+"</dt><dd>"+t+"</dd>").join("")+"</dl>",Dr=(...i)=>'<nav class="refs">'+i.map(e=>'<button data-ref="'+e+'">Appendix '+e+" \u2197</button>").join("")+"</nav>",qg=(i,e)=>'<figure><svg viewBox="0 0 440 198">'+i+"</svg><figcaption>"+e+"</figcaption></figure>",$a=(i,e,t,n,s="#597483",r="")=>'<line stroke="'+s+'" x1="'+i+'" x2="'+t+'" y1="'+e+'" y2="'+n+'" '+r+"/>",Bs=(i,e,t,n="#bed1dd",s="start")=>'<text fill="'+n+'" x="'+i+'" y="'+e+'" text-anchor="'+s+'">'+t+"</text>",Yg=(i,e,t=2)=>'<path d="'+i+'" stroke="'+e+'" stroke-width="'+t+'" fill="none"/>',Lr="#ffd396",ko="#7ed9ec",gf="#fff9ec",Mi=(i,e,t)=>'<label class="select">'+e+'<select data-param="'+i+'">'+t.map(([n,s])=>"<option "+(hn[i]==n?"selected":"")+' value="'+n+'">'+s+"</option>").join("")+"</select></label>",bi=(i,e,t,n,s,r)=>'<label class="slider">'+e+'<output data-value="'+i+'">'+hn[i]+"</output>"+r+'<input type="range" data-param="'+i+'" min="'+t+'" max="'+n+'" step="'+s+'" value="'+hn[i]+'"></label>';function Mh(i,e,t,n,s){let r="";for(let o=0;o<5;o++)r+=$a(14,13+o*39,426,13+o*39,"#304557");for(let[o,a]of i){let c="";for(let l=0;l<=120;l++)c+=(l?" L":"M")+(14+412*l/120)+" "+(169-156*it(o(l/120)));r+=Yg(c,a,2.3)}return e!==null&&(r+=$a(14+e*412,5,14+e*412,171,gf,'stroke-dasharray="3,3"')),qg(r+Bs(14,189,t)+Bs(426,189,n,"#bed1dd","end"),s)}var tb=()=>{let{degrees:i,length:e}=hn,t=Df(i,e*1e3),n=i*Math.PI/180,s=4.75,r=qo*Math.cos(n)/1e3+t.run/1e3,o=f=>201+(r-f/1e3)*s,a=f=>106-f/1e3*s,c=o(t.run),l=a(t.lower),u=o(0),h=$a(5,a(0),435,a(0))+Bs(7,a(0)-6,"Sea level")+$a(201,a(t.entrance),c,l,Lr),d="";for(let f=0;f<=60;f++){let g=n+(Math.PI/2-n)*f/60;d+=(f?" L":"M")+o(t.r*(1-Math.sin(g)))+" "+a(8e3-t.r*Math.cos(g))}return h+=Yg(d,Lr)+$a(u,a(8e3),u,a(2e4),ko,'stroke-width="3"'),h+=Bs(u+9,15,"20 km",ko)+Bs(u+9,a(8e3)+4,"8 km",ko)+Bs(192,a(t.entrance)+4,"Entry  "+Q(t.entrance/1e3,2)+" km",Lr,"end")+Bs(16,23,"Meridian",gf)+Bs(16,42,"Equal scales"),qg(h,"Circular comparison from Appendix E. The line shows why the proposed bore still needs a site and a different path.")+zo([["Entrance altitude",Q(t.entrance/1e3,2)+" km"],["Arc rise",Q(t.rise/1e3,2)+" km"],["Radius",Q(t.r/1e3,2)+" km"],["At 852 m/s",Q(t.peak,2)+" g"]])+un(t.entrance<0?"This geometry puts the entrance below sea level. A shorter turn reduces the rise and raises the radial load.":"The entrance clears sea level. The grade, combined loads and geology still need a site analysis.")+ks("Reference ride","From rock to vacuum")+xs([["Net push over "+Q(qo/1e3,2)+" km","3 g \xB7 "+Q(Ti,2)+" s"],["18 km bend \xB7 constant speed","852 m/s \xB7 "+Q(Ms,2)+" s"],["12 km unpowered climb",Q(bs,2)+" s"],["Speed after gravity loss",Q(Math.sqrt(Yn**2-2*9.80665*12e3),2)+" m/s"]])+Mh([[f=>Bh(f)/7,Lr]],null,"0 s \xB7 3.05 g","21.13 s \xB7 3.05 g","Illustrated turn. Average "+Q(rc,3)+" g and a 7 g peak give 70\xB0 in 18 km. Radial acceleration alone does not establish the load felt by a passenger.")+un("The reference ride uses a cosine variation in curvature. The circular comparison above has constant curvature. Neither resolves the terrain problem. The coils hold speed against gravity through the passenger turn. Freight continues to accelerate.")+un("At the 8 km summit, the main reaction stays in the rock. The compression mast carries its own weight and the pull of the stays. The model surrounds a 32 m clear bore with a tapered truss. The lowest stay in each of twelve directions determines where its anchorage can reach rock without crossing a ridge. Five tiers share the same twelve sites. Wind, thermal bowing, vacuum joints and alignment remain open.")+Dr("E","F","F2")};function nb(){let{n:i,alt:e,wing:t,nose:n,seconds:s}=hn,r=t?oc(i,e,3e3,.3,2,n):oc(i,e,2e3,.5,1.5,n),o=Math.exp(-s/r.tau);return zo([["Exit pressure",Q(r.q/1e3,1)+" kPa"],["Peak lift",Q(r.lateral/9.80665,2)+" g"],["Full lift impulse",Q(r.side,0)+" m/s"],["Lift and drag",Q(r.combined,2)+" g"]])+Mh([[a=>Math.exp(-30*a/r.tau),ko],[a=>Math.exp(-15*a/r.tau),Lr],[a=>1-Math.exp(-30*a/r.tau),gf]],s/30,"Exit \xB7 100% load","30 seconds","Blue shows force, gold shows nose heating and white shows accumulated lift impulse. All three curves use their own peak as 100%.")+xs([["Lift impulse so far",Q(r.gain(s))+" m/s"],["Instantaneous q",Q(r.q*o/1e3)+" kPa"],["Nose heat flux now",Q(r.heat*Math.sqrt(o)/1e6,3)+" MW/m\xB2"],["Integrated heat to infinity",Q(r.heatTotal/1e6,2)+" MJ/m\xB2"],["Exit lift / drag",Q(r.F/1e6)+" / "+Q(r.D/1e6)+" MN"],["Wing root \xB7 4 m lever",Q(r.F*2/1e6)+" MN\xB7m"],["Ideal section stress",Q(r.stress/1e6)+" MPa"],["Limit in tunnel, separate",r.limit+" g"]])+un("At "+e+" km the model uses "+Q(r.rho,3)+" kg/m\xB3. Pressure is \xBD\u03C1v\xB2. The lift impulse follows F\u2080\u03C4(1 \u2212 exp(\u2212t/\u03C4))/m with \u03C4 = 7,500/v = "+Q(r.tau,2)+" s. The heat estimate uses Sutton\u2013Graves at the selected nose radius.")+un("Halcyon leaves the tube with its visor facing downrange. The nose follows the first lift impulse toward the horizon. As the flight path levels, the canopy faces Earth and the graphite heat shield faces space. The reference pulse estimates the change in velocity. Passenger loads require a separate calculation.")+un("The pulse holds speed and direction fixed. The "+Q(r.dv/1e3)+" km/s engine budget belongs to the 20 km case and stays fixed in this sensitivity test. The gain excludes gravity and drag. A large change requires solving the trajectory again.")+xs([["After burn","100 t"],["Exit mass",Q(r.mass,1)+" t"],["Wing area",Q(r.S,1)+" m\xB2"],["Engine propellant",Q(r.prop)+" t"],["Saving vs kerolox",Q(r.saving*100)+"%"]])+Dr("A","C2","C3","D")}function ib(){let i=Br(hn.elapsed),e=hn.elapsed;return zo([["Vehicle mass",Q(i.mass,2)+" t"],["Thrust / weight",Q(i.accel,3)+" g"],["Engine \u0394v",Q(i.delta/1e3,3)+" km/s"],["Propellant left",Q(i.mass-100,2)+" t"]])+Mh([[t=>Br(420*t).mass/Mn.mass,ko],[t=>Br(420*t).accel/Br(420).accel,Lr]],e/420,"Ignition \xB7 553 t","Cutoff \xB7 100 t","Blue is gross mass relative to ignition. Gold is thrust acceleration relative to cutoff. The engine switches off after 420 seconds.")+xs([["Vacuum Isp","465 s"],["Mass flow",Q(i.flow*1e3,0)+" kg/s"],["Constant thrust",Q(i.thrust,3)+" MN"],["Thrust acceleration","0.907 \u2192 5.017 g"],["Circular speed at 200 km",Q(If,3)+" km/s"]])+ks("Flight constraint","What keeps Halcyon aloft?")+un("Eleven seconds after exit the ideal bank has supplied "+Q(Mn.gain(11))+" m/s sideways. The entire ideal climb supplies "+Q(Mn.side)+" m/s. Gravity alone would put the vehicle at "+Q((2e4+700*11-9.80665*11**2/2)/1e3,2)+" km at ignition.")+un("Without thrust or drag, 700 m/s buys "+Q(2*700/9.80665,0)+" seconds above the exit, versus 420 seconds of burn. The film follows the proposed outcome. Altitude and pitch after ignition are interpolated. The displayed \u0394v is exhaust speed times ln(initial mass / current mass). It cannot establish orbital insertion.")+ks("100 t after burn","Where the saving comes from")+xs([["9.2 km/s kerolox \xB7 380 s",Q(Fh,0)+" t"],["Switch to 465 s hydrolox",Q((Ks(9200)-1)*100,0)+" t"],["Reduction to 7.7 km/s",Q((Ks(7700)-1)*100,0)+" t"],["Cargo bank to 7.2 km/s",Q((Ks(7200)-1)*100,0)+" t"]])+Dr("B","C","D2")}function sb(){let{duty:i,dry:e,price:t,interval:n,amort:s,capex:r,eff:o}=hn,a=Nf(i,e/100,o/100),c=50*8760/n,l=r*1e9/(c*1e3*30);return zo([["Payload fraction",Q(a.fraction*100,2)+"%"],["Mass ratio",Q(a.R,3)],["Threshold dry mass",Q(100/a.R,2)+"%"],["Annual cargo \xB7 G",Q(c,0)+" t"]])+(a.viable?xs([["Launch per kg delivered",Q(a.gross,2)+" kg"],["Propellant per kg delivered",Q(a.prop,2)+" kg"],["H\u2082 / O\u2082",Q(a.hydrogen,2)+" / "+Q(a.oxygen,2)+" kg"],["Launcher draw",Q(a.launch)+" kWh/kg"],["Propellant production",Q(a.fuel)+" kWh/kg"],["Total electricity",Q(a.total)+" kWh/kg"],["Energy alone","$"+Q(a.total*t/100,2)+"/kg"]]):'<p class="warning">No deliverable payload. The empty stage consumes the entire post-burn allowance. Energy per delivered kilogram is undefined.</p>')+un("The payload fraction is 1/R \u2212 dry fraction. This calculation uses 3 km/s exit, 20 km elevation, 465 s Isp, 5.5 parts oxygen per part hydrogen and the upper processing inputs from M.")+ks("Separate operating examples","From a pulse to a port")+xs([["Kinetic energy \xB7 G at 541 t","2.44 TJ per departure"],["Pulse \xB7 15 seconds","162 GW mechanical"],["Gross at 60% \xB7 G","1.13 GWh per departure"],["30 yr facility \xB7 50 t flights","$"+Q(l,2)+"/kg"],["$500M ship \xB7 100 t flights","$"+Q(5e3/s,2)+"/kg"]])+un("The facility example uses a 50 t payload per departure. The vehicle example uses 100 t. Capital figures exclude financing, labour, inspections and maintenance. The essay\u2019s first-generation $100\u2013300/kg is a budget, not a measured fare.")+Dr("G","K","M","Q")}function rb(){let{track:i,eff:e,price:t}=hn,n=Wi.v,s=n*n/2,r=s/36e5*100/e;return zo([["Open rail",Q(s/(i*9.80665)/1e3,2)+" km"],["To escape speed",Q(n/(i*9.80665),2)+" s"],["Electricity",Q(r,3)+" kWh/kg"],["Cost of throw",Q(r*t,2)+" \xA2/kg"]])+Mh([[o=>o*o,Lr],[o=>o,ko]],null,"Start","2.38 km/s","Blue is the fraction of release velocity. Gold is the fraction of track traversed under constant acceleration.")+un("The animation uses the 20 g case. Surface gravity on the Moon is 1.62 m/s\xB2, but the acceleration in the table is measured in Earth gravities. The rail is open to vacuum. The price stops at escape and excludes capture.")+ks("Apollo sample mix","The greater power bill")+xs([["Bound oxygen / silicon","45% / 21%"],["Aluminium / calcium","11% / 11%"],["Iron / magnesium","6% / 5%"],["Other elements","1%"],["Launch \xB7 500 Mt/yr at 70%","63.9 GW"],["Processing \xB7 30\u2013100 kWh/kg","1.7\u20135.7 TW"]])+un("This is one regolith mix. The heavy processing case is speculative. A 2.6 s round trip to Earth suits supervision. Machines still have to close their own control loops.")+Dr("H","J","P")}function ob(){let{year:i,pax:e,availability:t,housing:n,local:s}=hn,r=kh(i,e,t/100,n,s);return zo([["New places a year",Q(r.places,2)+" M"],["Industrial goods",Q(r.goods,2)+" Mt/yr"],["With passengers",Q(r.demand,2)+" Mt/yr"],["Hourly launchers",r.launchers]])+xs([["Lunar exports",r.L+" Mt/yr"],["Parts per resident",Q(r.parts,3)+" t"],["Assumed Earth lift",r.capacity+" Mt/yr"],["Capacity / goods only",Q(r.capacity/r.goods,2)+"\xD7"],["Launchers for goods alone",r.goodsOnly],["Cumulative housing since 2070",Q(r.built,1)+" M"],["Lunar launch only",Q(r.moon,1)+" GW"],["Earth goods \xB7 116 kWh/kg",Q(r.average,1)+" GW"],["PV at 34% to 21.4%",Q(r.average/.34,0)+"\u2013"+Q(r.average/.214,0)+" GW"]])+un("Each launcher delivers 100 t per available hour. Imports fall as workshops mature. The floor is 0.25 t per person, with a halfway point at 100 Mt/yr. The housing estimate integrates straight lines between export milestones. It assumes all required imports arrive.")+ks("Two construction cases","A ring for ten thousand")+un("The opening city weighs 150,000 t, of which 135,000 t comes from the Moon. Appendix L separately uses 225,000 t of lunar material per city. At 500 m radius, a "+Q(Or(0).period,2)+" s rotation gives 1 g at the deck. The radius, 320 m width, 130 m vault and eight districts are visual assumptions. Their structure, water inventory and mass have not been sized against this budget.")+un("With the heavier design, 500 Mt/yr held from 2150 to 2200 yields total housing for "+Q(kh(5).built/1e3,2)+" billion, short of the 3.3 billion illustration. A place to live and a fare to reach it are separate constraints.")+Dr("L","O","P")}function ab(){return[["The bore","A 70\xB0 circular turn does not fit the reference summit without a deeply buried entrance. The animated curve illustrates load scheduling. A surveyed route remains unresolved.","E"],["The pylon","Sustained tension differs from a dynamic fibre test. The author proposes reconsidering the 20 km exit if commercial fibres have yet to exceed roughly 10 GPa sustained by 2045. Phase Zero trades the pylon for roughly 2,400 kPa at 8 km.","F2"],["The flight","A seven-minute burn is longer than the unpowered passenger arc. The velocity budget needs a powered trajectory, structural margins and a reusable thermal system.","C3"],["The fare","The author\u2019s 2040 test compares sustained prices with $200/kg and $50/kg. Cheap competing launch could remove the economic case for fixed works until volumes grow.","K"],["The atmosphere","The 2035 ozone test concerns a tenfold increase in hydrocarbon activity. Upper-stage water, re-entry metals, land, water supply and orbital debris remain costs. A recovering river is a possible outcome.","N"],["The foundry","A four-cent throw leaves out processing. Early oxygen prototypes near 400 kWh/kg would need at least an order of magnitude improvement in the author\u2019s scenario.","P"],["The rendering","The cameras, geography, surface detail, projected flight after ignition and family story are illustrative. The Halcyon concept is approximately 42 \xD7 24.88 \xD7 8 m, with a 16 m root chord, 1 m nose radius and the shared 490 m\xB2 planform. The twelve cradles tip from 18\xB0 to flat. Both cockpit styling and the 32 m bore are assumptions. Earthset uses a moving viewpoint and compressed time.","R"]].map(([i,e,t])=>ks("Design review",i)+un(e)+Dr(t)).join("")}function cb(i){let e=Mi("wing","Wing",[[0,"2,000 N/m\xB2 \xB7 C\u1D38 0.5 \xB7 L/D 1.5"],[1,"3,000 N/m\xB2 \xB7 C\u1D38 0.3 \xB7 L/D 2"]]),t=bi("eff","Efficiency",60,70,1,"%")+bi("price","Power price",1,10,.5,"\xA2/kWh");return[bi("degrees","Entry angle",0,45,1,"\xB0")+bi("length","Arc length",8,22,.5," km"),Mi("n","Load",Uh.map(([n,s],r)=>[r,n+" \xB7 "+s+" m/s"]))+e+bi("alt","Exit altitude",15,30,.5," km")+bi("nose","Nose radius",.5,2,.1," m")+bi("seconds","After exit",0,30,.1," s"),bi("elapsed","Burn elapsed",0,420,1," s"),Mi("duty","Engine duty",[[7200,"7.2 km/s \xB7 D"],[7300,"7.3 km/s \xB7 M"],[7700,"7.7 km/s \xB7 K"]])+bi("dry","Dry fraction",8,22,.5,"%")+t+Mi("interval","Departures",[[1,"Hourly"],[6,"Every six hours"],[24,"Daily"]])+Mi("amort","Vehicle uses",[50,100,500,2e3].map(n=>[n,n]))+Mi("capex","Facility",[[20,"$20 billion"],[50,"$50 billion"]]),Mi("track","Acceleration",[10,20,30,50].map(n=>[n,n+" g"]))+t,Mi("year","Year",[1,2,3,4].map(n=>[n,Ys[n][0]]))+Mi("housing","Lunar mass",[[22.5,"22.5 t/person \xB7 L"],[13.5,"13.5 t/person \xB7 first city"]])+Mi("local","Earth imports",[[1,"Learning curve"],[0,"Hold at 1.5 t/person"]])+bi("pax","Passenger mass",0,2,.1," t")+bi("availability","Availability",50,100,1,"%"),"",Mi("section","Appendix",appendixText.map(n=>[n.id,n.id+" \xB7 "+n.title]))][i]}var lb={...hn};function Zg(i,e){let t=["Can the curve fit?","The exit pulse","Seven minutes to orbit","Payload and power","The lunar mass driver","How fast can a city fill?","What could stop the Bridge?","Technical appendix"];function n(s,r){let o=()=>i.querySelector("#results");function a(){o().innerHTML=s===7?appendixText.find(c=>c.id===hn.section).html:[tb,nb,ib,sb,rb,ob,ab][s]()}i.innerHTML='<nav class="tabs">'+Xg.map((c,l)=>'<button data-tab="'+l+'" aria-pressed="'+(s===l)+'">'+c+"</button>").join("")+"</nav>"+ks("Bridge to Infinity \xB7 "+Xg[s],t[s])+'<div id="inputs">'+cb(s)+"</div>"+(s<6?'<button id="reset">Reset assumptions \u21BA</button>':"")+'<div id="results" class="'+(s===7?"manuscript":"")+'"></div>',a(),i.closest("dialog").scrollTop=0,r&&i.querySelector("#ref-"+r)?.scrollIntoView({block:"center"}),i.oninput=c=>{let l=c.target.dataset.param;if(!l)return;hn[l]=l==="section"?c.target.value:+c.target.value;let u=i.querySelector('[data-value="'+l+'"]');u&&(u.textContent=hn[l]),a()},i.onclick=c=>{let l=c.target.closest("button,a");l&&(l.dataset.tab&&n(+l.dataset.tab),l.id==="reset"&&(Object.assign(hn,lb),n(s)),l.dataset.ref&&(c.preventDefault(),hn.section=l.dataset.ref,n(7,l.dataset.num)))}}n(e)}var ge=i=>document.getElementById(i),ai=document.body.classList,Ur=ge("world"),_s=()=>performance.now(),ec=i=>[Math.floor(i/60),Math.floor(i%60)].map(e=>String(e).padStart(2,"0")).join(":"),$g=i=>Dt[i+1]?.[0]??153,Ws=i=>Dt.findLastIndex(e=>e[0]<=i),Wn=!0,nn=!1,Hn=!1,lt=0,_f=0,yf=0,Mf=-1,Sh=!1,zs=!1,Ho=!0,Jt=null,Qg=0,e0=0,vf=0,xf=0,Hs=!1,Vs=Rn,Qa=!1,Go,Mt=4,t0=0,bf="",Kg="",Th=!0,Vi=ge("panel"),Gn=ge("seek"),oi=(i,e)=>{ge(i).textContent!==e&&(ge(i).textContent=e)},jg=Dt.map(i=>i[4].match(/[^.?!]+[.?!]+/g).flatMap(e=>{let t=e.trim().split(" ");if(t.length<13)return[e.trim()];let n=Math.ceil(t.length/2);return[t.slice(0,n).join(" "),t.slice(n).join(" ")]})),wh=window.speechSynthesis;function n0(){let i=wh?.getVoices().filter(e=>e.localService&&/^en\b/.test(e.lang))||[];return i.find(e=>/premium|enhanced|Samantha|Daniel/i.test(e.name))||i[0]}function i0(){Rn?(ge("voice").title="Original narration (V)",ge("voice").setAttribute("aria-label","Original narration"),ge("voice").setAttribute("aria-pressed",Vs)):ge("voice").hidden=!n0()}wh?.addEventListener("voiceschanged",i0);i0();function Ah(){Vs&&!Rn&&wh?.cancel(),bf=""}function hb(i){let e=Rn?(Gs(lt)-lf(i,Hs))/ff[i]:(lt-Vg(i))/ff[i],t="";if(e>=0&&e<1){let n=0;t=jg[i].find(s=>(n+=s.length+1)>e*Dt[i][4].length)||jg[i].at(-1)}if(!Rn&&i===3&&(t=lt<47.7?"":lt<50.1?"Twenty kilometres up, we meet the air.":lt<53?"The wings start to turn us towards the horizon.":lt<55.8?"Only then do the engines light.":lt<59?"Seven minutes of thrust as the tanks empty.":lt<61.5?"Five g in the final seconds.":"Cutoff."),!Rn&&Vs&&nn&&!zs&&i!==2&&t&&t!==bf){let n=new SpeechSynthesisUtterance(t);n.voice=n0(),n.rate=1.05,n.volume=.9,wh.speak(n),bf=t}ai.toggle("subtitles",!!t&&Ho),oi("caption",Ho?t:"")}var ub=Dt.map(([i],e)=>{let t=document.createElement("div");return t.style.flex=$g(e)-i,ge("bars").append(t),t});function ys(){yf=_s(),ai.remove("quiet")}var Gs=i=>Hs?kr(i):i,Jg=i=>Hs?Lf(i):i;function Cn(i,e=lt){Go&&(ys(),Wn=!1,ai.remove("cover"),nn=i,lt=it(e,0,153),_f=_s()-Gs(lt)*1e3,ge("play").innerHTML='<svg viewBox="0 0 24 24"><path fill="currentColor" d="'+(i?"M6 4h4v16H6zM14 4h4v16h-4z":"M6 4l13 8-13 8z")+'"/></svg>',Ah(),yh(i,_s()-lt*1e3,_f,Hs))}function Eh(i=!1){Cn(!1,0),Wn=!0,ai.add("cover"),ai.remove("subtitles"),Mf=-1,oi("caption",""),ge("begin").querySelector("span").textContent=i?"Play again":"Begin journey"}function Nr(i){if(i>=10){Eh(!0);return}Cn(!0,Dt[Math.max(0,i)][0])}ge("begin").onclick=()=>Nr(0);ge("brand").onclick=()=>Eh();ge("play").onclick=()=>Cn(!nn,lt>=153?0:lt);ge("prev").onclick=()=>Nr(Ws(lt)-1);ge("next").onclick=()=>Nr(Ws(lt)+1);ge("sound").onclick=()=>{zs=!zs,Wg(zs),Ah(),ge("sound").setAttribute("aria-pressed",!zs),ge("sound").querySelector("span").textContent=zs?"Sound off":"Sound on",zs&&!Ho&&ge("cc").click()};ge("cc").onclick=()=>{Ho=!Ho,ge("cc").setAttribute("aria-pressed",Ho)};ge("voice").onclick=()=>{Ah(),Vs=!Vs,Rn&&Bg(Vs),Vs&&zs&&ge("sound").click(),ge("voice").setAttribute("aria-pressed",Vs)};ge("gauge").onclick=()=>{Qa=!Qa,ai.toggle("nosensors",!Qa),ge("gauge").setAttribute("aria-pressed",Qa)};ge("speed").onclick=()=>{Hs=!Hs,oi("speed",Hs?"Flight time":"Cinema time"),db(),Wn||Cn(nn)};function db(){ge("begin").querySelector("small").textContent=ec(Gs(153))}ge("full").onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()};document.fullscreenEnabled||(ge("full").hidden=!0);function Rh(i=!0){Vi.close(),ge("list").onclick=null,ge("list").oninput=null,i&&Sh&&!Th&&Cn(!0),ys()}function s0(i){Th=Wn,Sh=nn,nn&&Cn(!1),oi("heading",i?"Chapters":"Engineering");let e=ge("list");Vi.classList.toggle("tech",!i),i?(e.innerHTML=Dt.map(([t,n,s],r)=>'<button data-id="'+r+'"><small>'+String(r+1).padStart(2,"0")+"</small>"+s+"<time>"+ec(Gs(t))+"</time></button>").join(""),e.querySelectorAll("[data-id]").forEach(t=>t.onclick=()=>{Rh(!1),Nr(+t.dataset.id)})):Zg(e,Wn?0:[0,0,0,1,3,4,5,5,5,6][Ws(lt)]),Vi.showModal(),Vi.scrollTop=0}ge("chapters").onclick=()=>s0(!0);ge("notes").onclick=()=>s0(!1);ge("close").onclick=()=>Rh();Vi.oncancel=i=>{i.preventDefault(),Rh()};Vi.onclick=i=>{i.clientX<Vi.getBoundingClientRect().left&&Rh()};var Hi=ge("turnFrame"),Vo=ge("turnPlay"),bh=null;function Ch(i){let e=it(Math.round(i),0,359),t=rh(e/24);Hi.value=e;let s="Pitch "+(r=>(180*r/Math.PI).toFixed(1)+"\xB0")(t.pitch)+"  \xB7  "+t.altitude.toFixed(1)+" km  \xB7  "+(e+1)+"/360";oi("angles",s),Hi.setAttribute("aria-valuetext",s)}function tc(i){i&&+Hi.value==359&&Ch(0),bh=i?_s()-+Hi.value*1e3/24:null,Vo.title=i?"Pause the turn":+Hi.value==359?"Replay the turn":"Play the turn",Vo.setAttribute("aria-label",Vo.title),Vo.querySelector("path").setAttribute("d",i?"M6 4h4v16H6zM14 4h4v16h-4z":"M6 4l13 8-13 8z")}Hi.oninput=()=>{Ch(+Hi.value),tc(!1)};Vo.onclick=()=>tc(bh===null);function r0(i=!1){if(Go&&(Sh=nn,Th=Wn,Mt=i===!0?7:Wn?4:Ws(lt),!![3,4,6,7].includes(Mt))){if(nn&&Cn(!1),Hn=!0,ai.add("inlab"),ge("lab").hidden=!1,t0=_s()/1e3,ys(),ge("turnControls").hidden=Mt!==3,ge("summitView").hidden=Mt!==4,Nt.summit=!1,oi("summitView","Inspect summit"),Mt===3&&(Ch((lt-Dt[3][0])*24),tc(!1)),Mt===7){Ig();return}Eg(Dt[Mt][1]),oi("labTitle",{3:"Halcyon",4:"Meridian",6:"Between two worlds"}[Mt]),oi("hintLab","Drag to orbit \xB7 Select a number to inspect"),Object.assign(Nt,{a:Mt===4?.25:Mt===3?2.15:.78,e:Mt===4?.1:Mt===3?.055:.43,z:Mt===4?.76:Mt===3?1.21:1})}}ge("summitView").onclick=()=>{Nt.summit=!Nt.summit,oi("summitView",Nt.summit?"Full mast":"Inspect summit"),Object.assign(Nt,Nt.summit?{a:.57,e:.19,z:1}:{a:.25,e:.1,z:.76})};ge("ringEntry").onclick=()=>r0(!0);ge("land").onclick=Ph;ge("inspect").onclick=ge("pin").onclick=r0;function Ph(){Mt===7&&Lg(),Mt===3&&tc(!1),Hn=!1,ai.remove("inlab"),ge("lab").hidden=!0,Sh&&!Th&&Cn(!0),ys()}ge("back").onclick=Ph;function Sf(i){Nt.z=it(Nt.z*i,.44,1.75)}ge("minus").onclick=()=>Sf(1.18);ge("plus").onclick=()=>Sf(.85);addEventListener("wheel",i=>{Hn&&(ys(),Mt===7?Ng(i.deltaY):Sf(Math.exp(i.deltaY*.001)))});var Wo=!1,o0;Gn.onpointerdown=()=>{Wo=!0,o0=nn,Cn(!1)};Gn.oninput=()=>Cn(Wo?!1:nn,+Gn.value);Gn.onchange=Gn.onpointerup=Gn.onpointercancel=()=>{Wo&&(Wo=!1,Cn(o0,+Gn.value))};Gn.onpointermove=i=>{let e=it(i.offsetX/Gn.clientWidth),t=ge("hint");t.textContent=ec(Gs(e*153))+" \xB7 "+Dt[Ws(e*153)][2],t.style.display="block",t.style.left=it(i.offsetX-t.offsetWidth/2,0,Gn.clientWidth-t.offsetWidth)+"px"};Gn.onpointerleave=()=>ge("hint").style.display="none";addEventListener("pointermove",i=>{if(ys(),Jt&&Hn){if(Mt===7){Dg(i.clientX-Jt.x,i.clientY-Jt.y),Jt.x=i.clientX,Jt.y=i.clientY;return}Nt.a-=(i.clientX-Jt.x)*.008,Nt.e=it(Nt.e+(i.clientY-Jt.y)*.008,Mt===4?Nt.summit?.036:-.04:-1.53,1.53),Jt.x=i.clientX,Jt.y=i.clientY}else!Hn&&!Vi.open&&(Qg=1-i.clientX/innerWidth*2,e0=1-i.clientY/innerHeight*2)});Ur.onpointerdown=i=>{Jt={x:i.clientX,y:i.clientY,hidden:ai.contains("quiet")},Ur.setPointerCapture(i.pointerId),ys()};Ur.onpointerup=i=>{Jt&&!Jt.hidden&&!Wn&&!Hn&&Math.abs(i.clientX-Jt.x)+Math.abs(i.clientY-Jt.y)<6&&ge("play").click(),Jt=null};Ur.onpointercancel=()=>Jt=null;addEventListener("keydown",i=>{if(!Go||Vi.open||i.metaKey||i.altKey||i.ctrlKey)return;if(ys(),Hn){if(i.key==="Escape"){Ph();return}if(Mt===7){Ug(i);return}if(Mt===3&&i.target===Hi&&i.key.startsWith("Arrow"))return;if(Mt===3&&i.code==="Space"&&i.target.tagName!=="BUTTON"){i.preventDefault(),Vo.click();return}i.key==="ArrowLeft"&&(Nt.a-=.2),i.key==="ArrowRight"&&(Nt.a+=.2);return}if(i.target===Gn&&i.key.startsWith("Arrow"))return;i.code==="Space"&&(i.preventDefault(),Wn?Nr(0):ge("play").click()),i.key==="ArrowRight"&&Nr(Wn?0:Ws(lt)+1),i.key==="ArrowLeft"&&Nr(Wn?0:Ws(lt)-1),i.key==="Escape"&&Eh();let e={f:"full",m:"sound",c:"cc",v:"voice",t:"gauge",r:"speed",i:"notes",j:"chapters"}[i.key.toLowerCase()];e&&!ge(e).hidden&&ge(e).click()});document.onvisibilitychange=()=>{document.hidden&&nn&&Cn(!1)};function a0(i){nn&&(lt=Math.max(0,Jg((_s()-_f)/1e3))),lt>=153&&nn&&Eh(!0);let e=Ws(lt),[t,n,s,r]=Dt[e];if(!Wn&&!Hn){if(Mf!==e&&(e===2&&Ah(),Mf=e,oi("title",s),oi("where",String(e+1).padStart(2,"0")+"   /   "+r),ai.toggle("showStation",[3,4,6,7].includes(e)),ge("inspect").querySelector("span").textContent=e===7?"Explore the ring":"Orbit view",ys()),nn&&!Wo&&!Jt&&_s()-yf>3500&&!document.querySelector("button:hover")&&ai.add("quiet"),Wo||(Gn.value=lt),oi("clock",ec(Gs(lt))+" / "+ec(Gs(153))),ub.forEach((c,l)=>c.style.setProperty("--p",it((lt-Dt[l][0])/($g(l)-Dt[l][0])))),hb(e),Qa){let c=Uf(e,lt).map(([l,u])=>"<div><label>"+l+"</label><strong>"+u+"</strong></div>").join("");c!==Kg&&(ge("telemetry").innerHTML=Kg=c)}nn&&mf(lt,!0,(Jg(Gs(lt)+.01)-lt)*100)}vf+=(Qg-vf)*.065,xf+=(e0-xf)*.065,Hn&&Mt===7&&Fg(i,_s()-yf,Jt);let o=i/1e3-t0;if(Hn&&Mt===3&&bh!==null){let c=Math.floor((_s()-bh)*.024);c!==+Hi.value&&Ch(c),c>=359&&tc(!1)}let a=Mt===7?111:Mt===6?94+o%17:Mt===3?Dt[3][0]+Hi.value/24:65;Vi.open||Go.paint(Hn?a:lt,vf,xf,Hn?"explore":Wn?"cover":nn?"film":"paused",i/1e3,o,Hs),requestAnimationFrame(a0)}function c0(){Hn&&Ph(),nn&&Cn(!1),ge("failure").hidden=!1,ge("begin").disabled=!0,ge("ringEntry").disabled=!0,ge("pin").hidden=!0,ge("chapters").disabled=!0}Ur.addEventListener("webglcontextlost",i=>{i.preventDefault(),c0()});Ur.addEventListener("webglcontextrestored",()=>location.reload());async function fb(){try{await ng(),Go=Cg(Ur),Go.paint(0,0,0,"cover",0),ge("begin").disabled=!1,ge("ringEntry").disabled=!1,pb("Begin journey");let i={halcyon:3,meridian:4,waterfall:8}[location.hash.slice(1)];Number.isInteger(i)&&Cn(!1,Dt[i][0]),ai.add("ready"),requestAnimationFrame(a0)}catch(i){console.error(i),c0()}}function pb(i){ge("begin").querySelector("span").textContent=i}fb();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
