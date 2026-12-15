const appendixText=[{"id":"A","title":"How Much Air Is Left?","html":"<p>Density tells us how much air the wing meets. Pressure tells us the weight of the whole column still overhead. Both come from the <em>U.S. Standard Atmosphere</em>.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"18\">[18]</a></sup></p>\n<table>\n<thead>\n<tr>\n<th>Altitude (km)</th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ρ</mi></mrow><annotation encoding=\"application/x-tex\">\\rho</annotation></semantics></math></span> (kg/m³)</th>\n<th>% of sea-level density</th>\n<th>Cumulative mass above (%)</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>0 (sea level)</td>\n<td>1.225</td>\n<td>100%</td>\n<td>100%</td>\n</tr>\n<tr>\n<td>10</td>\n<td>0.414</td>\n<td>33.8%</td>\n<td>~26%</td>\n</tr>\n<tr>\n<td><strong>18</strong></td>\n<td><strong>0.122</strong></td>\n<td><strong>10.0%</strong></td>\n<td><strong>~7.5%</strong></td>\n</tr>\n<tr>\n<td>20</td>\n<td>0.089</td>\n<td>7.3%</td>\n<td>~5.5%</td>\n</tr>\n<tr>\n<td>25</td>\n<td>0.039</td>\n<td>3.2%</td>\n<td>~2.5%</td>\n</tr>\n<tr>\n<td>30</td>\n<td>0.018</td>\n<td>1.5%</td>\n<td>~1.2%</td>\n</tr>\n</tbody></table>\n<p>About 92.5% of the mass of the atmosphere lies below 18 km and 97.5% below 25 km. A simple approximation is <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>P</mi><mo stretchy=\"false\">(</mo><mi>h</mi><mo stretchy=\"false\">)</mo><mo>=</mo><msub><mi>P</mi><mn>0</mn></msub><mtext> </mtext><msup><mi>e</mi><mrow><mo>−</mo><mi>h</mi><mi mathvariant=\"normal\">/</mi><mi>H</mi></mrow></msup></mrow><annotation encoding=\"application/x-tex\">P(h) = P_0 \\, e^{-h/H}</annotation></semantics></math></span>, where <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>P</mi><mn>0</mn></msub></mrow><annotation encoding=\"application/x-tex\">P_0</annotation></semantics></math></span> is sea-level pressure and <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>H</mi></mrow><annotation encoding=\"application/x-tex\">H</annotation></semantics></math></span> the scale height. The table uses the standard atmosphere, since <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>H</mi></mrow><annotation encoding=\"application/x-tex\">H</annotation></semantics></math></span> varies with temperature.</p>\n<p>What the vehicle feels also depends on its speed <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">v</annotation></semantics></math></span>. In air of density <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ρ</mi></mrow><annotation encoding=\"application/x-tex\">\\rho</annotation></semantics></math></span>, the dynamic pressure is <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>q</mi><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mi>ρ</mi><msup><mi>v</mi><mn>2</mn></msup></mrow><annotation encoding=\"application/x-tex\">q = \\tfrac{1}{2}\\rho v^2</annotation></semantics></math></span>.</p>\n<table>\n<thead>\n<tr>\n<th>Exit altitude</th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ρ</mi></mrow><annotation encoding=\"application/x-tex\">\\rho</annotation></semantics></math></span> (kg/m³)</th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">v</annotation></semantics></math></span> = 2.5 km/s</th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">v</annotation></semantics></math></span> = 3.0 km/s</th>\n</tr>\n</thead>\n<tbody><tr>\n<td><strong>18 km</strong></td>\n<td><strong>0.122</strong></td>\n<td><strong>381 kPa</strong></td>\n<td><strong>549 kPa</strong></td>\n</tr>\n<tr>\n<td>20 km</td>\n<td>0.089</td>\n<td>278 kPa</td>\n<td>401 kPa</td>\n</tr>\n<tr>\n<td>25 km</td>\n<td>0.039</td>\n<td>122 kPa</td>\n<td>176 kPa</td>\n</tr>\n<tr>\n<td>30 km</td>\n<td>0.018</td>\n<td>56 kPa</td>\n<td>81 kPa</td>\n</tr>\n</tbody></table>\n<p>At 18 km, the passenger flight at 780 m/s meets about 37 kPa, below the 40 kPa limit used in the calculation. Fast cargo meets 549 kPa. The same air that gives the wing purchase also loads it. C2 estimates the turn and C3 the price the structure pays.</p>"},{"id":"B","title":"Where the Speed Goes","html":"<p>Consider a flight to a circular orbit 200 km above Earth. The values below are an illustrative budget. The actual losses depend on the flight path.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"1\">[1]</a></sup> I use 9.2 km/s as the round comparison case throughout.</p>\n<table>\n<thead>\n<tr>\n<th>Component</th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">\\Delta v</annotation></semantics></math></span> (km/s)</th>\n<th>Notes</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Ideal surface-to-orbit</td>\n<td>8.03</td>\n<td>7.97 onto an ellipse grazing Earth, then 0.06 to circularise</td>\n</tr>\n<tr>\n<td>Earth rotation credit</td>\n<td>−0.41</td>\n<td>At 28.5° latitude (Cape Canaveral class)</td>\n</tr>\n<tr>\n<td>Gravity loss</td>\n<td>+1.10</td>\n<td>Propellant spent fighting gravity during ascent</td>\n</tr>\n<tr>\n<td>Drag loss</td>\n<td>+0.50</td>\n<td>Propellant spent overcoming aerodynamic drag</td>\n</tr>\n<tr>\n<td>Steering loss</td>\n<td>+0.10</td>\n<td>Trajectory shaping and guidance corrections</td>\n</tr>\n<tr>\n<td><strong>Total rocket <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">\\Delta v</annotation></semantics></math></span></strong></td>\n<td><strong>9.32</strong></td>\n<td></td>\n</tr>\n</tbody></table>\n<p>Earth&#39;s gravitational parameter <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>μ</mi></mrow><annotation encoding=\"application/x-tex\">\\mu</annotation></semantics></math></span> and radius <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>R</mi><mi>E</mi></msub></mrow><annotation encoding=\"application/x-tex\">R_E</annotation></semantics></math></span> give the circular speed at altitude <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>h</mi></mrow><annotation encoding=\"application/x-tex\">h</annotation></semantics></math></span>, <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>v</mi><mrow><mi>c</mi><mi>i</mi><mi>r</mi><mi>c</mi></mrow></msub><mo>=</mo><msqrt><mrow><mi>μ</mi><mi mathvariant=\"normal\">/</mi><mo stretchy=\"false\">(</mo><msub><mi>R</mi><mi>E</mi></msub><mo>+</mo><mi>h</mi><mo stretchy=\"false\">)</mo></mrow></msqrt><mo>≈</mo><mn>7.79</mn></mrow><annotation encoding=\"application/x-tex\">v_{circ} = \\sqrt{\\mu / (R_E + h)} \\approx 7.79</annotation></semantics></math></span> km/s at 200 km.</p>\n<p><strong>What Meridian takes on.</strong> The engine supplies 7.12 km/s on the cargo flight and 7.74 km/s on the passenger flight with a restart (<a href=\"#\" data-ref=\"C\">Appendix C</a>). Counting the lift impulse alone gives too much credit to the wing.</p>\n<p>I followed the vehicle in a vertical plane running east. At latitude <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mn>28.5</mn><mo>∘</mo></msup></mrow><annotation encoding=\"application/x-tex\">28.5^\\circ</annotation></semantics></math></span> the rotating atmosphere at 18 km already moves east at 409 m/s. Both vehicles start with that speed in the inertial frame and zero horizontal speed relative to the air. They leave the tube vertically. The wing begins to turn the climb after release. I neglected the small westward velocity from the drift in <a href=\"#\" data-ref=\"F\">F</a>, about 1.3 m/s at the top.</p>\n<p>I integrated gravity, lift, drag and thrust as the vehicle lost mass, varying the direction and duration of thrust to reach the same circular orbit. I count the engine duty as vacuum exhaust speed times the logarithm of the mass ratio. Back pressure reduces the thrust delivered in air.</p>\n<table>\n<thead>\n<tr>\n<th>Flight from 18 km</th>\n<th>Engine duty</th>\n<th>Difference from 9.2 km/s</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Passengers, one continuous burn</td>\n<td>7.993 km/s</td>\n<td>1.207 km/s</td>\n</tr>\n<tr>\n<td><strong>Passengers, coast and restart</strong></td>\n<td><strong>7.744 km/s</strong></td>\n<td><strong>1.456 km/s</strong></td>\n</tr>\n<tr>\n<td><strong>Hardened freight, late ignition</strong></td>\n<td><strong>7.120 km/s</strong></td>\n<td><strong>2.080 km/s</strong></td>\n</tr>\n</tbody></table>\n<p>The difference includes the entire path to orbit. Subtracting the vertical launch speed or the wing&#39;s impulse again would spend the same advantage twice.</p>\n<p>The passenger engines supply up to 6.84 MN in vacuum at a specific impulse of 452.3 s. For this comparison I used the combined thrust of three RS-25 engines at their published vacuum specific impulse.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"44\">[44]</a></sup> I assume the ability to throttle to keep thrust acceleration at or below 5 g and to restart for a short 3 g burn. The freight calculation pairs 5.85 MN with 465 s and a 6 g thrust limit. The thrust comes from spending 385 t of propellant in 300 seconds at full flow. The specific impulse is an ambitious upper-stage value.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"6\">[6]</a></sup> Neither combination specifies a complete engine installation.</p>\n<p>I used a fourth-order Runge–Kutta integration and checked the resulting paths with a second integrator in Cartesian coordinates. Both solve the same simplified physics. A three-dimensional flight through measured winds, with a real engine start, a moving centre of mass and tested aerodynamic coefficients, could spend the small passenger margin in <a href=\"#\" data-ref=\"Q\">Q</a>.</p>\n<p>How much does height alone change the circular speed? Even at 18 km the difference is small. With distances in kilometres,</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><msub><mi>v</mi><mrow><mi>a</mi><mi>l</mi><mi>t</mi></mrow></msub><mo>=</mo><msub><mi>v</mi><mrow><mi>c</mi><mi>i</mi><mi>r</mi><mi>c</mi></mrow></msub><mo stretchy=\"false\">(</mo><mn>0</mn><mo stretchy=\"false\">)</mo><mo>−</mo><msub><mi>v</mi><mrow><mi>c</mi><mi>i</mi><mi>r</mi><mi>c</mi></mrow></msub><mo stretchy=\"false\">(</mo><mn>18</mn><mtext> km</mtext><mo stretchy=\"false\">)</mo><mo>=</mo><msqrt><mfrac><mi>μ</mi><msub><mi>R</mi><mi>E</mi></msub></mfrac></msqrt><mo>−</mo><msqrt><mfrac><mi>μ</mi><mrow><msub><mi>R</mi><mi>E</mi></msub><mo>+</mo><mn>18</mn></mrow></mfrac></msqrt><mo>≈</mo><mn>11</mn><mtext> m/s</mtext></mrow><annotation encoding=\"application/x-tex\">\\Delta v_{alt} = v_{circ}(0) - v_{circ}(18\\text{ km}) = \\sqrt{\\frac{\\mu}{R_E}} - \\sqrt{\\frac{\\mu}{R_E + 18}} \\approx 11 \\text{ m/s}</annotation></semantics></math></span></p>"},{"id":"C","title":"Ballistic Arc and Burn Window","html":"<p>If the engine never lit, how long would the stage have above the exit? Ignore air and treat gravity as constant for a first estimate. The intended flight starts turning almost at once.</p>\n<p>Starting at altitude <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>h</mi><mn>0</mn></msub></mrow><annotation encoding=\"application/x-tex\">h_0</annotation></semantics></math></span> with vertical speed <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>v</mi><mn>0</mn></msub></mrow><annotation encoding=\"application/x-tex\">v_0</annotation></semantics></math></span>, the vehicle gains an additional height</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><mi>h</mi><mo>=</mo><mfrac><msubsup><mi>v</mi><mn>0</mn><mn>2</mn></msubsup><mrow><mn>2</mn><mi>g</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\Delta h = \\frac{v_0^2}{2g}</annotation></semantics></math></span></p>\n<p>where <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mo>≈</mo><mn>9.8</mn></mrow><annotation encoding=\"application/x-tex\">g \\approx 9.8</annotation></semantics></math></span> m/s² at 18 km (negligibly less than surface <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>g</mi><mn>0</mn></msub></mrow><annotation encoding=\"application/x-tex\">g_0</annotation></semantics></math></span>).</p>\n<table>\n<thead>\n<tr>\n<th>Exit altitude</th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>v</mi><mn>0</mn></msub></mrow><annotation encoding=\"application/x-tex\">v_0</annotation></semantics></math></span> (km/s)</th>\n<th>Additional height</th>\n<th>Apogee altitude</th>\n<th>Time to apogee</th>\n<th>Total time above exit</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>18 km</td>\n<td>0.78 (human)</td>\n<td>31 km</td>\n<td>49 km</td>\n<td>80 s (1.3 min)</td>\n<td>~2.7 min</td>\n</tr>\n<tr>\n<td>18 km</td>\n<td>2.5</td>\n<td>319 km</td>\n<td>337 km</td>\n<td>255 s (4.3 min)</td>\n<td>~9 min</td>\n</tr>\n<tr>\n<td>18 km</td>\n<td>3.0 (cargo)</td>\n<td>459 km</td>\n<td>477 km</td>\n<td>306 s (5.1 min)</td>\n<td>~10 min</td>\n</tr>\n<tr>\n<td>25 km</td>\n<td>3.0</td>\n<td>459 km</td>\n<td>484 km</td>\n<td>306 s (5.1 min)</td>\n<td>~10 min</td>\n</tr>\n<tr>\n<td>30 km</td>\n<td>3.0</td>\n<td>459 km</td>\n<td>489 km</td>\n<td>306 s (5.1 min)</td>\n<td>~10 min</td>\n</tr>\n</tbody></table>\n<p>Cargo has roughly ten minutes above the exit in this approximation. Supplying 7.12 km/s in a 296-second burn requires an average acceleration of <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mover accent=\"true\"><mi>a</mi><mo>ˉ</mo></mover><mo>=</mo><mn>7120</mn><mi mathvariant=\"normal\">/</mi><mn>296</mn><mo>≈</mo><mn>24</mn></mrow><annotation encoding=\"application/x-tex\">\\bar{a} = 7120 / 296 \\approx 24</annotation></semantics></math></span> m/s², about 2.4 g.</p>\n<p>The passenger case is harder. The opening ride assumes roughly eleven seconds of banking, then a five-minute burn from 1.3 to 5 g. The unpowered arc gives only 2.7 minutes. Lift, thrust and the growing horizontal speed must keep the vehicle aloft for the rest of the climb. See <a href=\"#\" data-ref=\"E\">Appendix E</a>.</p>\n<table>\n<thead>\n<tr>\n<th>Passenger flight</th>\n<th>Duration</th>\n<th>Height at the end</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Free flight above the summit, inside the tube</td>\n<td>11.9 s</td>\n<td>18 km</td>\n</tr>\n<tr>\n<td>Bank before ignition</td>\n<td>11.0 s</td>\n<td>25.6 km</td>\n</tr>\n<tr>\n<td>Main burn</td>\n<td>294.6 s</td>\n<td>120 km</td>\n</tr>\n<tr>\n<td>Coast to the top of the transfer orbit</td>\n<td>978 s</td>\n<td>About 200 km</td>\n</tr>\n<tr>\n<td>Circularisation burn</td>\n<td>2.7 s</td>\n<td>200 km</td>\n</tr>\n</tbody></table>\n<p>At main engine cutoff the ship is still climbing at 145 m/s. As it climbs it slows. Near the top it needs another 79 m/s along the horizon to stay there. That small burn is worth the wait. The continuous burn leaves just 0.85 t of propellant in orbit. The two burns leave 6.00 t. I have set aside 5.53 t.</p>\n<p>Freight leaves the same tube nearly four times as fast. The ship coasts for about 276 seconds before ignition. It climbs as high as 385 km during the flight. A single burn lasting 296 seconds brings it down to the same 200 km circular orbit. That solution assumes the ship can turn freely in the thin air high above the Earth and start its engines there.</p>"},{"id":"C2","title":"How Far Can a Wing Turn the Climb?","html":"<p>The wing has only a few seconds in useful air. How much sideways speed can it gain before the air thins? The cargo case starts at 3 km/s.</p>\n<p><strong>Closed-form solution.</strong> Air density falls exponentially with altitude: <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ρ</mi><mo stretchy=\"false\">(</mo><mi>h</mi><mo stretchy=\"false\">)</mo><mo>=</mo><msub><mi>ρ</mi><mn>0</mn></msub><mtext> </mtext><msup><mi>e</mi><mrow><mo>−</mo><mo stretchy=\"false\">(</mo><mi>h</mi><mo>−</mo><msub><mi>h</mi><mn>0</mn></msub><mo stretchy=\"false\">)</mo><mi mathvariant=\"normal\">/</mi><mi>H</mi></mrow></msup></mrow><annotation encoding=\"application/x-tex\">\\rho(h) = \\rho_0 \\, e^{-(h - h_0)/H}</annotation></semantics></math></span> where <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>H</mi><mo>≈</mo><mn>7.5</mn></mrow><annotation encoding=\"application/x-tex\">H \\approx 7.5</annotation></semantics></math></span> km is the scale height. For a vehicle climbing at velocity <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>v</mi><mn>0</mn></msub></mrow><annotation encoding=\"application/x-tex\">v_0</annotation></semantics></math></span>, altitude increases as <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>h</mi><mo stretchy=\"false\">(</mo><mi>t</mi><mo stretchy=\"false\">)</mo><mo>≈</mo><msub><mi>h</mi><mn>0</mn></msub><mo>+</mo><msub><mi>v</mi><mn>0</mn></msub><mi>t</mi></mrow><annotation encoding=\"application/x-tex\">h(t) \\approx h_0 + v_0 t</annotation></semantics></math></span>, so <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ρ</mi><mo stretchy=\"false\">(</mo><mi>t</mi><mo stretchy=\"false\">)</mo><mo>=</mo><msub><mi>ρ</mi><mn>0</mn></msub><mtext> </mtext><msup><mi>e</mi><mrow><mo>−</mo><msub><mi>v</mi><mn>0</mn></msub><mi>t</mi><mi mathvariant=\"normal\">/</mi><mi>H</mi></mrow></msup></mrow><annotation encoding=\"application/x-tex\">\\rho(t) = \\rho_0 \\, e^{-v_0 t / H}</annotation></semantics></math></span>.</p>\n<p>Let <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>S</mi></mrow><annotation encoding=\"application/x-tex\">S</annotation></semantics></math></span> be wing area, <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>C</mi><mi>L</mi></msub></mrow><annotation encoding=\"application/x-tex\">C_L</annotation></semantics></math></span> the magnitude of the lift coefficient and <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>m</mi></mrow><annotation encoding=\"application/x-tex\">m</annotation></semantics></math></span> the vehicle&#39;s mass, including propellant. The lateral acceleration due to lift is</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>a</mi><mo stretchy=\"false\">(</mo><mi>t</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mfrac><mrow><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>1</mn><mn>2</mn></mfrac></mstyle><mi>ρ</mi><mo stretchy=\"false\">(</mo><mi>t</mi><mo stretchy=\"false\">)</mo><mtext> </mtext><msubsup><mi>v</mi><mn>0</mn><mn>2</mn></msubsup><mtext> </mtext><mi>S</mi><mtext> </mtext><msub><mi>C</mi><mi>L</mi></msub></mrow><mi>m</mi></mfrac><mo>=</mo><mfrac><mrow><msub><mi>ρ</mi><mn>0</mn></msub><mtext> </mtext><msubsup><mi>v</mi><mn>0</mn><mn>2</mn></msubsup><mtext> </mtext><mi>S</mi><mtext> </mtext><msub><mi>C</mi><mi>L</mi></msub></mrow><mrow><mn>2</mn><mi>m</mi></mrow></mfrac><mtext> </mtext><msup><mi>e</mi><mrow><mo>−</mo><msub><mi>v</mi><mn>0</mn></msub><mi>t</mi><mi mathvariant=\"normal\">/</mi><mi>H</mi></mrow></msup></mrow><annotation encoding=\"application/x-tex\">a(t) = \\frac{\\tfrac{1}{2}\\rho(t) \\, v_0^2 \\, S \\, C_L}{m} = \\frac{\\rho_0 \\, v_0^2 \\, S \\, C_L}{2m} \\, e^{-v_0 t / H}</annotation></semantics></math></span></p>\n<p>Integrating over the entire climb (the exponential decay makes the integral converge):</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><menclose notation=\"box\"><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow><mi mathvariant=\"normal\">Δ</mi><msub><mi>v</mi><mtext>aero</mtext></msub><mo>=</mo><mfrac><mrow><msub><mi>ρ</mi><mn>0</mn></msub><mtext> </mtext><msub><mi>v</mi><mn>0</mn></msub><mtext> </mtext><mi>H</mi><mtext> </mtext><mi>S</mi><mtext> </mtext><msub><mi>C</mi><mi>L</mi></msub></mrow><mrow><mn>2</mn><mi>m</mi></mrow></mfrac></mrow></mstyle></mstyle></mstyle></menclose></mrow><annotation encoding=\"application/x-tex\">\\boxed{\\Delta v_{\\text{aero}} = \\frac{\\rho_0 \\, v_0 \\, H \\, S \\, C_L}{2m}}</annotation></semantics></math></span></p>\n<p>With constant speed and lift coefficient, the sideways impulse per kilogram grows in proportion to the density at exit. In this approximation, lowering the exit by <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>H</mi><mi>ln</mi><mo>⁡</mo><mn>2</mn><mo>≈</mo><mn>5</mn></mrow><annotation encoding=\"application/x-tex\">H\\ln 2 \\approx 5</annotation></semantics></math></span> km doubles the gain. It also doubles the initial load.</p>\n<p><strong>What does a larger vehicle gain?</strong> It needs a larger wing to land. The question is how much weight each square metre must carry.</p>\n<p>Let <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>W</mi><mi>L</mi></msub><mo>=</mo><msub><mi>m</mi><mtext>final</mtext></msub><mi>g</mi><mi mathvariant=\"normal\">/</mi><mi>S</mi></mrow><annotation encoding=\"application/x-tex\">W_L=m_{\\text{final}}g/S</annotation></semantics></math></span> be the wing loading just after the burn, with the cargo still aboard. An empty return will be lighter. With <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>m</mi><mtext>exit</mtext></msub><mo>=</mo><mi>R</mi><mtext> </mtext><msub><mi>m</mi><mtext>final</mtext></msub></mrow><annotation encoding=\"application/x-tex\">m_{\\text{exit}}=R\\,m_{\\text{final}}</annotation></semantics></math></span>, substitution gives</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><menclose notation=\"box\"><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow><mi mathvariant=\"normal\">Δ</mi><msub><mi>v</mi><mtext>aero</mtext></msub><mo>=</mo><mfrac><mrow><msub><mi>ρ</mi><mn>0</mn></msub><mtext> </mtext><msub><mi>v</mi><mn>0</mn></msub><mtext> </mtext><mi>H</mi><mtext> </mtext><msub><mi>C</mi><mi>L</mi></msub><mtext> </mtext><mi>g</mi></mrow><mrow><mn>2</mn><mtext> </mtext><mi>R</mi><mtext> </mtext><msub><mi>W</mi><mi>L</mi></msub></mrow></mfrac></mrow></mstyle></mstyle></mstyle></menclose></mrow><annotation encoding=\"application/x-tex\">\\boxed{\\Delta v_{\\text{aero}} = \\frac{\\rho_0 \\, v_0 \\, H \\, C_L \\, g}{2 \\, R \\, W_L}}</annotation></semantics></math></span></p>\n<p>The absolute mass cancels. Double the mass and double the wing, keeping the mass ratio and lift coefficient fixed, and the turn is the same.</p>\n<p>Take about 101 t after the burn, nearly half of it cargo. With <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>W</mi><mi>L</mi></msub><mo>≈</mo><mn>2,020</mn></mrow><annotation encoding=\"application/x-tex\">W_L \\approx 2{,}020</annotation></semantics></math></span> N/m², the wing covers 490 m². The 7.120 km/s case in D puts 481.1 t at the exit. With <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>C</mi><mi>L</mi></msub><mo>=</mo><mn>0.5</mn></mrow><annotation encoding=\"application/x-tex\">C_L = 0.5</annotation></semantics></math></span> and <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>R</mi><mo>=</mo><mn>4.77</mn></mrow><annotation encoding=\"application/x-tex\">R = 4.77</annotation></semantics></math></span>, the air at 18 km gives the vehicle about 699 m/s sideways in this approximation.</p>\n<p><strong>Sensitivity to altitude.</strong> Hold the cargo mass ratio fixed. For these estimates and the tables that follow, I use standard gravity of 9.80665 m/s² and round at the end.</p>\n<table>\n<thead>\n<tr>\n<th>Exit altitude</th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>ρ</mi><mn>0</mn></msub></mrow><annotation encoding=\"application/x-tex\">\\rho_0</annotation></semantics></math></span> (kg/m³)</th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>q</mi><mn>0</mn></msub></mrow><annotation encoding=\"application/x-tex\">q_0</annotation></semantics></math></span> (kPa)</th>\n<th>Aero <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">\\Delta v</annotation></semantics></math></span> (conservative)</th>\n<th>Aero <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">\\Delta v</annotation></semantics></math></span> (purpose-built)</th>\n<th>Peak lateral <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi></mrow><annotation encoding=\"application/x-tex\">g</annotation></semantics></math></span> (conservative)</th>\n<th>Peak lateral <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi></mrow><annotation encoding=\"application/x-tex\">g</annotation></semantics></math></span> (purpose-built)</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>15 km</td>\n<td>0.195</td>\n<td>878</td>\n<td>447 m/s</td>\n<td>1,117 m/s</td>\n<td>18.2 g</td>\n<td>45.6 g</td>\n</tr>\n<tr>\n<td>18 km</td>\n<td>0.122</td>\n<td>549</td>\n<td>280 m/s</td>\n<td>699 m/s</td>\n<td>11.4 g</td>\n<td>28.5 g</td>\n</tr>\n<tr>\n<td>20 km</td>\n<td>0.089</td>\n<td>401</td>\n<td>204 m/s</td>\n<td>510 m/s</td>\n<td>8.3 g</td>\n<td>20.8 g</td>\n</tr>\n<tr>\n<td>22 km</td>\n<td>0.065</td>\n<td>293</td>\n<td>149 m/s</td>\n<td>372 m/s</td>\n<td>6.1 g</td>\n<td>15.2 g</td>\n</tr>\n<tr>\n<td>25 km</td>\n<td>0.039</td>\n<td>176</td>\n<td>89 m/s</td>\n<td>223 m/s</td>\n<td>3.6 g</td>\n<td>9.1 g</td>\n</tr>\n<tr>\n<td>28 km</td>\n<td>0.024</td>\n<td>108</td>\n<td>55 m/s</td>\n<td>137 m/s</td>\n<td>2.2 g</td>\n<td>5.6 g</td>\n</tr>\n<tr>\n<td>30 km</td>\n<td>0.018</td>\n<td>81</td>\n<td>41 m/s</td>\n<td>103 m/s</td>\n<td>1.7 g</td>\n<td>4.2 g</td>\n</tr>\n</tbody></table>\n<p>The conservative case assumes two thirds of the wing area, <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>C</mi><mi>L</mi></msub><mo>=</mo><mn>0.3</mn></mrow><annotation encoding=\"application/x-tex\">C_L = 0.3</annotation></semantics></math></span> and a lift-to-drag ratio <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>L</mi><mi mathvariant=\"normal\">/</mi><mi>D</mi><mo>=</mo><mn>2.0</mn></mrow><annotation encoding=\"application/x-tex\">L/D = 2.0</annotation></semantics></math></span>. The larger wing uses 490 m², <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>C</mi><mi>L</mi></msub><mo>=</mo><mn>0.5</mn></mrow><annotation encoding=\"application/x-tex\">C_L = 0.5</annotation></semantics></math></span> and <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>L</mi><mi mathvariant=\"normal\">/</mi><mi>D</mi><mo>=</mo><mn>1.5</mn></mrow><annotation encoding=\"application/x-tex\">L/D = 1.5</annotation></semantics></math></span>. The columns extrapolate the two reference gains at 18 km. Large changes in speed or direction require a new trajectory calculation.</p>\n<p>Peak lateral <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi></mrow><annotation encoding=\"application/x-tex\">g</annotation></semantics></math></span> is the instantaneous load at exit, decaying to 37% within 2.5 seconds (<span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>H</mi><mi mathvariant=\"normal\">/</mi><msub><mi>v</mi><mn>0</mn></msub></mrow><annotation encoding=\"application/x-tex\">H/v_0</annotation></semantics></math></span>) as the vehicle climbs into thinner air. These are <em>brief</em> pulses, not sustained loads.</p>\n<p><strong>G-load constraints and optimal exit altitude.</strong> The peak lateral acceleration at exit is:</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>a</mi><mtext>peak</mtext></msub><mo>=</mo><mfrac><mrow><msub><mi>q</mi><mn>0</mn></msub><mtext> </mtext><mi>S</mi><mtext> </mtext><msub><mi>C</mi><mi>L</mi></msub></mrow><mi>m</mi></mfrac><mo>=</mo><mfrac><mrow><msub><mi>ρ</mi><mn>0</mn></msub><mtext> </mtext><msubsup><mi>v</mi><mn>0</mn><mn>2</mn></msubsup><mtext> </mtext><mi>S</mi><mtext> </mtext><msub><mi>C</mi><mi>L</mi></msub></mrow><mrow><mn>2</mn><mi>m</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">a_{\\text{peak}} = \\frac{q_0 \\, S \\, C_L}{m} = \\frac{\\rho_0 \\, v_0^2 \\, S \\, C_L}{2m}</annotation></semantics></math></span></p>\n<p>Setting this equal to a g-limit and solving for the maximum density (minimum altitude):</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>ρ</mi><mrow><mn>0</mn><mo separator=\"true\">,</mo><mtext>max</mtext></mrow></msub><mo>=</mo><mfrac><mrow><mn>2</mn><mtext> </mtext><mi>m</mi><mtext> </mtext><msub><mi>a</mi><mtext>limit</mtext></msub></mrow><mrow><msubsup><mi>v</mi><mn>0</mn><mn>2</mn></msubsup><mtext> </mtext><mi>S</mi><mtext> </mtext><msub><mi>C</mi><mi>L</mi></msub></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\rho_{0,\\text{max}} = \\frac{2 \\, m \\, a_{\\text{limit}}}{v_0^2 \\, S \\, C_L}</annotation></semantics></math></span></p>\n<table>\n<thead>\n<tr>\n<th>Payload class</th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi></mrow><annotation encoding=\"application/x-tex\">g</annotation></semantics></math></span>-limit</th>\n<th>Min exit altitude (conservative)</th>\n<th>Min exit altitude (purpose-built)</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Bulk cargo</td>\n<td>30 g</td>\n<td>~12 km</td>\n<td>~18 km</td>\n</tr>\n<tr>\n<td>Rugged cargo</td>\n<td>20 g</td>\n<td>~14 km</td>\n<td>~20 km</td>\n</tr>\n<tr>\n<td>Sensitive cargo</td>\n<td>10 g</td>\n<td>~19 km</td>\n<td>~24 km</td>\n</tr>\n<tr>\n<td>Hypothetical lower limit</td>\n<td>5–7 g</td>\n<td>~21–23 km</td>\n<td>~27–29 km</td>\n</tr>\n</tbody></table>\n<p>I interpolated the logarithm of density between rows of the table above, adding 0.414 kg/m³ at 10 km and 0.0082 at 35 km. These are approximate limits on lift alone at 3 km/s. They exclude drag and any load in the tunnel.</p>\n<p><strong>The human vehicle exits at 780 m/s.</strong> At that speed, exit dynamic pressure is 37.1 kPa. For a mass of 541.675 t and a wing of 490.33 m², the peak lateral g at full bank (<span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>C</mi><mi>L</mi></msub><mo>=</mo><mn>0.5</mn></mrow><annotation encoding=\"application/x-tex\">C_L = 0.5</annotation></semantics></math></span>) is</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>a</mi><mtext>peak</mtext></msub><mo>=</mo><mfrac><mrow><msub><mi>ρ</mi><mn>0</mn></msub><mtext> </mtext><msubsup><mi>v</mi><mn>0</mn><mn>2</mn></msubsup><mtext> </mtext><mi>S</mi><mtext> </mtext><msub><mi>C</mi><mi>L</mi></msub></mrow><mrow><mn>2</mn><mi>m</mi></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>0.122</mn><mo>×</mo><mn>608,400</mn><mo>×</mo><mn>490.33</mn><mo>×</mo><mn>0.5</mn></mrow><mrow><mn>2</mn><mo>×</mo><mn>541,675</mn></mrow></mfrac><mo>≈</mo><mn>1.7</mn><mi>g</mi></mrow><annotation encoding=\"application/x-tex\">a_{\\text{peak}} = \\frac{\\rho_0 \\, v_0^2 \\, S \\, C_L}{2m} = \\frac{0.122 \\times 608{,}400 \\times 490.33 \\times 0.5}{2 \\times 541{,}675} \\approx 1.7g</annotation></semantics></math></span></p>\n<p>The same lift coefficient gives the following estimate of horizontal speed gained over the full idealised climb.</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><msub><mi>v</mi><mtext>aero</mtext></msub><mo>=</mo><mfrac><mrow><msub><mi>ρ</mi><mn>0</mn></msub><mtext> </mtext><msub><mi>v</mi><mn>0</mn></msub><mtext> </mtext><mi>H</mi><mtext> </mtext><mi>S</mi><mtext> </mtext><msub><mi>C</mi><mi>L</mi></msub></mrow><mrow><mn>2</mn><mi>m</mi></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>0.122</mn><mo>⋅</mo><mn>780</mn><mo>⋅</mo><mn>7500</mn><mo>⋅</mo><mn>490.33</mn><mo>⋅</mo><mn>0.5</mn></mrow><mrow><mn>2</mn><mo>⋅</mo><mn>541675</mn></mrow></mfrac><mo>≈</mo><mn>162</mn><mtext> m/s</mtext></mrow><annotation encoding=\"application/x-tex\">\\Delta v_{\\text{aero}} = \\frac{\\rho_0 \\, v_0 \\, H \\, S \\, C_L}{2m} = \\frac{0.122 \\cdot 780 \\cdot 7500 \\cdot 490.33 \\cdot 0.5}{2 \\cdot 541675} \\approx 162 \\text{ m/s}</annotation></semantics></math></span></p>\n<p>The fraction by time <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi></mrow><annotation encoding=\"application/x-tex\">t</annotation></semantics></math></span> is <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>−</mo><msup><mi>e</mi><mrow><mo>−</mo><msub><mi>v</mi><mn>0</mn></msub><mi>t</mi><mi mathvariant=\"normal\">/</mi><mi>H</mi></mrow></msup></mrow><annotation encoding=\"application/x-tex\">1-e^{-v_0t/H}</annotation></semantics></math></span>. That gives about 110 m/s when the engine lights eleven seconds into the turn. It counts every second of lift along the original horizontal axis. The wing turns as the vehicle turns.</p>\n<p><strong>Following the ship instead.</strong> In the unpowered bank I used the same lift coefficient and a lift-to-drag ratio of 1.5. While the engine runs I let the signed lift coefficient vary with angle of attack <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>α</mi></mrow><annotation encoding=\"application/x-tex\">\\alpha</annotation></semantics></math></span> in radians, taking <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>6</mn><mi>α</mi><mi mathvariant=\"normal\">/</mi><mi>π</mi></mrow><annotation encoding=\"application/x-tex\">6\\alpha/\\pi</annotation></semantics></math></span> between limits of <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>−</mo><mn>0.5</mn></mrow><annotation encoding=\"application/x-tex\">-0.5</annotation></semantics></math></span> and <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>+</mo><mn>0.5</mn></mrow><annotation encoding=\"application/x-tex\">+0.5</annotation></semantics></math></span>. The drag coefficient is <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>C</mi><mi>D</mi></msub><mo>=</mo><mn>0.045</mn><mo>+</mo><mn>4</mn><mo stretchy=\"false\">(</mo><mn>0.5</mn><mi mathvariant=\"normal\">/</mi><mn>1.5</mn><mo>−</mo><mn>0.045</mn><mo stretchy=\"false\">)</mo><msubsup><mi>C</mi><mi>L</mi><mn>2</mn></msubsup></mrow><annotation encoding=\"application/x-tex\">C_D = 0.045 + 4(0.5/1.5 - 0.045) C_L^2</annotation></semantics></math></span>. These are assumed aerodynamic properties.</p>\n<p>Eleven seconds after exit the passenger flight has gained 82 m/s eastward relative to the air. It is climbing at 610 m/s. Fast freight is still coasting when it crosses 100 km, travelling east at 496 m/s relative to the rotating atmosphere and climbing at 2,264 m/s.</p>\n<p><strong>The height of the pylon.</strong> A higher summit means a shorter structure for the same exit altitude. The 23 km row uses 0.055 kg/m³.</p>\n<table>\n<thead>\n<tr>\n<th>Summit altitude</th>\n<th>Pylon height</th>\n<th>Exit altitude</th>\n<th>Aero <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">\\Delta v</annotation></semantics></math></span> (cargo 3 km/s, purpose-built)</th>\n<th>Aero <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">\\Delta v</annotation></semantics></math></span> (human 780 m/s, full bank)</th>\n<th>Human peak g</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>5 km</td>\n<td>10 km</td>\n<td>15 km</td>\n<td>1,117 m/s</td>\n<td>258 m/s</td>\n<td>2.7 g</td>\n</tr>\n<tr>\n<td>5 km</td>\n<td>15 km</td>\n<td>20 km</td>\n<td>510 m/s</td>\n<td>118 m/s</td>\n<td>1.2 g</td>\n</tr>\n<tr>\n<td><strong>8 km</strong></td>\n<td><strong>10 km</strong></td>\n<td><strong>18 km</strong></td>\n<td><strong>699 m/s</strong></td>\n<td><strong>162 m/s</strong></td>\n<td><strong>1.7 g</strong></td>\n</tr>\n<tr>\n<td>8 km</td>\n<td>12 km</td>\n<td>20 km</td>\n<td>510 m/s</td>\n<td>118 m/s</td>\n<td>1.2 g</td>\n</tr>\n<tr>\n<td>8 km</td>\n<td>15 km</td>\n<td>23 km</td>\n<td>315 m/s</td>\n<td>73 m/s</td>\n<td>0.8 g</td>\n</tr>\n</tbody></table>\n<p>Lower the exit from 18 km to 15 km and the passenger flight gains about 258 m/s instead of 162 in this approximation. Cargo could gain about 1,117 m/s, at the price of a 46 g peak.</p>\n<p><strong>Why stop at eighteen kilometres?</strong> Keep the freight vehicle, engines, tanks and reserve fixed. Change the payload and solve the flight again at each height, always leaving the tube vertically at 3 km/s. These loads combine lift and drag at the new departure mass.</p>\n<table>\n<thead>\n<tr>\n<th>Exit</th>\n<th>Tower above summit</th>\n<th>Peak load in air</th>\n<th>Cargo delivered</th>\n</tr>\n</thead>\n<tbody><tr>\n<td><strong>18 km</strong></td>\n<td><strong>10 km</strong></td>\n<td><strong>34.3 g</strong></td>\n<td><strong>47.6 t</strong></td>\n</tr>\n<tr>\n<td>19 km</td>\n<td>11 km</td>\n<td>29.4 g</td>\n<td>45.3 t</td>\n</tr>\n<tr>\n<td>20 km</td>\n<td>12 km</td>\n<td>25.2 g</td>\n<td>43.3 t</td>\n</tr>\n</tbody></table>\n<p>Two more kilometres of tower take nine g off the freight vehicle. They also cost 4.3 tonnes of cargo on every flight. If the stronger ship needed at 18 km weighs another five tonnes, the advantage has gone.</p>\n<p><strong>How much speed do the passengers need?</strong> The original push from the mountain would leave 727 m/s at the lower exit. With eleven seconds to ignition and a restart, the ship would arrive 540 kg short of its reserve. At 760 m/s it clears the allowance by just 90 kg. I chose 780 m/s for the ride in the opening pages. Even then the margin is only 470 kg. This is a choice about the whole flight, including the climb inside the mountain (<a href=\"#\" data-ref=\"E\">E</a>).</p>\n<p><strong>Propellant savings across the design envelope.</strong> For comparison, round the cargo turn to a speed allowance and vary the engine duty. These are hypothetical budgets. The flight in B already includes the turn. The first row gives the wing no credit. Each row is a separate budget for 100 t after the burn. Changing the propellant changes the exit mass and would require a fresh calculation of the turn. First try hydrolox at 465 s.</p>\n<table>\n<thead>\n<tr>\n<th>Exit altitude</th>\n<th>Aero <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">\\Delta v</annotation></semantics></math></span> (cargo)</th>\n<th>Engine duty</th>\n<th>Mass ratio</th>\n<th>Propellant (t)</th>\n<th>Savings vs 9.2 km/s kerolox</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>30 km (launcher only)</td>\n<td>~0</td>\n<td>7.7 km/s</td>\n<td>5.41</td>\n<td>441</td>\n<td>59%</td>\n</tr>\n<tr>\n<td>25 km</td>\n<td>~220 m/s</td>\n<td>7.5 km/s</td>\n<td>5.18</td>\n<td>418</td>\n<td>61%</td>\n</tr>\n<tr>\n<td>20 km</td>\n<td>~500 m/s</td>\n<td>7.2 km/s</td>\n<td>4.85</td>\n<td>385</td>\n<td>64%</td>\n</tr>\n<tr>\n<td>18 km</td>\n<td>~700 m/s</td>\n<td>7.0 km/s</td>\n<td>4.64</td>\n<td>364</td>\n<td>66%</td>\n</tr>\n<tr>\n<td>15 km</td>\n<td>~1,100 m/s</td>\n<td>6.6 km/s</td>\n<td>4.25</td>\n<td>325</td>\n<td>70%</td>\n</tr>\n</tbody></table>\n<p>For NTP (<span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>I</mi><mrow><mi>s</mi><mi>p</mi></mrow></msub></mrow><annotation encoding=\"application/x-tex\">I_{sp}</annotation></semantics></math></span> = 900 s):</p>\n<table>\n<thead>\n<tr>\n<th>Exit altitude</th>\n<th>Aero <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">\\Delta v</annotation></semantics></math></span> (cargo)</th>\n<th>Engine duty</th>\n<th>Mass ratio</th>\n<th>Propellant (t)</th>\n<th>Savings vs 9.2 km/s kerolox</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>30 km (launcher only)</td>\n<td>~0</td>\n<td>7.7 km/s</td>\n<td>2.39</td>\n<td>139</td>\n<td>87%</td>\n</tr>\n<tr>\n<td>20 km</td>\n<td>~500 m/s</td>\n<td>7.2 km/s</td>\n<td>2.26</td>\n<td>126</td>\n<td>88%</td>\n</tr>\n<tr>\n<td>15 km</td>\n<td>~1,100 m/s</td>\n<td>6.6 km/s</td>\n<td>2.11</td>\n<td>111</td>\n<td>90%</td>\n</tr>\n</tbody></table>\n<p><strong>What drag takes.</strong> At <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>L</mi><mi mathvariant=\"normal\">/</mi><mi>D</mi><mo>=</mo><mn>2</mn></mrow><annotation encoding=\"application/x-tex\">L/D = 2</annotation></semantics></math></span> the drag impulse is half the lift impulse. At <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>L</mi><mi mathvariant=\"normal\">/</mi><mi>D</mi><mo>=</mo><mn>1.5</mn></mrow><annotation encoding=\"application/x-tex\">L/D = 1.5</annotation></semantics></math></span> it is two thirds. Neither the fixed-direction estimate nor the simple geometry below accounts for that loss of speed or for gravity during the turn.</p>\n<p><strong>Five flights through one bore.</strong> For each proposed engine duty, use its own hydrolox mass ratio to estimate lift at 18 km. The propellant column counts tonnes burned per 100 t after the burn. For the first and last rows I use the vehicles in B and the curve loads in E. The three intermediate rows are design allowances, with 490 m² of wing per 100 t after the burn and a specific impulse of 465 s.</p>\n<table>\n<thead>\n<tr>\n<th>Vehicle class</th>\n<th>Peak g in curve</th>\n<th>Exit velocity</th>\n<th>Aero Δv</th>\n<th>Engine duty (hydrolox)</th>\n<th>Propellant per 100 t</th>\n<th>Savings</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Human-rated</td>\n<td>6.18 g</td>\n<td>780 m/s</td>\n<td>~162 m/s</td>\n<td>7.744 km/s</td>\n<td>473 t</td>\n<td>56%</td>\n</tr>\n<tr>\n<td>Sensitive cargo (electronics, optics)</td>\n<td>15 g</td>\n<td>~1.1 km/s</td>\n<td>~233 m/s</td>\n<td>7.6 km/s</td>\n<td>429 t</td>\n<td>60%</td>\n</tr>\n<tr>\n<td>Standard cargo (machinery, tanks)</td>\n<td>30 g</td>\n<td>~1.6 km/s</td>\n<td>~346 m/s</td>\n<td>7.5 km/s</td>\n<td>418 t</td>\n<td>61%</td>\n</tr>\n<tr>\n<td>Ruggedised cargo (bulk metal, water)</td>\n<td>50 g</td>\n<td>~2.1 km/s</td>\n<td>~465 m/s</td>\n<td>7.4 km/s</td>\n<td>407 t</td>\n<td>62%</td>\n</tr>\n<tr>\n<td>Hardened cargo (aggregate, probes)</td>\n<td>58.40 g</td>\n<td>~3.0 km/s</td>\n<td>~699 m/s</td>\n<td>7.120 km/s</td>\n<td>377 t</td>\n<td>65%</td>\n</tr>\n</tbody></table>\n<p>I propose a common 10.2 kilometres of tunnel with a different acceleration programme for each load (<a href=\"#\" data-ref=\"E\">E</a>). The clearance study in <a href=\"#\" data-ref=\"F\">F</a> covers the passenger flight and the fastest freight flight.</p>\n<p><strong>The Pythagorean Dividend.</strong> In an ideal constant-speed bank, <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mi>v</mi><mtext>total</mtext><mn>2</mn></msubsup><mo>=</mo><msubsup><mi>v</mi><mi>v</mi><mn>2</mn></msubsup><mo>+</mo><msubsup><mi>v</mi><mi>h</mi><mn>2</mn></msubsup></mrow><annotation encoding=\"application/x-tex\">v_{\\text{total}}^2=v_v^2+v_h^2</annotation></semantics></math></span>. A modest horizontal gain consumes a small part of the larger vertical component:</p>\n<table>\n<thead>\n<tr>\n<th>Case</th>\n<th>Initial vertical</th>\n<th>Horizontal gain</th>\n<th>Vertical after bank</th>\n<th>Vertical speed lost</th>\n<th>Share lost</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Cargo (3 km/s exit)</td>\n<td>3,000 m/s</td>\n<td>500 m/s</td>\n<td><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mrow><msup><mn>3000</mn><mn>2</mn></msup><mo>−</mo><msup><mn>500</mn><mn>2</mn></msup></mrow></msqrt><mo>≈</mo><mn>2,958</mn></mrow><annotation encoding=\"application/x-tex\">\\sqrt{3000^2 - 500^2} \\approx 2{,}958</annotation></semantics></math></span> m/s</td>\n<td>42 m/s</td>\n<td>1.4%</td>\n</tr>\n<tr>\n<td>Human (780 m/s exit)</td>\n<td>780 m/s</td>\n<td>100 m/s</td>\n<td><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mrow><msup><mn>780</mn><mn>2</mn></msup><mo>−</mo><msup><mn>100</mn><mn>2</mn></msup></mrow></msqrt><mo>≈</mo><mn>773.6</mn></mrow><annotation encoding=\"application/x-tex\">\\sqrt{780^2 - 100^2} \\approx 773.6</annotation></semantics></math></span> m/s</td>\n<td>6.4 m/s</td>\n<td>0.8%</td>\n</tr>\n</tbody></table>\n<p>These 6.4 and 42 metres per second are the geometric cost alone. A real bank costs more.</p>"},{"id":"C3","title":"Cargo Structural and Thermal Survivability at Exit","html":"<p><em>The cargo vehicle exits at 3 km/s and 18 km altitude, near Mach 10. What happens in the first few seconds?</em></p>\n<p><strong>Reference vehicle.</strong> The 481.1 t at exit includes 385 t of propellant, 48.5 t of vehicle and 47.6 t of payload. The wing covers about 490 m².</p>\n<h4>1. Aerodynamic Loads</h4>\n<p>Speed of sound at 18 km: <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>c</mi><mo>=</mo><msqrt><mrow><mi>γ</mi><mi>R</mi><mi>T</mi></mrow></msqrt><mo>=</mo><msqrt><mrow><mn>1.4</mn><mo>×</mo><mn>287</mn><mo>×</mo><mn>216.65</mn></mrow></msqrt><mo>≈</mo><mn>295</mn></mrow><annotation encoding=\"application/x-tex\">c = \\sqrt{\\gamma R T} = \\sqrt{1.4 \\times 287 \\times 216.65} \\approx 295</annotation></semantics></math></span> m/s. Mach number at exit: <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>M</mi><mo>=</mo><mn>3000</mn><mi mathvariant=\"normal\">/</mi><mn>295</mn><mo>≈</mo><mn>10.2</mn></mrow><annotation encoding=\"application/x-tex\">M = 3000/295 \\approx 10.2</annotation></semantics></math></span>.</p>\n<p>Dynamic pressure: <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>q</mi><mn>0</mn></msub><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><msub><mi>ρ</mi><mn>0</mn></msub><msubsup><mi>v</mi><mn>0</mn><mn>2</mn></msubsup><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>×</mo><mn>0.122</mn><mo>×</mo><mn>9</mn><mo>×</mo><msup><mn>10</mn><mn>6</mn></msup><mo>=</mo><mn>549</mn></mrow><annotation encoding=\"application/x-tex\">q_0 = \\tfrac{1}{2} \\rho_0 v_0^2 = \\tfrac{1}{2} \\times 0.122 \\times 9 \\times 10^6 = 549</annotation></semantics></math></span> kPa.</p>\n<p>Stagnation (total) pressure at the nose: Using the normal-shock Rayleigh Pitot formula at <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>M</mi><mo>=</mo><mn>10.2</mn></mrow><annotation encoding=\"application/x-tex\">M = 10.2</annotation></semantics></math></span>:</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mfrac><msub><mi>P</mi><mtext>stag</mtext></msub><msub><mi>P</mi><mtext>static</mtext></msub></mfrac><mo>≈</mo><mfrac><msub><mi>P</mi><mn>2</mn></msub><msub><mi>P</mi><mn>1</mn></msub></mfrac><mo>×</mo><mfrac><msub><mi>P</mi><msub><mn>0</mn><mn>2</mn></msub></msub><msub><mi>P</mi><mn>2</mn></msub></mfrac><mo>≈</mo><mn>121.2</mn><mo>×</mo><mn>1.109</mn><mo>≈</mo><mn>134.4</mn></mrow><annotation encoding=\"application/x-tex\">\\frac{P_{\\text{stag}}}{P_{\\text{static}}} \\approx \\frac{P_2}{P_1} \\times \\frac{P_{0_2}}{P_2} \\approx 121.2 \\times 1.109 \\approx 134.4</annotation></semantics></math></span></p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>P</mi><mtext>stag</mtext></msub><mo>=</mo><mn>134.4</mn><mo>×</mo><mn>7,565</mn><mtext> Pa</mtext><mo>≈</mo><mn>1,017</mn><mtext> kPa</mtext><mo>=</mo><mn>10.17</mn><mtext> bar</mtext></mrow><annotation encoding=\"application/x-tex\">P_{\\text{stag}} = 134.4 \\times 7{,}565 \\text{ Pa} \\approx 1{,}017 \\text{ kPa} = 10.17 \\text{ bar}</annotation></semantics></math></span></p>\n<p>The peak pressure lasts only part of the climb. To estimate the total impulse we need to know how quickly the load falls.</p>\n<p><strong>Force decomposition during the aero bank</strong> (<span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>C</mi><mi>L</mi></msub><mo>=</mo><mn>0.5</mn></mrow><annotation encoding=\"application/x-tex\">C_L = 0.5</annotation></semantics></math></span>, <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>L</mi><mi mathvariant=\"normal\">/</mi><mi>D</mi><mo>=</mo><mn>1.5</mn></mrow><annotation encoding=\"application/x-tex\">L/D = 1.5</annotation></semantics></math></span>):</p>\n<ul>\n<li>Lift is <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><mi>L</mi></msub><mo>=</mo><msub><mi>C</mi><mi>L</mi></msub><msub><mi>q</mi><mn>0</mn></msub><mi>S</mi><mo>≈</mo><mn>134.5</mn></mrow><annotation encoding=\"application/x-tex\">F_L=C_L q_0 S \\approx 134.5</annotation></semantics></math></span> MN, or about 28.5 g.</li>\n<li>Drag is <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><mi>D</mi></msub><mo>=</mo><msub><mi>F</mi><mi>L</mi></msub><mi mathvariant=\"normal\">/</mi><mo stretchy=\"false\">(</mo><mi>L</mi><mi mathvariant=\"normal\">/</mi><mi>D</mi><mo stretchy=\"false\">)</mo><mo>≈</mo><mn>89.7</mn></mrow><annotation encoding=\"application/x-tex\">F_D=F_L/(L/D)\\approx89.7</annotation></semantics></math></span> MN, or about 19.0 g.</li>\n<li>Together they give <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mrow><msup><mn>28.5</mn><mn>2</mn></msup><mo>+</mo><msup><mn>19.0</mn><mn>2</mn></msup></mrow></msqrt><mo>≈</mo><mn>34.3</mn></mrow><annotation encoding=\"application/x-tex\">\\sqrt{28.5^2+19.0^2}\\approx34.3</annotation></semantics></math></span> g.</li>\n</ul>\n<p><strong>Duration.</strong> In the constant-speed approximation the aerodynamic forces decay exponentially as the vehicle climbs into thinning air. The e-folding time is <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>τ</mi><mo>=</mo><mi>H</mi><mi mathvariant=\"normal\">/</mi><msub><mi>v</mi><mn>0</mn></msub><mo>=</mo><mn>7500</mn><mi mathvariant=\"normal\">/</mi><mn>3000</mn><mo>=</mo><mn>2.5</mn></mrow><annotation encoding=\"application/x-tex\">\\tau = H/v_0 = 7500/3000 = 2.5</annotation></semantics></math></span> s.</p>\n<table>\n<thead>\n<tr>\n<th>Time after exit</th>\n<th>Force as % of peak</th>\n<th>Cumulative impulse</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>0 s</td>\n<td>100%</td>\n<td>0%</td>\n</tr>\n<tr>\n<td>1.7 s</td>\n<td>50%</td>\n<td>50%</td>\n</tr>\n<tr>\n<td>2.5 s</td>\n<td>37%</td>\n<td>63%</td>\n</tr>\n<tr>\n<td>5.0 s</td>\n<td>14%</td>\n<td>86%</td>\n</tr>\n<tr>\n<td>7.5 s</td>\n<td>5%</td>\n<td>95%</td>\n</tr>\n</tbody></table>\n<h4>2. Thermal Loading</h4>\n<p>Take a nose radius <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>R</mi><mi>n</mi></msub><mo>=</mo><mn>1.0</mn></mrow><annotation encoding=\"application/x-tex\">R_n=1.0</annotation></semantics></math></span> m and use the <a href=\"https://ntrs.nasa.gov/api/citations/20060004824/downloads/20060004824.pdf#page=4\" target=\"_blank\" rel=\"noopener noreferrer\">Sutton–Graves estimate</a> for convective heating at the nose.</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mover accent=\"true\"><mi>q</mi><mo>˙</mo></mover><mtext>stag</mtext></msub><mo>=</mo><mn>1.83</mn><mo>×</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>4</mn></mrow></msup><mo>×</mo><msup><mrow><mo fence=\"true\">(</mo><mfrac><msub><mi>ρ</mi><mn>0</mn></msub><msub><mi>R</mi><mi>n</mi></msub></mfrac><mo fence=\"true\">)</mo></mrow><mn>0.5</mn></msup><mo>×</mo><msubsup><mi>v</mi><mn>0</mn><mn>3</mn></msubsup><mo>=</mo><mn>1.83</mn><mo>×</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>4</mn></mrow></msup><mo>×</mo><mo stretchy=\"false\">(</mo><mn>0.122</mn><msup><mo stretchy=\"false\">)</mo><mn>0.5</mn></msup><mo>×</mo><mo stretchy=\"false\">(</mo><mn>3000</mn><msup><mo stretchy=\"false\">)</mo><mn>3</mn></msup><mo>≈</mo><mn>1.73</mn><msup><mtext> MW/m</mtext><mn>2</mn></msup></mrow><annotation encoding=\"application/x-tex\">\\dot{q}_{\\text{stag}} = 1.83 \\times 10^{-4} \\times \\left(\\frac{\\rho_0}{R_n}\\right)^{0.5} \\times v_0^3 = 1.83 \\times 10^{-4} \\times (0.122)^{0.5} \\times (3000)^3 \\approx 1.73 \\text{ MW/m}^2</annotation></semantics></math></span></p>\n<p>Since density decays as <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>e</mi><mrow><mo>−</mo><msub><mi>v</mi><mn>0</mn></msub><mi>t</mi><mi mathvariant=\"normal\">/</mi><mi>H</mi></mrow></msup></mrow><annotation encoding=\"application/x-tex\">e^{-v_0 t / H}</annotation></semantics></math></span>, heating rate decays as <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>e</mi><mrow><mo>−</mo><msub><mi>v</mi><mn>0</mn></msub><mi>t</mi><mi mathvariant=\"normal\">/</mi><mn>2</mn><mi>H</mi></mrow></msup></mrow><annotation encoding=\"application/x-tex\">e^{-v_0 t / 2H}</annotation></semantics></math></span>. Integrating:</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>Q</mi><mtext>total</mtext></msub><mo>=</mo><msubsup><mo>∫</mo><mn>0</mn><mi mathvariant=\"normal\">∞</mi></msubsup><msub><mover accent=\"true\"><mi>q</mi><mo>˙</mo></mover><mn>0</mn></msub><mtext> </mtext><msup><mi>e</mi><mrow><mo>−</mo><msub><mi>v</mi><mn>0</mn></msub><mi>t</mi><mi mathvariant=\"normal\">/</mi><mn>2</mn><mi>H</mi></mrow></msup><mtext> </mtext><mi>d</mi><mi>t</mi><mo>=</mo><msub><mover accent=\"true\"><mi>q</mi><mo>˙</mo></mover><mn>0</mn></msub><mo>⋅</mo><mfrac><mrow><mn>2</mn><mi>H</mi></mrow><msub><mi>v</mi><mn>0</mn></msub></mfrac><mo>=</mo><mn>1.726</mn><mo>×</mo><msup><mn>10</mn><mn>6</mn></msup><mo>×</mo><mfrac><mrow><mn>2</mn><mo>×</mo><mn>7500</mn></mrow><mn>3000</mn></mfrac><mo>≈</mo><mrow><mn mathvariant=\"bold\">8.6</mn><msup><mtext> MJ/m</mtext><mn mathvariant=\"bold\">2</mn></msup></mrow></mrow><annotation encoding=\"application/x-tex\">Q_{\\text{total}} = \\int_0^\\infty \\dot{q}_0 \\, e^{-v_0 t / 2H} \\, dt = \\dot{q}_0 \\cdot \\frac{2H}{v_0} = 1.726 \\times 10^6 \\times \\frac{2 \\times 7500}{3000} \\approx \\mathbf{8.6 \\text{ MJ/m}^2}</annotation></semantics></math></span></p>\n<p><strong>Why duration matters.</strong> The heat flux falls half as fast as the force in the exponent. A five-second exposure at peak flux delivers as much heat as the whole idealised climb. A returning vehicle follows a different path. We would need its heating history to size the shield.</p>\n<h4>3. Structural Analysis</h4>\n<p><strong>Bending at the wing root.</strong> Put half the 134.5 MN of lift on each wing. With an assumed four-metre moment arm on each side, the bending moment is</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>M</mi><mtext>bend</mtext></msub><mo>=</mo><mfrac><mn>134.5</mn><mn>2</mn></mfrac><mo>×</mo><mn>4</mn><mo>≈</mo><mn>269</mn><mtext> MN</mtext><mo>⋅</mo><mtext>m</mtext></mrow><annotation encoding=\"application/x-tex\">M_{\\text{bend}} = \\frac{134.5}{2} \\times 4 \\approx 269\\ \\text{MN}\\cdot\\text{m}</annotation></semantics></math></span></p>\n<p>Take a simplified carbon-fibre box section. The root chord is 16 m, the depth 7% of the chord and the assumed structural area 25% of the section. With the resisting material idealised at a distance <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>c</mi><mo>=</mo><mn>0.56</mn></mrow><annotation encoding=\"application/x-tex\">c = 0.56</annotation></semantics></math></span> m from the neutral axis,</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>A</mi><mtext>struct</mtext></msub><mo>≈</mo><mn>16</mn><mo>×</mo><mn>1.12</mn><mo>×</mo><mn>0.25</mn><mo>≈</mo><mn>4.48</mn><msup><mtext> m</mtext><mn>2</mn></msup><mo separator=\"true\">,</mo><mspace width=\"1em\"/><mi>σ</mi><mo>=</mo><mfrac><msub><mi>M</mi><mtext>bend</mtext></msub><mrow><msub><mi>A</mi><mtext>struct</mtext></msub><mo>⋅</mo><mi>c</mi></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>269</mn><mo>×</mo><msup><mn>10</mn><mn>6</mn></msup></mrow><mrow><mn>4.48</mn><mo>×</mo><mn>0.56</mn></mrow></mfrac><mo>≈</mo><mrow><mn mathvariant=\"bold\">107</mn><mtext> MPa</mtext></mrow></mrow><annotation encoding=\"application/x-tex\">A_{\\text{struct}} \\approx 16 \\times 1.12 \\times 0.25 \\approx 4.48 \\text{ m}^2, \\quad \\sigma = \\frac{M_{\\text{bend}}}{A_{\\text{struct}} \\cdot c} = \\frac{269 \\times 10^6}{4.48 \\times 0.56} \\approx \\mathbf{107 \\text{ MPa}}</annotation></semantics></math></span></p>\n<p>This gives the scale of the stress in an ideal section. Real joints, buckling, heating and repeated flights determine how much load a wing can carry.</p>\n<p><strong>Noise and vibration.</strong> Suppose pressure fluctuations have a root mean square of 0.5–1% of the dynamic pressure. At <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>q</mi><mo>=</mo><mn>549</mn></mrow><annotation encoding=\"application/x-tex\">q = 549</annotation></semantics></math></span> kPa that is 2.75–5.49 kPa, roughly 163–169 dB relative to 20 µPa. How that pulse reaches the cargo depends on the structure around it.</p>\n<h4>4. Integrated Stress Comparison: Exit vs Re-entry</h4>\n<p>The freight vehicle faces its sharpest acceleration on the way out. On the return it has to shed nearly eight kilometres per second. The two journeys ask different things of the same structure.</p>\n<p>In the fixed-direction approximation, the exit pulse delivers about 699 m/s of lift impulse and 466 m/s of drag impulse per kilogram, about 840 m/s in combination. That much drag would change the climb itself. A constant-speed calculation cannot settle whether the vehicle reaches orbit.</p>\n<h4>5. Design Requirements Summary</h4>\n<p>The test is a complete round trip. Can the vehicle hold its bank through the pressure pulse, protect its load, survive the return and fly again within the mass allowance? The 34.3 g estimate concerns the air at exit. The separate load in the tunnel reaches 58.4 g in the bend and 67.68 g on the vertical straight for hardened freight (E). Both count.</p>"},{"id":"D","title":"How Much Propellant Stays on the Ground?","html":"<p>Hold the final mass <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>m</mi><mi>f</mi></msub></mrow><annotation encoding=\"application/x-tex\">m_f</annotation></semantics></math></span> at 100 tonnes, including the empty vehicle, its payload and the remaining propellant. Let <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>m</mi><mn>0</mn></msub></mrow><annotation encoding=\"application/x-tex\">m_0</annotation></semantics></math></span> be the initial mass. The engine&#39;s specific impulse <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>I</mi><mrow><mi>s</mi><mi>p</mi></mrow></msub></mrow><annotation encoding=\"application/x-tex\">I_{sp}</annotation></semantics></math></span> times standard gravity <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>g</mi><mn>0</mn></msub></mrow><annotation encoding=\"application/x-tex\">g_0</annotation></semantics></math></span> gives the effective exhaust speed <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>v</mi><mi>e</mi></msub></mrow><annotation encoding=\"application/x-tex\">v_e</annotation></semantics></math></span>.</p>\n<p>Tsiolkovsky&#39;s equation <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi><mo>=</mo><msub><mi>v</mi><mi>e</mi></msub><mi>ln</mi><mo>⁡</mo><mo stretchy=\"false\">(</mo><msub><mi>m</mi><mn>0</mn></msub><mi mathvariant=\"normal\">/</mi><msub><mi>m</mi><mi>f</mi></msub><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">\\Delta v = v_e \\ln(m_0 / m_f)</annotation></semantics></math></span> gives a mass ratio <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>m</mi><mn>0</mn></msub><mi mathvariant=\"normal\">/</mi><msub><mi>m</mi><mi>f</mi></msub><mo>=</mo><msup><mi>e</mi><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi><mi mathvariant=\"normal\">/</mi><msub><mi>v</mi><mi>e</mi></msub></mrow></msup></mrow><annotation encoding=\"application/x-tex\">m_0/m_f = e^{\\Delta v / v_e}</annotation></semantics></math></span> and a propellant fraction <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>−</mo><msub><mi>m</mi><mi>f</mi></msub><mi mathvariant=\"normal\">/</mi><msub><mi>m</mi><mn>0</mn></msub><mo>=</mo><mn>1</mn><mo>−</mo><msup><mi>e</mi><mrow><mo>−</mo><mi mathvariant=\"normal\">Δ</mi><mi>v</mi><mi mathvariant=\"normal\">/</mi><msub><mi>v</mi><mi>e</mi></msub></mrow></msup></mrow><annotation encoding=\"application/x-tex\">1 - m_f/m_0 = 1 - e^{-\\Delta v / v_e}</annotation></semantics></math></span>. <a href=\"#\" data-ref=\"K\">Appendix K</a> counts only the cargo when pricing a delivery.</p>\n<p>Kerolox burns kerosene with oxygen. Hydrolox burns hydrogen with oxygen. Nuclear thermal propulsion (NTP) heats hydrogen in a reactor. The first two rows are optimistic assumptions at fixed specific impulse. Q uses different, trajectory-averaged values for launch from the ground.</p>\n<table>\n<thead>\n<tr>\n<th>Scenario</th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">\\Delta v</annotation></semantics></math></span> (km/s)</th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>I</mi><mrow><mi>s</mi><mi>p</mi></mrow></msub></mrow><annotation encoding=\"application/x-tex\">I_{sp}</annotation></semantics></math></span> (s)</th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>v</mi><mi>e</mi></msub></mrow><annotation encoding=\"application/x-tex\">v_e</annotation></semantics></math></span> (km/s)</th>\n<th>Mass ratio</th>\n<th>Propellant (t)</th>\n<th>Savings</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>All-rocket, kerolox</td>\n<td>9.2</td>\n<td>380</td>\n<td>3.73</td>\n<td>11.81</td>\n<td>1,081</td>\n<td>—</td>\n</tr>\n<tr>\n<td>All-rocket, hydrolox</td>\n<td>9.2</td>\n<td>465</td>\n<td>4.56</td>\n<td>7.52</td>\n<td>652</td>\n<td>40%</td>\n</tr>\n<tr>\n<td><strong>Launcher + aero (18 km human, 780 m/s) + hydrolox</strong></td>\n<td><strong>7.744</strong></td>\n<td><strong>452.3</strong></td>\n<td><strong>4.44</strong></td>\n<td><strong>5.73</strong></td>\n<td><strong>473</strong></td>\n<td><strong>56%</strong></td>\n</tr>\n<tr>\n<td>Launcher + aero (18 km cargo) + hydrolox</td>\n<td>7.120</td>\n<td>465</td>\n<td>4.56</td>\n<td>4.77</td>\n<td>377</td>\n<td>65%</td>\n</tr>\n<tr>\n<td>Launcher + aero (18 km cargo) + NTP</td>\n<td>7.120</td>\n<td>900</td>\n<td>8.83</td>\n<td>2.24</td>\n<td>124</td>\n<td>89%</td>\n</tr>\n</tbody></table>\n<p>Savings use the all-rocket kerolox baseline. The two assisted hydrolox rows use the flights in <a href=\"#\" data-ref=\"B\">Appendix B</a>. The passenger ship actually reaches orbit weighing 94.51 t and the freighter 100.95 t.</p>\n<p><a href=\"#\" data-ref=\"D2\">Appendix D2</a> separates the savings from the engine choice and the assisted flight.</p>"},{"id":"D2","title":"Savings Decomposition","html":"<p>The cargo flight saves 704 tonnes in the comparison above. How much comes from the mountain, including the turn, and how much from the engine? Change one assumption at a time. The shares depend on the order.</p>\n<table>\n<thead>\n<tr>\n<th>Step</th>\n<th>Change</th>\n<th>Isp (s)</th>\n<th>Δv (km/s)</th>\n<th>Propellant (t)</th>\n<th>Incremental saving</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Baseline: all-rocket kerolox</td>\n<td>—</td>\n<td>380</td>\n<td>9.2</td>\n<td>1,081</td>\n<td>—</td>\n</tr>\n<tr>\n<td>1. Switch to vacuum hydrolox</td>\n<td>Isp 380→465</td>\n<td>465</td>\n<td>9.2</td>\n<td>652</td>\n<td>429 t (61% of total)</td>\n</tr>\n<tr>\n<td>2. Assisted flight</td>\n<td>Δv 9.2→7.12</td>\n<td>465</td>\n<td>7.12</td>\n<td>377</td>\n<td>275 t (39% of total)</td>\n</tr>\n</tbody></table>\n<p>The largest saving in this order comes from the engine. The reason the gains compound is visible in <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>m</mi><mrow><mi>p</mi><mi>r</mi><mi>o</mi><mi>p</mi><mi>e</mi><mi>l</mi><mi>l</mi><mi>a</mi><mi>n</mi><mi>t</mi></mrow></msub><mo>=</mo><msub><mi>m</mi><mrow><mi>f</mi><mi>i</mi><mi>n</mi><mi>a</mi><mi>l</mi></mrow></msub><mo>×</mo><mo stretchy=\"false\">(</mo><msup><mi>e</mi><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi><mi mathvariant=\"normal\">/</mi><msub><mi>v</mi><mi>e</mi></msub></mrow></msup><mo>−</mo><mn>1</mn><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">m_{propellant} = m_{final} \\times (e^{\\Delta v / v_e} - 1)</annotation></semantics></math></span>. The launcher reduces the speed the engine must supply. Hydrogen raises the exhaust speed. Together they bring the exponent from <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>9.2</mn><mi mathvariant=\"normal\">/</mi><mn>3.73</mn><mo>=</mo><mn>2.47</mn></mrow><annotation encoding=\"application/x-tex\">9.2/3.73=2.47</annotation></semantics></math></span> to <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>7.12</mn><mi mathvariant=\"normal\">/</mi><mn>4.56</mn><mo>=</mo><mn>1.56</mn></mrow><annotation encoding=\"application/x-tex\">7.12/4.56=1.56</annotation></semantics></math></span>. The mass ratio falls 60% and the propellant mass 65%.</p>\n<p><strong>Other engines.</strong> These comparisons use the same 7.12 km/s cargo budget and the same 100 t final mass. The 348 s kerolox example here differs from D&#39;s 380 s reference.</p>\n<table>\n<thead>\n<tr>\n<th>Propellant</th>\n<th>Sea-level Isp (s)</th>\n<th>Vacuum Isp (s)</th>\n<th>Propellant at 7.12 km/s duty (t)</th>\n<th>Savings vs kerolox baseline</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Kerolox (RP-1/LOX)</td>\n<td>~282</td>\n<td>~348</td>\n<td>706</td>\n<td>35%</td>\n</tr>\n<tr>\n<td>Methalox (CH₄/LOX)</td>\n<td>~327</td>\n<td>~363</td>\n<td>639</td>\n<td>41%</td>\n</tr>\n<tr>\n<td>Hydrolox (H₂/LOX)</td>\n<td>~366</td>\n<td>~465</td>\n<td>377</td>\n<td>65%</td>\n</tr>\n<tr>\n<td>NTP (H₂ expander)</td>\n<td>—</td>\n<td>~900</td>\n<td>124</td>\n<td>89%</td>\n</tr>\n</tbody></table>\n<p>The tabulated vacuum values for kerolox and methalox differ by about 4% (348 and 363 s). Hydrolox at 465 s is 28% above methalox, reducing the modelled propellant from 639 to 377 t. The lifting body offers volume for hydrogen&#39;s larger tanks.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"6\">[6]</a></sup> <sup><a href=\"#\" data-ref=\"Refs\" data-num=\"19\">[19]</a></sup></p>\n<p><strong>How much turns on the engine?</strong> At the same 18 km exit, substituting the passenger thrust and specific impulse in the freight calculation brings the load down from 47.6 to 42.3 tonnes. I kept the empty mass fixed. A heavier installation would leave less room for freight.</p>"},{"id":"E","title":"Launcher Acceleration and Path Length","html":"<p><em>The mountain provides the structure; the bore provides the path.</em></p>\n<p>Required acceleration track length: <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>s</mi><mo>=</mo><msup><mi>v</mi><mn>2</mn></msup><mi mathvariant=\"normal\">/</mi><mo stretchy=\"false\">(</mo><mn>2</mn><mi>a</mi><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">s = v^2 / (2a)</annotation></semantics></math></span></p>\n<table>\n<thead>\n<tr>\n<th>Exit speed</th>\n<th>3 g (human ref)</th>\n<th>5 g (crew peak)</th>\n<th>10 g (cargo gentle)</th>\n<th>20 g (cargo ref)</th>\n<th>30 g (cargo max)</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>1.5 km/s</td>\n<td>38.2 km</td>\n<td>22.9 km</td>\n<td>11.5 km</td>\n<td>5.7 km</td>\n<td>3.8 km</td>\n</tr>\n<tr>\n<td>2.0 km/s</td>\n<td>68.0 km</td>\n<td>40.8 km</td>\n<td>20.4 km</td>\n<td>10.2 km</td>\n<td>6.8 km</td>\n</tr>\n<tr>\n<td>2.5 km/s</td>\n<td>106.2 km</td>\n<td>63.7 km</td>\n<td>31.9 km</td>\n<td>15.9 km</td>\n<td>10.6 km</td>\n</tr>\n<tr>\n<td>3.0 km/s</td>\n<td>153.0 km</td>\n<td>91.8 km</td>\n<td>45.9 km</td>\n<td>22.9 km</td>\n<td>15.3 km</td>\n</tr>\n</tbody></table>\n<p>My first sketch had the ship reach nearly 900 m/s before the track curved upwards. An 18 km circular arc through 70° would rise 13.84 km on its own. Put a 12 km straight approach in front of it and work back from an 8 km summit. The entrance ends up nearly ten kilometres below sea level.</p>\n<p>Here is a shorter path that fits the available rise. Imagine travelling in from the valley through an access tunnel to a departure hall about 195 m above sea level.</p>\n<table>\n<thead>\n<tr>\n<th>Powered track</th>\n<th align=\"right\">Length</th>\n<th align=\"right\">Height gained</th>\n<th align=\"right\">Passenger time</th>\n<th align=\"right\">Fast freight time</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Horizontal straight</td>\n<td align=\"right\">2,000 m</td>\n<td align=\"right\">0 m</td>\n<td align=\"right\">26.67 s</td>\n<td align=\"right\">8.16 s</td>\n</tr>\n<tr>\n<td>Quarter turn</td>\n<td align=\"right\">1,000 m</td>\n<td align=\"right\">605 m</td>\n<td align=\"right\">6.67 s</td>\n<td align=\"right\">2.04 s</td>\n</tr>\n<tr>\n<td>Vertical straight</td>\n<td align=\"right\">7,200 m</td>\n<td align=\"right\">7,200 m</td>\n<td align=\"right\">13.75 s</td>\n<td align=\"right\">4.09 s</td>\n</tr>\n<tr>\n<td><strong>Total to the summit</strong></td>\n<td align=\"right\"><strong>10,200 m</strong></td>\n<td align=\"right\"><strong>7,805 m</strong></td>\n<td align=\"right\"><strong>47.09 s</strong></td>\n<td align=\"right\"><strong>14.29 s</strong></td>\n</tr>\n</tbody></table>\n<p>The passenger ship takes the bend at 150 m/s. Fast freight takes it at 490 m/s. In the last 7.2 km, the passenger ship gains another 747 m/s and the freight ship another 2,543 m/s. Both leave the mountain travelling vertically.</p>\n<p><strong>The coast fixes the summit speed.</strong> Take constant gravity <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mo>=</mo><mn>9.80665</mn></mrow><annotation encoding=\"application/x-tex\">g = 9.80665</annotation></semantics></math></span> m/s². To emerge at speed <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">v</annotation></semantics></math></span> after coasting up <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>H</mi><mo>=</mo><mn>10,000</mn></mrow><annotation encoding=\"application/x-tex\">H = 10{,}000</annotation></semantics></math></span> m in vacuum, the ship must leave the coils at speed <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>V</mi></mrow><annotation encoding=\"application/x-tex\">V</annotation></semantics></math></span>. The time between those two events is <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi></mrow><annotation encoding=\"application/x-tex\">t</annotation></semantics></math></span>.</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>V</mi><mo>=</mo><msqrt><mrow><msup><mi>v</mi><mn>2</mn></msup><mo>+</mo><mn>2</mn><mi>g</mi><mi>H</mi></mrow></msqrt><mo separator=\"true\">,</mo><mspace width=\"2em\"/><mi>t</mi><mo>=</mo><mfrac><mrow><mn>2</mn><mi>H</mi></mrow><mrow><mi>V</mi><mo>+</mo><mi>v</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">V = \\sqrt{v^2 + 2gH}, \\qquad t = \\frac{2H}{V+v}</annotation></semantics></math></span></p>\n<table>\n<thead>\n<tr>\n<th>Flight</th>\n<th align=\"right\">At 8 km, coils end</th>\n<th align=\"right\">Time in vacuum above summit</th>\n<th align=\"right\">At 18 km, air begins</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Passenger</td>\n<td align=\"right\">896.96 m/s</td>\n<td align=\"right\">11.93 s</td>\n<td align=\"right\">780 m/s</td>\n</tr>\n<tr>\n<td>Fast freight</td>\n<td align=\"right\">3,032.51 m/s</td>\n<td align=\"right\">3.32 s</td>\n<td align=\"right\">3,000 m/s</td>\n</tr>\n</tbody></table>\n<p><strong>How to reproduce the bend.</strong> Let <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>u</mi></mrow><annotation encoding=\"application/x-tex\">u</annotation></semantics></math></span> be the fraction of the kilometre travelled along the curve. Measure the track angle <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>θ</mi></mrow><annotation encoding=\"application/x-tex\">\\theta</annotation></semantics></math></span> upwards from horizontal, in radians.</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>θ</mi><mo stretchy=\"false\">(</mo><mi>u</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mfrac><mi>π</mi><mn>2</mn></mfrac><mo stretchy=\"false\">(</mo><mn>3</mn><msup><mi>u</mi><mn>2</mn></msup><mo>−</mo><mn>2</mn><msup><mi>u</mi><mn>3</mn></msup><mo stretchy=\"false\">)</mo><mo separator=\"true\">,</mo><mspace width=\"2em\"/><mi>κ</mi><mo stretchy=\"false\">(</mo><mi>u</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mfrac><mrow><mn>3</mn><mi>π</mi></mrow><mrow><mn>1,000</mn><mtext> </mtext><mi mathvariant=\"normal\">m</mi></mrow></mfrac><mi>u</mi><mo stretchy=\"false\">(</mo><mn>1</mn><mo>−</mo><mi>u</mi><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">\\theta(u) = \\frac{\\pi}{2}(3u^2-2u^3), \\qquad\n\\kappa(u) = \\frac{3\\pi}{1{,}000\\ \\mathrm{m}}u(1-u)</annotation></semantics></math></span></p>\n<p>The curvature <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>κ</mi></mrow><annotation encoding=\"application/x-tex\">\\kappa</annotation></semantics></math></span> starts and ends at zero. At the tightest point the radius is 424 m. Integrating <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>sin</mi><mo>⁡</mo><mi>θ</mi></mrow><annotation encoding=\"application/x-tex\">\\sin\\theta</annotation></semantics></math></span> and <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>cos</mi><mo>⁡</mo><mi>θ</mi></mrow><annotation encoding=\"application/x-tex\">\\cos\\theta</annotation></semantics></math></span> along the curve gives the same distance in each direction, 605.14 m up and 605.14 m across. That puts the departure hall only 2.61 km horizontally from the shaft. The access tunnel from the valley could be much longer.</p>\n<p><strong>What do the passengers feel?</strong> Hold a constant speed <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>U</mi></mrow><annotation encoding=\"application/x-tex\">U</annotation></semantics></math></span> through the bend. The coils must both turn the ship and support its weight. Along the track they supply <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mi>sin</mi><mo>⁡</mo><mi>θ</mi></mrow><annotation encoding=\"application/x-tex\">g\\sin\\theta</annotation></semantics></math></span> per unit mass. Towards the centre of curvature they supply <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>U</mi><mn>2</mn></msup><mi>κ</mi><mo>+</mo><mi>g</mi><mi>cos</mi><mo>⁡</mo><mi>θ</mi></mrow><annotation encoding=\"application/x-tex\">U^2\\kappa + g\\cos\\theta</annotation></semantics></math></span>. Combining the two gives the load in units of gravity.</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>n</mi><mo>=</mo><msqrt><mrow><msup><mrow><mi>sin</mi><mo>⁡</mo></mrow><mn>2</mn></msup><mi>θ</mi><mo>+</mo><msup><mrow><mo fence=\"true\">(</mo><mfrac><mrow><msup><mi>U</mi><mn>2</mn></msup><mi>κ</mi></mrow><mi>g</mi></mfrac><mo>+</mo><mi>cos</mi><mo>⁡</mo><mi>θ</mi><mo fence=\"true\">)</mo></mrow><mn>2</mn></msup></mrow></msqrt></mrow><annotation encoding=\"application/x-tex\">n = \\sqrt{\\sin^2\\theta + \\left(\\frac{U^2\\kappa}{g}+\\cos\\theta\\right)^2}</annotation></semantics></math></span></p>\n<p>On a straight of length <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>L</mi></mrow><annotation encoding=\"application/x-tex\">L</annotation></semantics></math></span>, with initial and final speeds <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>v</mi><mn>0</mn></msub></mrow><annotation encoding=\"application/x-tex\">v_0</annotation></semantics></math></span> and <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>v</mi><mn>1</mn></msub></mrow><annotation encoding=\"application/x-tex\">v_1</annotation></semantics></math></span>, I let the net acceleration build over <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>τ</mi></mrow><annotation encoding=\"application/x-tex\">\\tau</annotation></semantics></math></span> seconds, hold it steady, then ease it away over the same time. The rise follows half a cosine wave, from zero to full acceleration, and the fall reverses it. By symmetry the average speed is halfway between the two speeds.</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>T</mi><mo>=</mo><mfrac><mrow><mn>2</mn><mi>L</mi></mrow><mrow><msub><mi>v</mi><mn>0</mn></msub><mo>+</mo><msub><mi>v</mi><mn>1</mn></msub></mrow></mfrac><mo separator=\"true\">,</mo><mspace width=\"2em\"/><msub><mi>a</mi><mi>max</mi><mo>⁡</mo></msub><mo>=</mo><mfrac><mrow><msub><mi>v</mi><mn>1</mn></msub><mo>−</mo><msub><mi>v</mi><mn>0</mn></msub></mrow><mrow><mi>T</mi><mo>−</mo><mi>τ</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">T = \\frac{2L}{v_0+v_1}, \\qquad a_{\\max}=\\frac{v_1-v_0}{T-\\tau}</annotation></semantics></math></span></p>\n<p>On the horizontal straight, support against gravity and acceleration along the track act at right angles. The peak load is <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mrow><mn>1</mn><mo>+</mo><mo stretchy=\"false\">(</mo><msub><mi>a</mi><mi>max</mi><mo>⁡</mo></msub><mi mathvariant=\"normal\">/</mi><mi>g</mi><msup><mo stretchy=\"false\">)</mo><mn>2</mn></msup></mrow></msqrt></mrow><annotation encoding=\"application/x-tex\">\\sqrt{1+(a_{\\max}/g)^2}</annotation></semantics></math></span>. On the vertical straight they add directly, giving <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>+</mo><msub><mi>a</mi><mi>max</mi><mo>⁡</mo></msub><mi mathvariant=\"normal\">/</mi><mi>g</mi></mrow><annotation encoding=\"application/x-tex\">1+a_{\\max}/g</annotation></semantics></math></span>.</p>\n<table>\n<thead>\n<tr>\n<th>Flight</th>\n<th align=\"right\">Ramp time at each end, horizontal / vertical</th>\n<th align=\"right\">Horizontal peak</th>\n<th align=\"right\">Bend peak</th>\n<th align=\"right\">Vertical peak</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Passenger</td>\n<td align=\"right\">2.0 s / 0.8 s</td>\n<td align=\"right\">1.18 g</td>\n<td align=\"right\">6.18 g</td>\n<td align=\"right\">6.88 g</td>\n</tr>\n<tr>\n<td>Fast freight</td>\n<td align=\"right\">0.5 s / 0.2 s</td>\n<td align=\"right\">6.60 g</td>\n<td align=\"right\">58.40 g</td>\n<td align=\"right\">67.68 g</td>\n</tr>\n</tbody></table>\n<p>The hardest part of the passenger ride comes <strong>after</strong> the bend. The ship holds 6.88 g for 12.15 seconds. Through the bend the cabin pitches at up to 20° a second. The seat would have to turn inside the cabin to keep the changing load across the chest. NASA sets different limits according to the direction and duration of the load.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"20\">[20]</a></sup> These figures describe the ship&#39;s centre of mass. They leave the seat motion, the rate of change of the load and the transition from the last coil into free fall to be tested.</p>\n<p><strong>What does the mountain feel?</strong> At peak vertical load the coils push up with 36.5 MN on the 541.675 t passenger ship and 319 MN on the 481.10 t freight ship. The mountain takes the opposite force. In the bend the magnetic cradle has to push harder on one side of the vehicle than the other. Uniform pressure around a cylinder would give zero sideways force.</p>\n<p>The <a href=\"https://www.newsd.admin.ch/newsd/message/attachments/39644.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">57 km Gotthard Base Tunnel</a> is nearly level. Here the builders would have to sink a 7.2 km vertical shaft. At a rock density of 2,300 kg/m³, two kilometres of rock above a cavern give a vertical stress of about 45 MPa from weight alone. Faults, water, temperature and the direction of the local stresses matter to the excavation and the vacuum seal.</p>\n<p>The builders would also have to hold the coils in alignment to within millimetres as they heat and cool on every departure. The path fits the available height. Whether it fits a particular mountain would take a geological survey.</p>"},{"id":"F","title":"What Holds Up the Pylon?","html":"<p><em>The terminal pylon remains the weakest engineering link in the architecture.</em></p>\n<p>I began by picturing a guyed radio mast. The stays would carry the wind load out to the mountain. They would also pull down on the mast. The steeper the mountainside, the more cable I would need to reach the rock for a given horizontal span, and the more compression I would put into the tower.</p>\n<p>Then I wondered how far I could let the tower move.</p>\n<p><strong>Two flights through one opening.</strong> Imagine looking down the tube from eighteen kilometres up. The two flights leave the mountain at the same point, travelling vertically on separate occasions. By the time they reach you, one passes about six metres west of the other. The Earth has turned beneath them. The passenger flight, the one farther west, has spent more than three times as long on the way up.</p>\n<p>For a first estimate, take latitude <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ϕ</mi><mo>=</mo><msup><mn>28.5</mn><mo>∘</mo></msup></mrow><annotation encoding=\"application/x-tex\">\\phi = 28.5^\\circ</annotation></semantics></math></span>, constant local gravity <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mo>=</mo><mn>9.80665</mn></mrow><annotation encoding=\"application/x-tex\">g = 9.80665</annotation></semantics></math></span> m/s² and the Earth&#39;s angular speed <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi mathvariant=\"normal\">Ω</mi><mo>=</mo><mn>7.292115</mn><mo>×</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>5</mn></mrow></msup></mrow><annotation encoding=\"application/x-tex\">\\Omega = 7.292115 \\times 10^{-5}</annotation></semantics></math></span> rad/s. At height <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>z</mi></mrow><annotation encoding=\"application/x-tex\">z</annotation></semantics></math></span> above the summit, the time of flight and the westward displacement to first order in <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi mathvariant=\"normal\">Ω</mi></mrow><annotation encoding=\"application/x-tex\">\\Omega</annotation></semantics></math></span> are<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"40\">[40]</a></sup></p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>t</mi><mo>=</mo><mfrac><mrow><mn>2</mn><mi>z</mi></mrow><mrow><mi>v</mi><mo>+</mo><msqrt><mrow><msup><mi>v</mi><mn>2</mn></msup><mo>−</mo><mn>2</mn><mi>g</mi><mi>z</mi></mrow></msqrt></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">t = \\frac{2z}{v + \\sqrt{v^2 - 2gz}}</annotation></semantics></math></span></p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>x</mi><mo>=</mo><mn>2</mn><mi mathvariant=\"normal\">Ω</mi><mi>cos</mi><mo>⁡</mo><mi>ϕ</mi><mrow><mo fence=\"true\">(</mo><mfrac><mrow><mi>v</mi><msup><mi>t</mi><mn>2</mn></msup></mrow><mn>2</mn></mfrac><mo>−</mo><mfrac><mrow><mi>g</mi><msup><mi>t</mi><mn>3</mn></msup></mrow><mn>6</mn></mfrac><mo fence=\"true\">)</mo></mrow></mrow><annotation encoding=\"application/x-tex\">x = 2\\Omega\\cos\\phi\\left(\\frac{vt^2}{2} - \\frac{gt^3}{6}\\right)</annotation></semantics></math></span></p>\n<table>\n<thead>\n<tr>\n<th>Flight</th>\n<th>Summit speed <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">v</annotation></semantics></math></span></th>\n<th>Time in pylon</th>\n<th>West of vertical at exit</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Passenger</td>\n<td>897 m/s</td>\n<td>11.93 s</td>\n<td>7.82 m</td>\n</tr>\n<tr>\n<td>Fast freight</td>\n<td>3,033 m/s</td>\n<td>3.32 s</td>\n<td>2.13 m</td>\n</tr>\n</tbody></table>\n<p>Draw a line halfway between the two paths at every height. It starts vertically at the summit and curves gently west, ending 4.97 m from vertical. That is where I would put the centre of the vacuum tube in still air.</p>\n<p>Suppose each vehicle needs a circle 30 m across, with another 1.5 m clear on every side. I chose both dimensions for the comparison. The 30 m circle allows more room than the 24.88 m wingspan of the craft in the film. The narrowest common opening at the top is then <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>30</mn><mo>+</mo><mn>3</mn><mo>+</mo><mn>5.69</mn><mo>=</mo><mn>38.69</mn></mrow><annotation encoding=\"application/x-tex\">30 + 3 + 5.69 = 38.69</annotation></semantics></math></span> m. A straight vertical tube would need 48.64 m. Give the curved tube a clear diameter of 68 m and the wind can move its centre 14.65 m east or west at the top before it spends that allowance. Every section below has to clear the passing vehicle too. These calculations do not establish a safe clearance for flight.</p>\n<p><strong>A tower without stays.</strong> Try four great columns forming a square 1,200 m across at the summit and 120 m across at the crown. A lattice braces the four faces. Inside it hang sections of aluminium tube, each about 30 m long. The outer structure carries the weight. Rings around the tube help it resist the pressure of the air outside.</p>\n<p>For this trial the four main columns have a combined cross-sectional area of 600 m² at the foot, tapering to 108 m² at the top. I allowed another 95% of their mass for the lattice, joints and transverse structure. At 1,600 kg/m³ for the frame material, the frame, liner and support allowances come to 11.84 million tonnes, before foundations, end closures or construction works.</p>\n<p><strong>A minute of wind.</strong> I modelled the tower as a tapered beam that bends and shears under its own weight and the wind. Give it an effective axial modulus of 140 GPa, shear rigidity of about 3% of its axial rigidity and 2% modal damping. Let a crosswind rise from calm to 20 m/s and fall back to calm over sixty seconds, with the same wind speed at every height. I used a sine-squared pulse and a drag coefficient of 1.2 on the projected width of the liner and one and a half faces of the frame. Make one face ten degrees warmer than the opposite face, with a coefficient of thermal expansion of two parts per million per degree.</p>\n<p>I took the largest displacement over the whole event, including the motion after the wind dies away. The gust moves the top 4.76 m. Uneven heating bows it another 1.51 m in the same direction. At the closest approach there are 8.38 m left beyond the allowance.</p>\n<table>\n<thead>\n<tr>\n<th>Change to the trial</th>\n<th>Clearance left beyond the allowance</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Add four tiers of stays</td>\n<td>+9.07 m</td>\n</tr>\n<tr>\n<td>Leave the frame free of stays</td>\n<td>+8.38 m</td>\n</tr>\n<tr>\n<td>Increase drag on the unstayed structure by 25%</td>\n<td>+7.19 m</td>\n</tr>\n<tr>\n<td>Reduce the opening to 60 m at the original drag coefficient</td>\n<td>+4.48 m</td>\n</tr>\n<tr>\n<td>Combine 25% more drag with a softer frame</td>\n<td>+4.36 m</td>\n</tr>\n<tr>\n<td>Double the peak wind speed to 40 m/s</td>\n<td>−5.90 m</td>\n</tr>\n</tbody></table>\n<p>In the softer frame the axial modulus falls to 110 GPa and the ratio of shear to axial rigidity falls by a quarter. A negative number means the flight has used up its allowance. A shortfall greater than 1.5 m puts the vehicle envelope through the wall.</p>\n<p><strong>How stiff must the frame be?</strong> I varied the effective axial modulus in steps of 5 GPa, keeping the geometry and density fixed. The first value to retain the allowance was 60 GPa in the original wind test. With 25% more drag, a quarter less relative shear rigidity and twice the thermal expansion, it was 90 GPa. Change the width or the weight of the tower and those numbers change with it.</p>\n<p>Stiffness tells us how far a member deforms under load. Strength tells us when it fails. A separate steady wind calculation at 70 m/s puts about 239 MPa of compression into the most heavily loaded main column in the reference frame. One diagonal reaches 53% of its ideal buckling load. Let it go twice as far between effective supports and that fraction quadruples.</p>\n<p>My first proposal drew on the tensile strength of carbon nanotube fibres.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"21\">[21]</a></sup> For these columns I would start with high-modulus carbon fibre. Toray reports compressive moduli of 293–325 GPa along the fibres in one family of unidirectional laminates. NASA measured 21–34 GPa in compression in three nanotube-fibre composites.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"41\">[41]</a></sup> What matters here is how much stiffness survives the journey from a strip of material to a braced column with joints in it.</p>\n<p><strong>Could you book a flight in January?</strong> I applied 613 complete wind profiles from weather balloons launched at Lhasa in 2025, taking the wind speed and direction at each kilometre from 8 to 18 km.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"42\">[42]</a></sup> With the same adverse temperature difference, the unstayed frame retained the allowance in 495 of those static calculations. In June, July and August it did so in 154 out of 154. In December, January and February, 62 out of 152.</p>\n<p>The balloons drift as they climb. Of 730 nominal observations, 117 were missing or incomplete. One year over Lhasa tells us little about gusts, vortex shedding or the wind over a particular ridge. Before I promised a departure in January I would want several winters of measurements on the mountain itself. Even on a day when every flight is cancelled, the tower has to stand.</p>\n<p><strong>Where I would start.</strong> Take two adjoining sections of tube. Each puts about 20.5 MN of weight into its supports. A 40 °C temperature change makes each section grow about 25 mm relative to the frame. The joint has to let that happen and hold a vacuum. I would start by applying a 40 kPa pressure difference from the outside and moving one support relative to the other. Small imperfections in the welded shell can change the load at which it buckles.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"43\">[43]</a></sup></p>\n<p>Then there is the mountain. Put the centre of our square on the tip of a cone sloping at 22.5° and the ground under each corner is 351 m below the summit. The calculation assumes four fixed feet at the same height. A survey could end the proposal there. The film shows one way the feet might sit in the rock. Its curved outer ribs simplify the bracing of the straight taper used in this calculation.</p>\n<p>How useful is the mountain if we never build the tower?</p>"},{"id":"F2","title":"What If the Tube Ends at the Summit?","html":"<p>Take away the tower and leave the coils and their timing exactly as in <a href=\"#\" data-ref=\"E\">E</a>. Both ships meet the air travelling vertically at 8 km. They meet it a little faster, too, because they have yet to spend ten kilometres of climb slowing down.</p>\n<table>\n<thead>\n<tr>\n<th>Flight</th>\n<th align=\"right\">Speed at the summit</th>\n<th align=\"right\">Dynamic pressure there</th>\n<th align=\"right\">Dynamic pressure with the tower at 18 km</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Passenger</td>\n<td align=\"right\">897 m/s</td>\n<td align=\"right\">212 kPa</td>\n<td align=\"right\">37 kPa</td>\n</tr>\n<tr>\n<td>Fast freight</td>\n<td align=\"right\">3,033 m/s</td>\n<td align=\"right\">2,422 kPa</td>\n<td align=\"right\">549 kPa</td>\n</tr>\n</tbody></table>\n<p>I used <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>q</mi><mo>=</mo><mi>ρ</mi><msup><mi>v</mi><mn>2</mn></msup><mi mathvariant=\"normal\">/</mi><mn>2</mn></mrow><annotation encoding=\"application/x-tex\">q = \\rho v^2/2</annotation></semantics></math></span> and air densities of 0.52675 and 0.122 kg/m³. To hold the passenger flight to the 40 kPa comparison in <a href=\"#\" data-ref=\"A\">A</a>, the ship would have to leave the summit at about 390 m/s or less.</p>\n<p>Could water and shielding go first? At the same lift and drag coefficients as in <a href=\"#\" data-ref=\"C3\">C3</a>, the air alone would put about 151 g on the freight ship at the summit. That estimate lasts only an instant. The ship would begin losing speed and changing direction at once.</p>\n<p>The spacecraft would have to survive that load even if it carried only water.</p>"},{"id":"G","title":"From One Flight to a Timetable","html":"<p>A daily service has a day to collect its electricity and seconds to spend it.</p>\n<p><strong>Energy per departure.</strong> For a total launched mass <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>M</mi></mrow><annotation encoding=\"application/x-tex\">M</annotation></semantics></math></span>, including propellant, the kinetic energy at speed <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">v</annotation></semantics></math></span> is</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>E</mi><mrow><mi>l</mi><mi>a</mi><mi>u</mi><mi>n</mi><mi>c</mi><mi>h</mi></mrow></msub><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mi>M</mi><msup><mi>v</mi><mn>2</mn></msup></mrow><annotation encoding=\"application/x-tex\">E_{launch} = \\frac{1}{2}Mv^2</annotation></semantics></math></span></p>\n<table>\n<thead>\n<tr>\n<th>Post-burn mass</th>\n<th>Propellant loaded</th>\n<th>Total launched mass</th>\n<th>Exit speed</th>\n<th>Kinetic energy</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>100.95 t</td>\n<td>385 t (freight, 7.12 km/s)</td>\n<td>481.1 t</td>\n<td>3 km/s</td>\n<td>2.165 TJ (0.601 GWh)</td>\n</tr>\n<tr>\n<td>94.51 t</td>\n<td>453.17 t (passengers, 7.744 km/s)</td>\n<td>541.675 t</td>\n<td>780 m/s</td>\n<td>0.165 TJ (0.046 GWh)</td>\n</tr>\n</tbody></table>\n<p>Allow for losses in the coils, electronics and cooling. The climb from the entrance at 195 m to the exit at 18 km adds <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>M</mi><mi>g</mi><mi mathvariant=\"normal\">Δ</mi><mi>h</mi></mrow><annotation encoding=\"application/x-tex\">Mg\\Delta h</annotation></semantics></math></span>, bringing the totals to 2.249 TJ and 0.259 TJ respectively. The next table assumes 60% of the electricity becomes mechanical work. At 70% the electricity bill falls by a seventh.</p>\n<table>\n<thead>\n<tr>\n<th>Case</th>\n<th>Gross energy per shot</th>\n<th>At daily cadence</th>\n<th>At 6-hour cadence</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Freight</td>\n<td>~1.041 GWh</td>\n<td>~43.4 MW avg</td>\n<td>~174 MW avg</td>\n</tr>\n<tr>\n<td>Passengers</td>\n<td>~0.120 GWh</td>\n<td>~5.0 MW avg</td>\n<td>~20 MW avg</td>\n</tr>\n</tbody></table>\n<p><strong>Power during launch.</strong> Delivering 2.249 TJ in 14.29 seconds at 60% efficiency takes about 262 GW of electricity on average during that pulse, peaking near 1.58 TW. The passenger flight averages 9.2 GW and peaks near 53 GW. The daily average is small by comparison. The engineering question is how to store energy over hours and release it in seconds. Smaller systems establish the principle.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"22\">[22]</a></sup><sup><a href=\"#\" data-ref=\"Refs\" data-num=\"23\">[23]</a></sup><sup><a href=\"#\" data-ref=\"Refs\" data-num=\"24\">[24]</a></sup></p>\n<p><strong>Freight delivered.</strong> The table illustrates a service with 100.95 t reaching orbit on each trip, including 48.5 t of vehicle, 4.85 t of propellant and 47.6 t of cargo, running every day. In 2024 the world launched 2,171 t of spacecraft.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"8\">[8]</a></sup></p>\n<table>\n<thead>\n<tr>\n<th>Departures</th>\n<th>Vehicle plus cargo per year</th>\n<th>Cargo per year</th>\n<th>Cargo compared with 2024 spacecraft mass</th>\n<th>Share of world electricity</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Daily</td>\n<td>~35,077 t</td>\n<td>17,374 t</td>\n<td>8×</td>\n<td>~0.01%</td>\n</tr>\n<tr>\n<td>Every six hours</td>\n<td>140,306 t</td>\n<td>69,496 t</td>\n<td>32×</td>\n<td>~0.03–0.04%</td>\n</tr>\n<tr>\n<td>Hourly</td>\n<td>841,836 t</td>\n<td>416,976 t</td>\n<td>192×</td>\n<td>~0.2%</td>\n</tr>\n</tbody></table>\n<p>K allows 115–155 kWh per delivered kilogram, including propellant production. At hourly service that&#39;s 48–65 TWh a year, against world generation of roughly <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mn>10</mn><mn>20</mn></msup></mrow><annotation encoding=\"application/x-tex\">10^{20}</annotation></semantics></math></span> joules, or 28,000 TWh.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"25\">[25]</a></sup> L separately considers a larger service delivering 100 t of cargo per flight.</p>"},{"id":"H","title":"Why the Moon Supplies the Bricks","html":"<p>Compare what it takes to lift the same mass clear of each world.</p>\n<table>\n<thead>\n<tr>\n<th>Body</th>\n<th>Surface gravity</th>\n<th>Escape velocity</th>\n<th>Specific energy to escape (MJ/kg)</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Earth</td>\n<td>9.81 m/s²</td>\n<td>11.2 km/s</td>\n<td>62.7</td>\n</tr>\n<tr>\n<td>Moon</td>\n<td>1.62 m/s²</td>\n<td>2.38 km/s</td>\n<td>2.83</td>\n</tr>\n</tbody></table>\n<p>Escaping the Moon takes 4.5% of the energy per kilogram. For a different destination, high Earth orbit, the National Commission on Space estimated the lunar journey would take less than a twentieth of the energy from Earth.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"10\">[10]</a></sup></p>\n<p>O&#39;Neill proposed sending construction materials up from the Moon by mass driver.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"26\">[26]</a></sup> J estimates the cost.</p>\n<p><strong>What is in the soil?</strong> The rounded composition below illustrates one mix. Apollo samples vary by site.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"12\">[12]</a></sup></p>\n<table>\n<thead>\n<tr>\n<th>Element</th>\n<th>Mass fraction</th>\n<th>Primary use</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Oxygen</td>\n<td>~45%</td>\n<td>Propellant oxidiser, life support, water production</td>\n</tr>\n<tr>\n<td>Silicon</td>\n<td>~21%</td>\n<td>Solar cells, glass, ceramics</td>\n</tr>\n<tr>\n<td>Aluminium</td>\n<td>~11%</td>\n<td>Structural metal, conductors</td>\n</tr>\n<tr>\n<td>Iron</td>\n<td>~6%</td>\n<td>Structural steel, magnetic materials</td>\n</tr>\n<tr>\n<td>Calcium</td>\n<td>~11%</td>\n<td>Cement, ceramics</td>\n</tr>\n<tr>\n<td>Magnesium</td>\n<td>~5%</td>\n<td>Structural alloys</td>\n</tr>\n<tr>\n<td>Other elements, including titanium</td>\n<td>~1%</td>\n<td>Specialised alloys</td>\n</tr>\n</tbody></table>\n<p>Most of that oxygen is bound up in minerals. P asks what it costs to get it out.</p>"},{"id":"I","title":"What Reaches the Stratosphere?","html":"<p>Maloney and colleagues modelled the effect of increasing the soot from rocket launches to ten times their baseline. The stratosphere warmed and ozone fell.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"3\">[3]</a></sup> A NASA review also calls for better measurements of what comes back down.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"27\">[27]</a></sup></p>\n<p>Meridian removes combustion from the first stage. What happens higher up depends on the second. Here are three of D&#39;s cases, each ending with 100 t in orbit.</p>\n<table>\n<thead>\n<tr>\n<th>Flight</th>\n<th>Where the engine runs</th>\n<th>Principal exhaust concern</th>\n<th>Propellant used</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Kerosene rocket</td>\n<td>From the ground</td>\n<td>Soot in the stratosphere</td>\n<td>~1,081 t</td>\n</tr>\n<tr>\n<td>Meridian and hydrolox, freight</td>\n<td>About 276 s after exit, above 120 km</td>\n<td>Water vapour</td>\n<td>~377 t</td>\n</tr>\n<tr>\n<td>Meridian and hydrolox, passengers</td>\n<td>From 25.6 km, with a restart</td>\n<td>Water vapour</td>\n<td>~473 t</td>\n</tr>\n</tbody></table>\n<p>On the actual flights the freighter uses 380.15 t of its 385 t and the passenger ship uses 447.17 t of its 453.17 t.</p>\n<p>Propellant mass tells us how much the engine consumes. The fraction deposited at each altitude depends on the trajectory. In the stratosphere, water can linger and affect ozone through hydroxyl chemistry. Higher still, water can contribute to the formation of polar mesospheric clouds.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"27\">[27]</a></sup></p>\n<p>A smaller plume repeated often enough can add up to a larger annual burden. The test is what happens to the atmosphere over a year of flights, including returns. N considers the rest of the cost.</p>"},{"id":"J","title":"Four Cents to Leave the Moon","html":"<p>What does it cost in electricity to launch a kilogram already mined, refined and loaded? Use lunar escape speed, 2.38 km/s, as the reference.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"10\">[10]</a></sup><sup><a href=\"#\" data-ref=\"Refs\" data-num=\"11\">[11]</a></sup></p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>E</mi><mrow><mi>k</mi><mi>i</mi><mi>n</mi></mrow></msub><mo>=</mo><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>1</mn><mn>2</mn></mfrac></mstyle><mo stretchy=\"false\">(</mo><mn>2380</mn><msup><mo stretchy=\"false\">)</mo><mn>2</mn></msup><mo>=</mo><mn>2.83</mn><mtext> MJ/kg</mtext><mo>=</mo><mn>0.787</mn><mtext> kWh/kg</mtext></mrow><annotation encoding=\"application/x-tex\">E_{kin} = \\tfrac{1}{2}(2380)^2 = 2.83 \\text{ MJ/kg} = 0.787 \\text{ kWh/kg}</annotation></semantics></math></span></p>\n<p>At 60–70% efficiency that takes 1.12–1.31 kWh from the power supply. At three cents per kilowatt-hour the range is 3.4–3.9 cents. The table uses 70% efficiency.</p>\n<table>\n<thead>\n<tr>\n<th>Power price</th>\n<th>Energy cost per kg launched</th>\n<th>Cost per tonne</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>$0.05/kWh (grid industrial)</td>\n<td>$0.056/kg</td>\n<td>$56/t</td>\n</tr>\n<tr>\n<td>$0.03/kWh (cheap solar/nuclear)</td>\n<td>$0.034/kg</td>\n<td>$34/t</td>\n</tr>\n<tr>\n<td>$0.01/kWh (future lunar solar)</td>\n<td>$0.011/kg</td>\n<td>$11/t</td>\n</tr>\n</tbody></table>\n<p>The price of lunar electricity is an assumption. These figures leave out extraction, processing, capture at the destination and the cost of the equipment.</p>\n<p><strong>Track length for lunar mass driver.</strong></p>\n<p>Using <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>s</mi><mo>=</mo><msup><mi>v</mi><mn>2</mn></msup><mi mathvariant=\"normal\">/</mi><mo stretchy=\"false\">(</mo><mn>2</mn><mi>a</mi><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">s = v^2/(2a)</annotation></semantics></math></span> for <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>v</mi><mo>=</mo><mn>2.38</mn></mrow><annotation encoding=\"application/x-tex\">v = 2.38</annotation></semantics></math></span> km/s:</p>\n<table>\n<thead>\n<tr>\n<th>Acceleration</th>\n<th>Track length</th>\n<th>Duration</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>10 g</td>\n<td>28.9 km</td>\n<td>24.3 s</td>\n</tr>\n<tr>\n<td>20 g</td>\n<td>14.4 km</td>\n<td>12.1 s</td>\n</tr>\n<tr>\n<td>30 g</td>\n<td>9.6 km</td>\n<td>8.1 s</td>\n</tr>\n<tr>\n<td>50 g (bulk raw ore)</td>\n<td>5.8 km</td>\n<td>4.9 s</td>\n</tr>\n</tbody></table>\n<p>The lunar driver avoids a vacuum tube, terminal pylon, and atmospheric exit. Manufacturing, deployment, alignment, and teleoperated maintenance still have to be established at scale.</p>\n<p><strong>Polar solar power.</strong></p>\n<p>One spot near the lunar south pole received sunlight about 86% of the time in a study using Kaguya topography.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"28\">[28]</a></sup> A solar plant there would still need a plan for the dark hours.</p>\n<p><strong>The two mass drivers compared.</strong></p>\n<table>\n<thead>\n<tr>\n<th>System</th>\n<th>Exit velocity</th>\n<th>Track length</th>\n<th>Atmosphere</th>\n<th>Power source</th>\n<th>Energy cost/kg</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Terrestrial launcher</td>\n<td>3.0 km/s (assist)</td>\n<td>10.2 km powered, then 10 km of coast</td>\n<td>Dense—requires vacuum tube + terminal</td>\n<td>Grid + pulsed storage</td>\n<td>$3.45–7.75/kg to orbit (K, including propellant)</td>\n</tr>\n<tr>\n<td>Lunar mass driver</td>\n<td>2.38 km/s (escape)</td>\n<td>~14 km (20g)</td>\n<td>None</td>\n<td>Polar solar (site-dependent)</td>\n<td>~$0.03–0.07/kg to escape</td>\n</tr>\n</tbody></table>\n<p>At the same electricity price, 115–155 kWh/kg from Earth is about 90–140 times the Moon&#39;s 1.12–1.31 kWh/kg. The Moon&#39;s figure starts with refined cargo and stops at escape. Neither figure prices delivery to the building site.</p>"},{"id":"K","title":"What Would a Customer Pay?","html":"<p><em>With few flights per vehicle, the cost of the ship can dwarf the electricity bill.</em></p>\n<p><strong>How much vehicle travels with a tonne of cargo?</strong> Allow the hydrogen–oxygen engine 7.12 km/s. The mass ratio is <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>m</mi><mn>0</mn></msub><mi mathvariant=\"normal\">/</mi><msub><mi>m</mi><mi>f</mi></msub><mo>=</mo><mn>481.1</mn><mi mathvariant=\"normal\">/</mi><mn>100.95</mn><mo>≈</mo><mn>4.77</mn></mrow><annotation encoding=\"application/x-tex\">m_0/m_f = 481.1/100.95 \\approx 4.77</annotation></semantics></math></span>. Let <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>f</mi><mi>d</mi></msub></mrow><annotation encoding=\"application/x-tex\">f_d</annotation></semantics></math></span> be the dry vehicle mass divided by the total at launch, and <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>f</mi><mi>r</mi></msub><mo>=</mo><mn>4.85</mn><mi mathvariant=\"normal\">/</mi><mn>481.1</mn></mrow><annotation encoding=\"application/x-tex\">f_r = 4.85/481.1</annotation></semantics></math></span> the fraction left as propellant in orbit. As the vehicle gets heavier, the small fraction left for payload shrinks quickly. For a mass ratio <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>R</mi></mrow><annotation encoding=\"application/x-tex\">R</annotation></semantics></math></span>, each tonne of cargo requires <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi mathvariant=\"normal\">/</mi><mo stretchy=\"false\">(</mo><mn>1</mn><mi mathvariant=\"normal\">/</mi><mi>R</mi><mo>−</mo><msub><mi>f</mi><mi>d</mi></msub><mo>−</mo><msub><mi>f</mi><mi>r</mi></msub><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">1/(1/R-f_d-f_r)</annotation></semantics></math></span> tonnes at launch.</p>\n<table>\n<thead>\n<tr>\n<th>Dry fraction</th>\n<th>Mass ratio</th>\n<th>Launched mass per t delivered</th>\n<th>Notes</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>8% (aggressive drone-bus)</td>\n<td>4.77</td>\n<td>8.35 t/t</td>\n<td>Minimal structure, no crew systems</td>\n</tr>\n<tr>\n<td>10% (lean drone-bus)</td>\n<td>4.77</td>\n<td>10.03 t/t</td>\n<td>Lean cargo vehicle</td>\n</tr>\n<tr>\n<td>10.08% (48.5 t dry)</td>\n<td>4.77</td>\n<td>10.11 t/t</td>\n<td>Reference cargo vehicle</td>\n</tr>\n<tr>\n<td>12% (robust drone-bus)</td>\n<td>4.77</td>\n<td>12.54 t/t</td>\n<td>Heavier TPS, wider margins</td>\n</tr>\n<tr>\n<td>15% (shuttle dry fraction)</td>\n<td>4.77</td>\n<td>20.10 t/t</td>\n<td>Life support, redundancy, runway landing gear</td>\n</tr>\n</tbody></table>\n<p>At 15% dry mass, delivering one tonne takes just over 20 tonnes at launch. That is why the proposal separates crew and freight.</p>\n<p><strong>Energy per delivered tonne.</strong> Take the 10.08% row. Each kilogram of cargo needs 8.09 kg of propellant including the reserve. At 5.5 parts oxygen to one of hydrogen, that means 1.244 kg of hydrogen and 6.844 kg of oxygen. Apply M&#39;s launch efficiencies, 55.2–57.5 kWh/kg for electrolysis, 10–13 for liquefying hydrogen and an assumed 0.25 for oxygen.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"32\">[32]</a></sup></p>\n<table>\n<thead>\n<tr>\n<th>Component</th>\n<th>Energy (MWh/t)</th>\n<th>Cost at $0.05/kWh</th>\n<th>Cost at $0.03/kWh</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Launcher electricity</td>\n<td>18.7–21.9</td>\n<td>$0.94–1.09/kg</td>\n<td>$0.56–0.66/kg</td>\n</tr>\n<tr>\n<td>H₂ electrolysis<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"29\">[29]</a></sup></td>\n<td>68.7–71.5</td>\n<td>$3.43–3.58/kg</td>\n<td>$2.06–2.15/kg</td>\n</tr>\n<tr>\n<td>H₂ and O₂ liquefaction<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"30\">[30]</a></sup></td>\n<td>14.2–17.9</td>\n<td>$0.71–0.89/kg</td>\n<td>$0.42–0.54/kg</td>\n</tr>\n<tr>\n<td><strong>Calculated total</strong></td>\n<td><strong>101.6–111.3</strong></td>\n<td><strong>$5.08–5.57/kg</strong></td>\n<td><strong>$3.05–3.34/kg</strong></td>\n</tr>\n<tr>\n<td>Planning range for G and L</td>\n<td>115–155</td>\n<td>$5.75–7.75/kg</td>\n<td>$3.45–4.65/kg</td>\n</tr>\n</tbody></table>\n<p><strong>Infrastructure amortisation.</strong> Start with two assumed prices for a freight facility and spread each over thirty years, before interest. Neither price comes from costing the 11.84 million tonnes of structure in <a href=\"#\" data-ref=\"F\">F</a>, its foundations or its assembly on a mountain. StarTram is an earlier proposal with a different design.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"22\">[22]</a></sup></p>\n<table>\n<thead>\n<tr>\n<th>Annual throughput</th>\n<th>$20B facility (30-yr)</th>\n<th>$50B facility (30-yr)</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>100,000 t/yr</td>\n<td>$6.7/kg</td>\n<td>$16.7/kg</td>\n</tr>\n<tr>\n<td>300,000 t/yr</td>\n<td>$2.2/kg</td>\n<td>$5.6/kg</td>\n</tr>\n</tbody></table>\n<p><strong>How many times can we use a vehicle?</strong> Consider the freight vehicle delivering 47.6 t of cargo on every flight. Divide its purchase price by all the kilograms it delivers over its life, before financing or maintenance.</p>\n<table>\n<thead>\n<tr>\n<th>Vehicle build cost</th>\n<th>50 flights</th>\n<th>100 flights</th>\n<th>500 flights</th>\n<th>2,000 flights</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>$200M</td>\n<td>$84/kg</td>\n<td>$42/kg</td>\n<td>$8.40/kg</td>\n<td>$2.10/kg</td>\n</tr>\n<tr>\n<td>$500M</td>\n<td>$210/kg</td>\n<td>$105/kg</td>\n<td>$21/kg</td>\n<td>$5.25/kg</td>\n</tr>\n<tr>\n<td>$1B</td>\n<td>$420/kg</td>\n<td>$210/kg</td>\n<td>$42/kg</td>\n<td>$10.50/kg</td>\n</tr>\n</tbody></table>\n<p>A real fare must also cover inspection of the heat shield, engine overhaul, handling, loading and labour. I allow $50–250/kg for the vehicle and operations in the early years.</p>\n<p><strong>A fare to orbit.</strong> Adding the first three rows independently gives $60–295/kg. I would budget roughly $100–300/kg for the first generation. The later figures are targets for other fleets and reuse rates.</p>\n<table>\n<thead>\n<tr>\n<th>Component</th>\n<th>Estimated range ($/kg)</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Energy (electricity + propellant)</td>\n<td>$5–15</td>\n</tr>\n<tr>\n<td>Launcher amortisation</td>\n<td>$5–30</td>\n</tr>\n<tr>\n<td>Bridge vehicle + operations</td>\n<td>$50–250</td>\n</tr>\n<tr>\n<td><strong>Total to LEO (first generation)</strong></td>\n<td><strong>$100–300</strong></td>\n</tr>\n<tr>\n<td><strong>Mature operations (500+ reuses)</strong></td>\n<td><strong>$20–80</strong></td>\n</tr>\n<tr>\n<td><strong>Long-run asymptote (2,000+ reuses)</strong></td>\n<td><strong>$20–50</strong></td>\n</tr>\n</tbody></table>\n<p>The $100–300/kg estimate assumes small fleets and few reuses. The $20–50/kg target needs thousands of flights per vehicle, days between flights, vehicle capital costs around $2–10/kg and launcher costs below a dollar per kilogram. Those last figures depend on the volume of paying freight. Even at one flight an hour, 47.6 t per flight leaves $1.60/kg of launcher cost on the $20B assumption. Our weakest evidence is what it will cost to get a vehicle ready to fly again.</p>"},{"id":"L","title":"How Fast Could a City Fill?","html":"<p>There are three separate journeys here. Lunar material becomes housing. Earth supplies the things the new workshops cannot yet make. People need passage. A room can be ready years before anyone can afford to live in it.</p>\n<p>The UN&#39;s 2022 medium projection, with world population near 10.4 billion in the 2080s, provides a sense of scale.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"31\">[31]</a></sup> The following settlement scenario is mine.</p>\n<p><strong>Inputs.</strong></p>\n<ul>\n<li>Lunar escape velocity: 2,376 m/s; specific launch energy <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mfrac><mn>1</mn><mn>2</mn></mfrac><msubsup><mi>v</mi><mrow><mi>e</mi><mi>s</mi><mi>c</mi></mrow><mn>2</mn></msubsup><mo>=</mo><mn>2.82</mn></mrow><annotation encoding=\"application/x-tex\">\\tfrac{1}{2}v_{esc}^2 = 2.82</annotation></semantics></math></span> MJ/kg = 0.784 kWh/kg.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"9\">[9]</a></sup></li>\n<li>Earth solar intercept: ~173,000 TW continuously.</li>\n<li>Hydrolox freight model using a 465 s vacuum specific impulse<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"6\">[6]</a></sup> and an assumed 5.5 parts oxygen per part hydrogen by mass. See also the RL10.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"19\">[19]</a></sup></li>\n<li>DOE electrolysis: 55.2–57.5 kWh/kg H₂; liquefaction: 10–13 kWh/kg H₂.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"29\">[29]</a></sup><sup><a href=\"#\" data-ref=\"Refs\" data-num=\"30\">[30]</a></sup><sup><a href=\"#\" data-ref=\"Refs\" data-num=\"32\">[32]</a></sup></li>\n<li>Bridge planning range: ~115–155 kWh/kg delivered to LEO (launcher electricity + electrolysis + liquefaction + port allowance).</li>\n<li>NREL 2024 utility PV capacity factor: 21.4–34.0%.</li>\n</ul>\n<p><strong>Housing.</strong> A building in the essay uses 135,000 t of lunar material for ten thousand people. Here I allow 225,000 t for the same number, or 22.5 t per place. That heavier assumption gives the construction rates below. Start by holding imports from Earth at 1.5 t per person.</p>\n<table>\n<thead>\n<tr>\n<th>Year</th>\n<th>Lunar exports</th>\n<th>Habitats/yr</th>\n<th>New places/yr</th>\n<th>Cargo from Earth at 1.5 t per place</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>2070</td>\n<td>0.5 Mt/yr</td>\n<td>2.2</td>\n<td>22,000</td>\n<td>33,000 t/yr</td>\n</tr>\n<tr>\n<td>2090</td>\n<td>10 Mt/yr</td>\n<td>44</td>\n<td>444,000</td>\n<td>667,000 t/yr</td>\n</tr>\n<tr>\n<td>2100</td>\n<td>50 Mt/yr</td>\n<td>222</td>\n<td>2.22 M</td>\n<td>3.33 Mt/yr</td>\n</tr>\n<tr>\n<td>2120</td>\n<td>200 Mt/yr</td>\n<td>889</td>\n<td>8.89 M</td>\n<td>13.3 Mt/yr</td>\n</tr>\n<tr>\n<td>2150</td>\n<td>500 Mt/yr</td>\n<td>2,222</td>\n<td>22.2 M</td>\n<td>33.3 Mt/yr</td>\n</tr>\n</tbody></table>\n<p>At that rate the spacecraft leaving Earth would have to carry 33.3 million tonnes in 2150. The assumed service can carry ten million.</p>\n<p><strong>What can the city make for itself?</strong> Suppose the amount imported per new resident, <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>c</mi><mi>E</mi></msub></mrow><annotation encoding=\"application/x-tex\">c_E</annotation></semantics></math></span>, falls as annual lunar exports <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>L</mi></mrow><annotation encoding=\"application/x-tex\">L</annotation></semantics></math></span> rise. I use <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>c</mi><mn>0</mn></msub></mrow><annotation encoding=\"application/x-tex\">c_0</annotation></semantics></math></span> for the starting cargo per person, <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>c</mi><mi>min</mi><mo>⁡</mo></msub></mrow><annotation encoding=\"application/x-tex\">c_{\\min}</annotation></semantics></math></span> for the floor, <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>L</mi><mo>∗</mo></msup></mrow><annotation encoding=\"application/x-tex\">L^*</annotation></semantics></math></span> for the halfway point and <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>α</mi></mrow><annotation encoding=\"application/x-tex\">\\alpha</annotation></semantics></math></span> for the steepness of the decline.</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>c</mi><mi>E</mi></msub><mo stretchy=\"false\">(</mo><mi>L</mi><mo stretchy=\"false\">)</mo><mo>=</mo><msub><mi>c</mi><mi>min</mi><mo>⁡</mo></msub><mo>+</mo><mfrac><mrow><msub><mi>c</mi><mn>0</mn></msub><mo>−</mo><msub><mi>c</mi><mi>min</mi><mo>⁡</mo></msub></mrow><mrow><mn>1</mn><mo>+</mo><mo stretchy=\"false\">(</mo><mi>L</mi><mi mathvariant=\"normal\">/</mi><msup><mi>L</mi><mo>∗</mo></msup><msup><mo stretchy=\"false\">)</mo><mi>α</mi></msup></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">c_E(L) = c_{\\min} + \\frac{c_0 - c_{\\min}}{1 + (L/L^*)^\\alpha}</annotation></semantics></math></span></p>\n<p>with <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>c</mi><mn>0</mn></msub><mo>=</mo><mn>1.5</mn></mrow><annotation encoding=\"application/x-tex\">c_0 = 1.5</annotation></semantics></math></span> t/person, <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>c</mi><mi>min</mi><mo>⁡</mo></msub><mo>=</mo><mn>0.25</mn></mrow><annotation encoding=\"application/x-tex\">c_{\\min} = 0.25</annotation></semantics></math></span> t/person, <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>L</mi><mo>∗</mo></msup><mo>=</mo><mn>100</mn></mrow><annotation encoding=\"application/x-tex\">L^* = 100</annotation></semantics></math></span> Mt/yr, <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>α</mi><mo>=</mo><mn>1.5</mn></mrow><annotation encoding=\"application/x-tex\">\\alpha = 1.5</annotation></semantics></math></span>:</p>\n<table>\n<thead>\n<tr>\n<th>Lunar exports</th>\n<th>Cargo from Earth per new resident</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>10 Mt/yr</td>\n<td>1.46 t</td>\n</tr>\n<tr>\n<td>50 Mt/yr</td>\n<td>1.17 t</td>\n</tr>\n<tr>\n<td>200 Mt/yr</td>\n<td>0.58 t</td>\n</tr>\n<tr>\n<td>500 Mt/yr</td>\n<td>0.35 t</td>\n</tr>\n</tbody></table>\n<p><strong>Can the ships keep up?</strong> Multiply that cargo by the number of new places. A ratio of one means the service can just meet demand.</p>\n<table>\n<thead>\n<tr>\n<th>Year</th>\n<th>Cargo needed from Earth</th>\n<th>Assumed carrying capacity</th>\n<th>Capacity / demand</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>2090</td>\n<td>0.65 Mt/yr</td>\n<td>0.75 Mt/yr</td>\n<td>1.15× (over)</td>\n</tr>\n<tr>\n<td>2100</td>\n<td>2.61 Mt/yr</td>\n<td>2.0 Mt/yr</td>\n<td>0.77×</td>\n</tr>\n<tr>\n<td>2120</td>\n<td>5.12 Mt/yr</td>\n<td>5.0 Mt/yr</td>\n<td><strong>0.98×</strong> (near match)</td>\n</tr>\n<tr>\n<td>2150</td>\n<td>7.84 Mt/yr</td>\n<td>10.0 Mt/yr</td>\n<td>1.28× (over)</td>\n</tr>\n</tbody></table>\n<p>By 2120 the two flows nearly balance. In 2150 there is room to spare for goods, provided the workshops have learned to make as much as assumed.</p>\n<p><strong>How many launchers?</strong> Here a flight carries 47.6 t of <em>net cargo</em>, as in G. A departure every hour for a year means 416,976 t delivered at full availability.</p>\n<table>\n<thead>\n<tr>\n<th>Year</th>\n<th>Cargo from Earth</th>\n<th>Launchers at one flight per hour and 90% availability</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>2100</td>\n<td>2.61 Mt/yr</td>\n<td>7</td>\n</tr>\n<tr>\n<td>2120</td>\n<td>5.12 Mt/yr</td>\n<td>14</td>\n</tr>\n<tr>\n<td>2150</td>\n<td>7.84 Mt/yr</td>\n<td>21</td>\n</tr>\n</tbody></table>\n<p>These flights carry goods. Passenger flights come later in the calculation.</p>\n<p><strong>Power on Earth.</strong> Use K&#39;s 115–155 kWh/kg delivered. The last column compares that electricity with the sunlight reaching the whole planet.</p>\n<table>\n<thead>\n<tr>\n<th>Year</th>\n<th>Earth export</th>\n<th>Average power</th>\n<th>Share of Earth&#39;s intercepted solar</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>2100</td>\n<td>2.61 Mt/yr</td>\n<td>34–46 GW</td>\n<td>0.000020–0.000027%</td>\n</tr>\n<tr>\n<td>2120</td>\n<td>5.12 Mt/yr</td>\n<td>67–91 GW</td>\n<td>0.000039–0.000052%</td>\n</tr>\n<tr>\n<td>2150</td>\n<td>7.84 Mt/yr</td>\n<td>103–139 GW</td>\n<td>0.000059–0.000080%</td>\n</tr>\n</tbody></table>\n<p>O translates average power into installed PV capacity using site capacity factors. Conversion efficiency instead determines the collector area; the two quantities should remain separate.</p>\n<p><strong>Moon-side energy budget (launch only).</strong></p>\n<p>Using <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>E</mi><mrow><mi>l</mi><mi>a</mi><mi>u</mi><mi>n</mi><mi>c</mi><mi>h</mi></mrow></msub><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><msubsup><mi>v</mi><mrow><mi>e</mi><mi>s</mi><mi>c</mi></mrow><mn>2</mn></msubsup><mi mathvariant=\"normal\">/</mi><msub><mi>η</mi><mrow><mi>l</mi><mi>a</mi><mi>u</mi><mi>n</mi><mi>c</mi><mi>h</mi><mi>e</mi><mi>r</mi></mrow></msub></mrow><annotation encoding=\"application/x-tex\">E_{launch} = \\tfrac{1}{2}v_{esc}^2 / \\eta_{launcher}</annotation></semantics></math></span> at <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>η</mi><mo>=</mo><mn>70</mn><mi mathvariant=\"normal\">%</mi></mrow><annotation encoding=\"application/x-tex\">\\eta = 70\\%</annotation></semantics></math></span>:</p>\n<table>\n<thead>\n<tr>\n<th>Lunar export</th>\n<th>Launch power only</th>\n<th>Share of Moon&#39;s intercepted solar (~12.9 PW)</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>50 Mt/yr</td>\n<td>6.4 GW</td>\n<td>0.000050%</td>\n</tr>\n<tr>\n<td>200 Mt/yr</td>\n<td>25.6 GW</td>\n<td>0.000198%</td>\n</tr>\n<tr>\n<td>500 Mt/yr</td>\n<td>63.9 GW</td>\n<td>0.000496%</td>\n</tr>\n</tbody></table>\n<p>The launch costs less energy than making the material. <a href=\"#\" data-ref=\"P\">P</a> gives the processing estimates.</p>\n<p><strong>How many people might want a home?</strong> Take the following population targets as a test of the building programme. Natural growth of 1.5% a year alone would turn 16 million people in 2100 into about 71 million by 2200. The larger numbers require migration as well.</p>\n<table>\n<thead>\n<tr>\n<th>Year</th>\n<th>Illustrative population off Earth</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>2100</td>\n<td>~16 million</td>\n</tr>\n<tr>\n<td>2120</td>\n<td>~132 million</td>\n</tr>\n<tr>\n<td>2150</td>\n<td>~780 million</td>\n</tr>\n<tr>\n<td>~2157</td>\n<td>~1 billion</td>\n</tr>\n<tr>\n<td>2200</td>\n<td>~3.3 billion</td>\n</tr>\n</tbody></table>\n<p>Start with no homes in 2070 and let annual exports rise in straight lines between the dates above. Even with enough parts from Earth, that gives room for 18 million people by 2100, 129 million by 2120 and 596 million by 2150. Already we are short.</p>\n<p>Hold exports at 500 Mt/yr for the next fifty years and we can house another 1.11 billion. That brings us to 1.71 billion by 2200. The larger population needs more exports, lighter homes or other sources of material. Births save a fare. They still require a room.</p>\n<p><strong>What if every new resident had to travel?</strong> Take the 22.2 million places added in 2150. At twelve people per flight that takes 1.85 million flights a year, or 235 launchers at one flight per hour and 90% availability, in addition to the 21 for goods.</p>\n<p>For a larger vehicle, let <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>m</mi><mrow><mi>p</mi><mi>a</mi><mi>x</mi></mrow></msub></mrow><annotation encoding=\"application/x-tex\">m_{pax}</annotation></semantics></math></span> be the mass needed for each passenger, including a share of the vehicle, life support, supplies and luggage. Add the industrial cargo <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>c</mi><mi>E</mi></msub></mrow><annotation encoding=\"application/x-tex\">c_E</annotation></semantics></math></span> separately. The last column assumes 100 t per flight and 90% availability. I use unrounded masses and round the number of launchers up. Each can carry 0.7884 Mt/yr.</p>\n<table>\n<thead>\n<tr>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>m</mi><mrow><mi>p</mi><mi>a</mi><mi>x</mi></mrow></msub></mrow><annotation encoding=\"application/x-tex\">m_{pax}</annotation></semantics></math></span> (t/person)</th>\n<th>Passenger mass (Mt/yr)</th>\n<th>Goods (Mt/yr)</th>\n<th>Total from Earth (Mt/yr)</th>\n<th>Launchers required</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>0.2 (minimal ferry)</td>\n<td>4.44</td>\n<td>7.84</td>\n<td>12.28</td>\n<td>16</td>\n</tr>\n<tr>\n<td>0.5</td>\n<td>11.11</td>\n<td>7.84</td>\n<td>18.95</td>\n<td>25</td>\n</tr>\n<tr>\n<td>1.0</td>\n<td>22.22</td>\n<td>7.84</td>\n<td>30.06</td>\n<td>39</td>\n</tr>\n<tr>\n<td>2.0 (full shuttle overhead)</td>\n<td>44.44</td>\n<td>7.84</td>\n<td>52.28</td>\n<td>67</td>\n</tr>\n</tbody></table>\n<p>At the high end, passenger transport alone needs nearly six times as much lift as the workshops. Spread the total over twenty sites and each needs three to four launchers flying hourly. Even the lightest case exceeds the assumed capacity of ten million tonnes a year. Filling every new home immediately would take more flights or more residents born there.</p>"},{"id":"M","title":"The Weight of an Empty Ship","html":"<p><em>A heavier reusable vehicle needs more propellant, which adds weight of its own. This appendix follows that compounding cost through the energy budget.</em></p>\n<p><strong>Where does the electricity go?</strong> Work per kilogram launched and work per kilogram of cargo are different. The figures in the table below are per kilogram of cargo.</p>\n<ol>\n<li><strong>Launch.</strong> Kinetic energy plus the energy of the climb give <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>E</mi><mrow><mi>t</mi><mi>h</mi><mi>r</mi><mi>o</mi><mi>w</mi></mrow></msub><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><msup><mi>v</mi><mn>2</mn></msup><mo>+</mo><mi>g</mi><mi>h</mi></mrow><annotation encoding=\"application/x-tex\">E_{throw} = \\tfrac{1}{2}v^2 + gh</annotation></semantics></math></span>. At 3 km/s and a climb of 17.805 km to the 18 km exit, with 60–70% efficiency, the launcher draws 1.86–2.16 kWh for every kilogram it accelerates.</li>\n<li><strong>Making hydrogen.</strong> Electrolysis takes about 57.5 kWh per kilogram of hydrogen.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"29\">[29]</a></sup><sup><a href=\"#\" data-ref=\"Refs\" data-num=\"32\">[32]</a></sup></li>\n<li><strong>Liquefying the propellants.</strong> Allow 13 kWh per kilogram of hydrogen<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"30\">[30]</a></sup> and 0.25 kWh per kilogram of oxygen.</li>\n</ol>\n<p><strong>Sensitivity to dry mass.</strong> Here the engine supplies 7.12 km/s. Keep departure mass at 481.1 t and propellant at 385 t, including 4.85 t left in orbit. Assume a specific impulse of 465 s and 5.5 kg of oxygen per kilogram of hydrogen. The launcher runs at 70% efficiency. At 60% its column rises by a sixth and the totals by about 3%.</p>\n<table>\n<thead>\n<tr>\n<th>Reusable stage dry fraction</th>\n<th>Launched mass per kg payload</th>\n<th>Propellant per kg payload</th>\n<th>Launcher energy (kWh/kg)</th>\n<th>Propellant energy (kWh/kg)</th>\n<th><strong>Total (kWh/kg)</strong></th>\n</tr>\n</thead>\n<tbody><tr>\n<td>0.08 (aggressive drone-bus)</td>\n<td>8.35</td>\n<td>6.68</td>\n<td>15.5</td>\n<td>73.9</td>\n<td><strong>89.4</strong></td>\n</tr>\n<tr>\n<td>0.10 (lean drone-bus)</td>\n<td>10.03</td>\n<td>8.02</td>\n<td>18.6</td>\n<td>88.7</td>\n<td><strong>107.3</strong></td>\n</tr>\n<tr>\n<td>0.1008 (reference cargo vehicle)</td>\n<td>10.11</td>\n<td>8.09</td>\n<td>18.7</td>\n<td>89.4</td>\n<td><strong>108.2</strong></td>\n</tr>\n<tr>\n<td>0.12 (robust drone-bus)</td>\n<td>12.54</td>\n<td>10.03</td>\n<td>23.3</td>\n<td>111.0</td>\n<td><strong>134.2</strong></td>\n</tr>\n<tr>\n<td>0.15 (shuttle dry fraction)</td>\n<td>20.10</td>\n<td>16.09</td>\n<td>37.3</td>\n<td>177.9</td>\n<td><strong>215.2</strong></td>\n</tr>\n</tbody></table>\n<p>Near 20% dry mass the vehicle runs out of payload. Even the move from 10% to 15% roughly doubles the electricity per kilogram delivered. Most of it goes into propellant.</p>\n<p><strong>NTP comparison.</strong> For NTP (<span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>I</mi><mrow><mi>s</mi><mi>p</mi></mrow></msub></mrow><annotation encoding=\"application/x-tex\">I_{sp}</annotation></semantics></math></span> = 900 s, hydrogen monopropellant) at 7.12 km/s insertion, mass ratios fall sharply but hydrogen production remains large. Keep the same reserve fraction <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>4.85</mn><mi mathvariant=\"normal\">/</mi><mn>481.1</mn></mrow><annotation encoding=\"application/x-tex\">4.85/481.1</annotation></semantics></math></span>.</p>\n<table>\n<thead>\n<tr>\n<th>NTP dry fraction</th>\n<th>Launched mass per kg payload</th>\n<th>H₂ propellant per kg payload</th>\n<th>Total energy (kWh/kg)</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>0.10</td>\n<td>2.97</td>\n<td>1.68</td>\n<td>123.7</td>\n</tr>\n<tr>\n<td>0.15</td>\n<td>3.49</td>\n<td>1.97</td>\n<td>145.3</td>\n</tr>\n<tr>\n<td>0.20</td>\n<td>4.23</td>\n<td>2.39</td>\n<td>176.1</td>\n</tr>\n</tbody></table>\n<p>Both tables use gross-based dry fraction (structure divided by total launched mass). NTP reduces propellant mass, but producing hydrogen still costs energy. Its stated benefits concern mass and trip time.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"7\">[7]</a></sup></p>"},{"id":"N","title":"What Would Earth Still Carry?","html":"<p><strong>The sky.</strong> <a href=\"#\" data-ref=\"I\">Appendix I</a> compares the exhaust. The test is whether launches delay ozone recovery. The 2022 assessment projects a return to 1980 levels around 2040 for the near-global average, 2045 in the Arctic and 2066 in the Antarctic.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"3\">[3]</a></sup><sup><a href=\"#\" data-ref=\"Refs\" data-num=\"33\">[33]</a></sup></p>\n<p><em>Re-entry metals.</em> Measurements find spacecraft metals in stratospheric aerosols. Thousands of annual returns require atmospheric monitoring, materials selection, ablation management, and planned re-entry corridors.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"4\">[4]</a></sup></p>\n<p><em>Orbital traffic.</em> NASA and U.S. Government standards set disposal and debris-mitigation requirements. Hourly operations need traffic management and reliable disposal within the limited useful corridors.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"16\">[16]</a></sup></p>\n<p><em>Land and water.</em> At roughly 8 Mt/yr of complexity exports, O implies hundreds of gigawatts of installed PV. Solar land, electrolysis water, and cryogenic plants all require siting, investment, and permits. <a href=\"#\" data-ref=\"O\">Appendix O</a> <sup><a href=\"#\" data-ref=\"Refs\" data-num=\"17\">[17]</a></sup></p>\n<p><em>Nuclear propulsion.</em> Earth-adjacent fission operations require launch approval, operational safeguards, and an end-state disposal plan. The IAEA/UNCOPUOS framework provides the international baseline.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"7\">[7]</a></sup> <sup><a href=\"#\" data-ref=\"Refs\" data-num=\"34\">[34]</a></sup></p>\n<p>The comparison has to include the industry that would otherwise have been built here. Cleaner launches alone cannot establish the case for conservation.</p>"},{"id":"O","title":"Earth-Side PV Sizing at Industrial Peak","html":"<p><em>How much solar generation does Earth actually need to power the bridge at full scale?</em></p>\n<p>For the solar illustration, choose 116 kWh per kilogram delivered to low Earth orbit, near the low end of K&#39;s planning range. Use L&#39;s unrounded goods flows. Passenger flights and storage losses would add to this bill.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"32\">[32]</a></sup></p>\n<table>\n<thead>\n<tr>\n<th>Year</th>\n<th>Earth export (Mt/yr)</th>\n<th>Energy (TWh/yr)</th>\n<th>Avg power (GW)</th>\n<th>PV nameplate at CF=21.4% (GW)</th>\n<th>PV nameplate at CF=34.0% (GW)</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>2100</td>\n<td>2.61</td>\n<td>~303</td>\n<td>~35</td>\n<td>~161</td>\n<td>~102</td>\n</tr>\n<tr>\n<td>2120</td>\n<td>5.12</td>\n<td>~594</td>\n<td>~68</td>\n<td>~317</td>\n<td>~200</td>\n</tr>\n<tr>\n<td>2150</td>\n<td>7.84</td>\n<td>~909</td>\n<td>~104</td>\n<td>~485</td>\n<td>~305</td>\n</tr>\n</tbody></table>\n<p><strong>Scale.</strong> Earth intercepts about <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1.74</mn><mo>×</mo><msup><mn>10</mn><mn>17</mn></msup></mrow><annotation encoding=\"application/x-tex\">1.74\\times10^{17}</annotation></semantics></math></span> W of sunlight. The 2150 case uses 104 GW on average, roughly <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>6</mn><mo>×</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>5</mn></mrow></msup></mrow><annotation encoding=\"application/x-tex\">6\\times10^{-5}</annotation></semantics></math></span> per cent of that input. At the table&#39;s capacity factors it requires 305–485 GW of installed PV. For scale, global installed PV reached about 1.6 TW by the end of 2023<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"37\">[37]</a></sup>.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"35\">[35]</a></sup> <sup><a href=\"#\" data-ref=\"Refs\" data-num=\"36\">[36]</a></sup></p>\n<p>NREL ATB 2024 utility-scale PV capacity factors range from 21.4% (resource class 10) to 34.0% (resource class 1), used as bounding cases above.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"37\">[37]</a></sup></p>"},{"id":"P","title":"Lunar ISRU Energy Intensity","html":"<p><em>How much electricity does it take to get oxygen out of a rock?</em></p>\n<p>Lunar launch uses about 0.78 kWh/kg kinetically, or 1.12–1.31 kWh/kg at 60–70% efficiency. The more demanding task is producing metals, glass, and oxygen from regolith. See <a href=\"#\" data-ref=\"H\">Appendix H</a>.</p>\n<p>W. E. Larson reports a figure of about 400 kWh per kilogram of oxygen for early NASA prototypes.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"38\">[38]</a></sup> If 100 million tonnes of oxygen a year were produced at that intensity, the average power would be about 4.6 TW. That one process would use more than seventy times the power needed to launch the full 500 million tonnes in L.</p>\n<p>The outcome turns on the chemistry, how well the minerals can be separated and how much heat can be recovered. NASA&#39;s GaLORE work explores one route.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"39\">[39]</a></sup></p>\n<table>\n<thead>\n<tr>\n<th>Lunar process</th>\n<th>Energy intensity</th>\n<th>Notes</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Mass driver launch</td>\n<td>~1.1 kWh/kg</td>\n<td>Kinetic + efficiency losses; the easy part</td>\n</tr>\n<tr>\n<td>Oxygen extraction (early prototypes)</td>\n<td>~400 kWh/kg O₂</td>\n<td>Larson&#39;s annualised estimate</td>\n</tr>\n<tr>\n<td>Metal smelting (analogous)</td>\n<td>~15–25 kWh/kg</td>\n<td>Terrestrial aluminium smelting analogue</td>\n</tr>\n<tr>\n<td>Total processing (speculative mature)</td>\n<td>~30–100 kWh/kg</td>\n<td>High uncertainty; depends on beneficiation breakthroughs</td>\n</tr>\n</tbody></table>\n<p>At the speculative 30–100 kWh/kg for a mature mix of products, processing 500 million tonnes a year would still take about 1.7–5.7 TW on average.</p>"},{"id":"Q","title":"How the Bridge Changes the SSTO Mass Budget","html":"<p><em>The launcher is the first stage—made of bedrock and electricity instead of aluminium and kerosene, used thousands of times, never discarded.</em></p>\n<p>What remains for cargo after we have paid for the structure? This is the single-stage-to-orbit (SSTO) question.</p>\n<p><strong>The SSTO mass budget.</strong> For a reusable vehicle with dry fraction <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>f</mi><mi>d</mi></msub></mrow><annotation encoding=\"application/x-tex\">f_d</annotation></semantics></math></span> (structure as a fraction of gross liftoff mass), the payload fraction before reserves is</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>f</mi><mrow><mi>p</mi><mi>a</mi><mi>y</mi><mi>l</mi><mi>o</mi><mi>a</mi><mi>d</mi></mrow></msub><mo>=</mo><mfrac><mn>1</mn><mi>R</mi></mfrac><mo>−</mo><msub><mi>f</mi><mi>d</mi></msub></mrow><annotation encoding=\"application/x-tex\">f_{payload} = \\frac{1}{R} - f_d</annotation></semantics></math></span></p>\n<p>where <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>R</mi><mo>=</mo><msup><mi>e</mi><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi><mi mathvariant=\"normal\">/</mi><msub><mi>v</mi><mi>e</mi></msub></mrow></msup></mrow><annotation encoding=\"application/x-tex\">R = e^{\\Delta v / v_e}</annotation></semantics></math></span> is the mass ratio. If <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>f</mi><mrow><mi>p</mi><mi>a</mi><mi>y</mi><mi>l</mi><mi>o</mi><mi>a</mi><mi>d</mi></mrow></msub><mo>≤</mo><mn>0</mn></mrow><annotation encoding=\"application/x-tex\">f_{payload} \\leq 0</annotation></semantics></math></span>, the vehicle cannot reach orbit with any useful cargo.</p>\n<table>\n<thead>\n<tr>\n<th>Scenario</th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">\\Delta v</annotation></semantics></math></span></th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>I</mi><mrow><mi>s</mi><mi>p</mi></mrow></msub></mrow><annotation encoding=\"application/x-tex\">I_{sp}</annotation></semantics></math></span></th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>v</mi><mi>e</mi></msub></mrow><annotation encoding=\"application/x-tex\">v_e</annotation></semantics></math></span></th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>R</mi></mrow><annotation encoding=\"application/x-tex\">R</annotation></semantics></math></span></th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi mathvariant=\"normal\">/</mi><mi>R</mi></mrow><annotation encoding=\"application/x-tex\">1/R</annotation></semantics></math></span></th>\n<th>Payload at 8% dry</th>\n<th>Payload at 10% dry</th>\n<th>Payload at 12% dry</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Ground SSTO, kerolox avg</td>\n<td>9.2 km/s</td>\n<td>330 s</td>\n<td>3.24 km/s</td>\n<td>17.2</td>\n<td>5.8%</td>\n<td><strong>−2.2%</strong></td>\n<td><strong>−4.2%</strong></td>\n<td><strong>−6.2%</strong></td>\n</tr>\n<tr>\n<td>Ground SSTO, hydrolox avg</td>\n<td>9.2 km/s</td>\n<td>420 s</td>\n<td>4.12 km/s</td>\n<td>9.3</td>\n<td>10.7%</td>\n<td>2.7%</td>\n<td>0.7%</td>\n<td><strong>−1.3%</strong></td>\n</tr>\n<tr>\n<td><strong>Bridge cargo, vacuum hydrolox</strong></td>\n<td><strong>7.12 km/s</strong></td>\n<td><strong>465 s</strong></td>\n<td><strong>4.56 km/s</strong></td>\n<td><strong>4.77</strong></td>\n<td><strong>21.0%</strong></td>\n<td><strong>13.0%</strong></td>\n<td><strong>11.0%</strong></td>\n<td><strong>9.0%</strong></td>\n</tr>\n<tr>\n<td>Bridge human, vacuum hydrolox</td>\n<td>7.744 km/s</td>\n<td>452.3 s</td>\n<td>4.44 km/s</td>\n<td>5.73</td>\n<td>17.4%</td>\n<td>9.4%</td>\n<td>7.4%</td>\n<td>5.4%</td>\n</tr>\n</tbody></table>\n<p>With a 10% dry vehicle, the ground hydrogen case leaves seven kilograms of cargo per tonne at launch. The assisted cargo case leaves 110 before reserves. Some of that gain comes from the lower engine duty and some from assuming a more efficient engine (D2). The ground cases here use performance averaged over the climb.</p>\n<p>The challenge is fitting a reusable vehicle into the remaining 10%. The X-33 programme&#39;s composite hydrogen tank shows how unforgiving that allowance can be.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"5\">[5]</a></sup> Halcyon also has to survive the cargo exit in C3.</p>\n<p><strong>The two ships in the essay.</strong> Now fix the tank contents and the mass of the hardware in tonnes. The passenger manifest includes twelve people and their provisions. The freight calculation varies the load until the ship reaches a 200 km circular orbit with 4.85 t of propellant left.</p>\n<table>\n<thead>\n<tr>\n<th>Mass in tonnes</th>\n<th>Passenger</th>\n<th>Hardened freight</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Empty ship</td>\n<td>82.975</td>\n<td>48.50</td>\n</tr>\n<tr>\n<td>People and provisions or freight</td>\n<td>5.532</td>\n<td>47.60</td>\n</tr>\n<tr>\n<td>Propellant loaded</td>\n<td>453.168</td>\n<td>385.00</td>\n</tr>\n<tr>\n<td><strong>Departure</strong></td>\n<td><strong>541.675</strong></td>\n<td><strong>481.10</strong></td>\n</tr>\n<tr>\n<td>Propellant spent</td>\n<td>447.17</td>\n<td>380.15</td>\n</tr>\n<tr>\n<td>Propellant left</td>\n<td>6.00</td>\n<td>4.85</td>\n</tr>\n<tr>\n<td><strong>In orbit</strong></td>\n<td><strong>94.51</strong></td>\n<td><strong>100.95</strong></td>\n</tr>\n<tr>\n<td>Reserve required in the model</td>\n<td>5.53</td>\n<td>4.85</td>\n</tr>\n<tr>\n<td>Margin above reserve</td>\n<td>0.47</td>\n<td>0.00</td>\n</tr>\n</tbody></table>\n<p>The reserves are allowances. They have to cover manoeuvres, the burn to come home, unusable propellant and contingencies. The passenger flight also depends on a restart after sixteen minutes in free fall.</p>\n<p>I had originally allowed 51.5 tonnes of freight. That ship reaches orbit from 18 km with only 1.67 t left in the tanks. Reducing the cargo changes the way the ship climbs, so I flew the lighter loads through the model again.</p>\n<p><strong>Other starting points.</strong> A release from an aircraft at 250 m/s and 10 km already buys about 3% of orbital speed. A much faster release into dense air raises the pressure on the vehicle. Meridian&#39;s wager is that we can move both the starting height and the speed.</p>"},{"id":"R","title":"What Would Change My Mind?","html":"<p>Recorded July 2026. Some of these questions have dates. Others can be checked today.</p>\n<p><strong>R.1. Is the sky a limit? By 2035.</strong> If hydrocarbon launch activity grows tenfold from the study baseline and measurements show no detectable setback to ozone recovery attributable to launches, the environmental case weakens. Track the fuel mix and soot as well as the flight count (I, N). The bridge would still be the railroad. The horse would be healthier than claimed.</p>\n<p><strong>R.2. The fare, by 2040.</strong> If sustained commercial prices have yet to reach roughly $200/kg, the first lunar works fall behind schedule. If they fall well below $50/kg and the sky can bear the traffic, Meridian may have to wait until the world wants 400–1,000 times the spacecraft mass it launched in 2024. The case then rests on the volume of freight.</p>\n<p><strong>R.3. The pylon, by 2045.</strong> If commercial volumes of carbon nanotube fibre have yet to pass about 10 GPa in sustained tension, I would put the original twenty-kilometre exit back a generation and look to the original angled freight proposal. A dynamic laboratory result at 14 GPa answers a different question (<a href=\"#\" data-ref=\"F\">F</a>).<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"21\">[21]</a></sup></p>\n<p><em>December 2026 update.</em> I was using the strength of a cable to decide the fate of the whole pylon. The freestanding design in <a href=\"#\" data-ref=\"F\">F</a> dispenses with those cables. I would now judge that design by a full-scale bay of the frame carrying two adjoining sections of tube. Can it hold a vacuum through repeated cycles of heating and movement, at the mass and stiffness the calculation allows? If it cannot, the eighteen-kilometre case needs a new structure. The July test above remains on the record for the guyed design.</p>\n<p><strong>R.4. The arithmetic, today.</strong> Check the 9.2 km/s launch budget against 7.8 km/s in orbit (<a href=\"#\" data-ref=\"B\">B</a>), the air below eighteen kilometres (A) and the two right triangles in C2. The passenger flight trades 6.4 m/s of climb for 100 m/s sideways. Freight trades 42 for 500. A reader with a spreadsheet can attack every number in this entry this afternoon. That is the point.</p>\n<p><strong>R.5. The price of the bricks.</strong> Four cents a kilogram pays for launch electricity at the assumed price (J). Watch the energy needed to extract oxygen from lunar soil (P). If that fails to fall by at least an order of magnitude from the early 400 kWh/kg figure, I expect the Moon to remain a laboratory and the cities to wait. I have no honest date for that test.</p>\n<p><strong>Declared interest, July 2026.</strong> The author holds no commercial stake in this architecture. He intends to build an Age of Wonders infrastructure group making access bets across the sectors this canon names. The register exists so that intention can never quietly grade its own homework.</p>"},{"id":"Refs","title":"References","html":"<p><span id=\"ref-1\">[1]</span> Sutton, G.P. &amp; Biblarz, O. (2017). <em>Rocket Propulsion Elements</em> (9th ed.). Wiley. Representative launch-to-orbit velocity budgets and loss breakdowns.</p>\n<p><span id=\"ref-2\">[2]</span> Tsiolkovsky, K.E. (1903). &quot;Exploration of Outer Space by Means of Rocket Devices.&quot; <em>Nauchnoye Obozreniye.</em> The exponential mass-ratio relation <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi><mo>=</mo><msub><mi>v</mi><mi>e</mi></msub><mi>ln</mi><mo>⁡</mo><mo stretchy=\"false\">(</mo><msub><mi>m</mi><mn>0</mn></msub><mi mathvariant=\"normal\">/</mi><msub><mi>m</mi><mi>f</mi></msub><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">\\Delta v = v_e \\ln(m_0/m_f)</annotation></semantics></math></span>.</p>\n<p><span id=\"ref-3\">[3]</span> Maloney, C.M., Portmann, R.W., Ross, M.N. &amp; Rosenlof, K.H. (2022). <a href=\"https://doi.org/10.1029/2021JD036373\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;The Climate and Ozone Impacts of Black Carbon Emissions From Global Rocket Launches.&quot;</a> <em>Journal of Geophysical Research: Atmospheres</em> 127(12). The tenfold comparison concerns black carbon emissions relative to the study baseline.</p>\n<p><span id=\"ref-4\">[4]</span> Murphy, D.M. et al. (2023). <a href=\"https://pmc.ncbi.nlm.nih.gov/articles/PMC10614211/\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Metals from spacecraft reentry in stratospheric aerosol particles.&quot;</a> <em>Proceedings of the National Academy of Sciences</em> 120(43), e2313374120. Direct measurement of spacecraft-origin metals in stratospheric aerosol; ~10% of sampled particles carried aerospace alloy signatures.</p>\n<p><span id=\"ref-5\">[5]</span> Sierra Space. <a href=\"https://www.sierraspace.com/dream-chaser/\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Dream Chaser.&quot;</a> A lifting body designed for runway return. For the X-33 tank failure see NASA, <a href=\"https://www.nasa.gov/wp-content/uploads/2023/10/fy-2000-performance-report.pdf#page=153\" target=\"_blank\" rel=\"noopener noreferrer\"><em>FY 2000 Performance Report</em></a>, X-33 section.</p>\n<p><span id=\"ref-6\">[6]</span> European Space Agency (2005). <a href=\"https://www.esa.int/Enabling_Support/Space_Transportation/Testing_the_new_Vinci_engine\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Testing the new Vinci engine.&quot;</a> A design specific impulse of 465 s in vacuum for a cryogenic upper stage.</p>\n<p><span id=\"ref-7\">[7]</span> NASA Technical Reports Server. Houts, M.G., Mitchell, D.P. &amp; Kim, T. (2015). <a href=\"https://ntrs.nasa.gov/api/citations/20150006879/downloads/20150006879.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Guidance, Navigation, and Control Considerations for Nuclear Thermal Propulsion.&quot;</a>\nFirst-generation NTP systems could provide high thrust at specific impulse above / on the order of 900 s using hydrogen propellant heated by a fission reactor.</p>\n<p><span id=\"ref-8\">[8]</span> BryceTech. <a href=\"https://brycetech.com/reports/report-documents/global-space-launch-activity-2024/Bryce_Global_Space_Launch_Activity_2024.pdf\" target=\"_blank\" rel=\"noopener noreferrer\"><em>Global Space Launch Activity, 2024.</em></a> The breakdown by spacecraft mass class gives 2,171,391 kg for the year.</p>\n<p><span id=\"ref-9\">[9]</span> NASA Science. <a href=\"https://science.nasa.gov/moon/facts/\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Moon Facts.&quot;</a>\nSee also JPL Solar System Dynamics: <a href=\"https://ssd.jpl.nasa.gov/sats/phys_par/\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Planetary Satellite Physical Parameters.&quot;</a>\nLunar surface gravity ≈ 1.62 m/s²; lunar escape velocity ≈ 2.38 km/s.</p>\n<p><span id=\"ref-10\">[10]</span> National Commission on Space (1986). <a href=\"https://www.nasa.gov/wp-content/uploads/2023/03/383341main_6020-2020090814.5.The20Report20of20the20National20Commission20on20Space.pdf#page=17\" target=\"_blank\" rel=\"noopener noreferrer\"><em>Pioneering the Space Frontier.</em></a> Introduction, “Lunar distance”. Compares the energy of moving equal masses from Earth and the Moon to high Earth orbit.</p>\n<p><span id=\"ref-11\">[11]</span> Lunar mass driver energy cost is original modelling: kinetic energy <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>E</mi><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><msubsup><mi>v</mi><mrow><mi>e</mi><mi>s</mi><mi>c</mi></mrow><mn>2</mn></msubsup></mrow><annotation encoding=\"application/x-tex\">E = \\tfrac{1}{2}v_{esc}^2</annotation></semantics></math></span> at lunar escape velocity 2.38 km/s (NASA NSSDCA), 60–70% launcher efficiency, IEA/EIA industrial power price ranges. Polar solar illumination data: Noda, H. et al. (2008). <a href=\"https://doi.org/10.1029/2008GL035692\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Illumination Conditions at the Lunar Polar Regions by KAGUYA (SELENE) Laser Altimeter.&quot;</a> <em>Geophysical Research Letters</em> 35(24).</p>\n<p><span id=\"ref-12\">[12]</span> Heiken, G.H., Vaniman, D.T. &amp; French, B.M. (1991). <em>Lunar Sourcebook: A User&#39;s Guide to the Moon.</em> Cambridge University Press. For the composition in H, see Fox, E.T. et al. (2018), <a href=\"https://ntrs.nasa.gov/api/citations/20180006404/downloads/20180006404.pdf#page=2\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Ionic Liquid Facilitated Recovery of Metals and Oxygen from Regolith,&quot;</a> NASA Marshall Space Flight Center, slide 2.</p>\n<p><span id=\"ref-13\">[13]</span> Lester, D.F. &amp; Thronson, H. (2011). <a href=\"https://doi.org/10.1016/j.spacepol.2011.02.002\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Human Space Exploration and Human Spaceflight: Latency and the Cognitive Scale of the Universe.&quot;</a> <em>Space Policy</em> 27(2), 89–93. Teleoperation viability as a function of communication latency; Earth-Moon round-trip latency ~2.6 s.</p>\n<p><span id=\"ref-14\">[14]</span> Crawford, I.A. (2015). &quot;Lunar Resources: A Review.&quot; <em>Progress in Physical Geography</em> 39(2), 137–167. Overview of cis-lunar economic geography and resource accessibility.</p>\n<p><span id=\"ref-15\">[15]</span> Ross, M.N. et al. (2009). <a href=\"https://doi.org/10.1080/14777620902768867\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Limits on the Space Launch Market Related to Stratospheric Ozone Depletion.&quot;</a> <em>Astropolitics</em> 7(1), 50–82. Early quantitative framing of launch-rate ceilings from atmospheric chemistry.</p>\n<p><span id=\"ref-16\">[16]</span> U.S. Government (2019). <a href=\"https://orbitaldebris.jsc.nasa.gov/library/usg_orbital_debris_mitigation_standard_practices_november_2019.pdf\" target=\"_blank\" rel=\"noopener noreferrer\"><em>U.S. Government Orbital Debris Mitigation Standard Practices (ODMSP), November 2019 Update.</em></a> See also <a href=\"https://standards.nasa.gov/standard/NASA/NASA-STD-871914\" target=\"_blank\" rel=\"noopener noreferrer\">NASA-STD-8719.14, <em>Process for Limiting Orbital Debris.</em></a></p>\n<p><span id=\"ref-17\">[17]</span> Ong, S. et al. (2013). <a href=\"https://doi.org/10.2172/1086349\" target=\"_blank\" rel=\"noopener noreferrer\"><em>Land-Use Requirements for Solar Power Plants in the United States.</em></a> NREL/TP-6A20-56290.</p>\n<p><span id=\"ref-18\">[18]</span> NOAA/NASA/USAF (1976). <a href=\"https://ntrs.nasa.gov/citations/19770009539\" target=\"_blank\" rel=\"noopener noreferrer\"><em>U.S. Standard Atmosphere, 1976.</em></a> Atmospheric density, pressure, and temperature as functions of altitude.</p>\n<p><span id=\"ref-19\">[19]</span> L3Harris Technologies. <a href=\"https://www.l3harris.com/all-capabilities/rl10-engine\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;RL10 Engine.&quot;</a> A family of hydrogen–oxygen upper-stage engines.</p>\n<p><span id=\"ref-20\">[20]</span> NASA. <a href=\"https://standards.nasa.gov/standard/NASA/NASA-STD-3001-VOL-2\" target=\"_blank\" rel=\"noopener noreferrer\"><em>NASA Space Flight Human-System Standard, Volume 2.</em></a> NASA-STD-3001, section 6.5.1, sustained translational acceleration limits.</p>\n<p><span id=\"ref-21\">[21]</span> For the distinction between tubes, bundles and fibres see Peng, B. et al. (2008), <a href=\"https://doi.org/10.1038/nnano.2008.211\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Measurements of near-ultimate strength for multiwalled carbon nanotubes and irradiation-induced crosslinking improvements,&quot;</a> and Bai, Y. et al. (2018), <a href=\"https://doi.org/10.1038/s41565-018-0141-z\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Carbon nanotube bundles with tensile strength over 80 GPa.&quot;</a> Both in <em>Nature Nanotechnology</em>. For compression see Zu, M. et al. (2012), <a href=\"https://doi.org/10.1021/nn300857d\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Characterization of carbon nanotube fiber compressive properties using tensile recoil measurement,&quot;</a> <em>ACS Nano</em> 6(5). For dynamic tension see Zhang, X. et al. (2024), <a href=\"https://doi.org/10.1126/science.adj1082\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Carbon nanotube fibers with dynamic strength up to 14 GPa,&quot;</a> <em>Science</em>.</p>\n<p><span id=\"ref-22\">[22]</span> McNab, I.R. (2003). <a href=\"https://doi.org/10.1109/TMAG.2002.805923\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Launch to Space with an Electromagnetic Railgun.&quot;</a> <em>IEEE Transactions on Magnetics</em> 39(1), 295–304. Pulsed-power requirements for electromagnetic launch to orbit. See also Powell, J., Maise, G. &amp; Rather, J., <a href=\"https://startram.com/wp-content/uploads/2020/12/StarTram2010.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">StarTram proposal for SPESIF 2010</a>. Its Gen-1 concept uses a 110 km tunnel.</p>\n<p><span id=\"ref-23\">[23]</span> NASA Technical Reports Server. Two early accounts of magnetic launch assist by <a href=\"https://ntrs.nasa.gov/citations/20010071139\" target=\"_blank\" rel=\"noopener noreferrer\">J. Perez</a> and <a href=\"https://ntrs.nasa.gov/citations/20000068443\" target=\"_blank\" rel=\"noopener noreferrer\">W. A. Jacobs</a>.</p>\n<p><span id=\"ref-24\">[24]</span> General Atomics. <a href=\"https://www.ga.com/alre\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;EMALS &amp; AAG.&quot;</a>\nAn existing use of electromagnetic acceleration at a much smaller scale.</p>\n<p><span id=\"ref-25\">[25]</span> International Energy Agency. <a href=\"https://www.iea.org/reports/world-energy-outlook-2023\" target=\"_blank\" rel=\"noopener noreferrer\"><em>World Energy Outlook.</em></a> Global electricity production ~<span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mn>10</mn><mn>20</mn></msup></mrow><annotation encoding=\"application/x-tex\">10^{20}</annotation></semantics></math></span> J/year.</p>\n<p><span id=\"ref-26\">[26]</span> O&#39;Neill, G.K. (1977). <em>The High Frontier: Human Colonies in Space.</em> William Morrow. Lunar mass drivers for export of processed materials to L5 construction sites.</p>\n<p><span id=\"ref-27\">[27]</span> Sharma, S.P. (2024). <a href=\"https://ntrs.nasa.gov/citations/20240013276\" target=\"_blank\" rel=\"noopener noreferrer\"><em>Impact of Spaceflight on Earth&#39;s Atmosphere: Climate, Ozone, and the Upper Atmosphere.</em></a> NASA/TM-20240013276. Research needed to quantify launch and re-entry emissions.</p>\n<p><span id=\"ref-28\">[28]</span> Bussey, D.B.J. et al. (2010). <a href=\"https://doi.org/10.1016/j.icarus.2010.03.028\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Illumination Conditions of the South Pole of the Moon Derived Using Kaguya Topography.&quot;</a> <em>Icarus</em> 208(2), 558–564. See the <a href=\"https://spudislunarresources.nss.org/Bibliography/p/98.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">illumination map and site estimates</a>.</p>\n<p><span id=\"ref-29\">[29]</span> U.S. Department of Energy <a href=\"https://www.energy.gov/eere/fuelcells/hydrogen-production-electrolysis\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Hydrogen Production: Electrolysis.&quot;</a> See <a href=\"#\" data-ref=\"Refs\" data-num=\"32\">[32]</a> for the electricity assumptions.</p>\n<p><span id=\"ref-30\">[30]</span> U.S. Department of Energy. <a href=\"https://www.hydrogen.energy.gov/pdfs/9013_energy_requirements_for_hydrogen_gas_compression.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Energy Requirements for Hydrogen Gas Compression and Liquefaction.&quot;</a> DOE Hydrogen Program Record 9013. Liquefaction typically 10–13 kWh/kg LH₂; theoretical minimum 3.3–3.9 kWh/kg.</p>\n<p><span id=\"ref-31\">[31]</span> United Nations, Department of Economic and Social Affairs, Population Division (2022). <a href=\"https://population.un.org/wpp/\" target=\"_blank\" rel=\"noopener noreferrer\"><em>World Population Prospects 2022.</em></a> Medium variant: global population peaks in the 2080s at roughly 10.4 billion, then declines.</p>\n<p><span id=\"ref-32\">[32]</span> U.S. Department of Energy (2024). <a href=\"https://www.hydrogen.energy.gov/docs/hydrogenprogramlibraries/pdfs/24005-clean-hydrogen-production-cost-pem-electrolyzer.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Clean Hydrogen Production Cost—PEM Electrolyzer.&quot;</a> DOE Hydrogen Program Record 24005. Beginning-of-life system electricity ~55.2 kWh/kg H₂; lifetime average ~57.5 kWh/kg H₂.</p>\n<p><span id=\"ref-33\">[33]</span> WMO/UNEP (2022). <a href=\"https://csl.noaa.gov/assessments/ozone/2022/executivesummary/\" target=\"_blank\" rel=\"noopener noreferrer\"><em>Scientific Assessment of Ozone Depletion: 2022.</em></a> Executive summary. The projections distinguish polar recovery from the average between 60° S and 60° N.</p>\n<p><span id=\"ref-34\">[34]</span> IAEA/UNCOPUOS (2009). <a href=\"https://www.iaea.org/sites/default/files/safetyframework1009.pdf\" target=\"_blank\" rel=\"noopener noreferrer\"><em>Safety Framework for Nuclear Power Source Applications in Outer Space.</em></a> International governance baseline for nuclear systems in space, including NTP launch approval and disposal.</p>\n<p><span id=\"ref-35\">[35]</span> NASA Goddard Space Flight Center. <a href=\"https://earth.gsfc.nasa.gov/climate/projects/solar-irradiance\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Solar Irradiance.&quot;</a>\nTotal solar irradiance ≈ 1361 W/m²; global average incident solar input ≈ 340 W/m².</p>\n<p><span id=\"ref-36\">[36]</span> NASA Earth Observatory. <a href=\"https://science.nasa.gov/earth/earth-observatory/climate-and-earths-energy-budget\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Climate and Earth&#39;s Energy Budget.&quot;</a> Absorbed solar ~240 W/m² global average; reflected ~100 W/m².</p>\n<p><span id=\"ref-37\">[37]</span> NREL (2024). <a href=\"https://atb.nlr.gov/electricity/2024/2023/utility-scale_pv\" target=\"_blank\" rel=\"noopener noreferrer\"><em>Annual Technology Baseline—Utility-Scale PV.</em></a> Capacity factor resource classes: 21.4% (class 10) to 34.0% (class 1). For 2023 worldwide capacity see IEA PVPS, <a href=\"https://iea-pvps.org/wp-content/uploads/2024/04/Snapshot-of-Global-PV-Markets_2024.pdf#page=12\" target=\"_blank\" rel=\"noopener noreferrer\"><em>Snapshot of Global PV Markets 2024</em></a>.</p>\n<p><span id=\"ref-38\">[38]</span> Larson, W.E. <a href=\"https://www.nasa.gov/wp-content/uploads/2019/04/larson_isru_expreq.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;In-Situ Resource Utilization Human Exploration Requirements.&quot;</a> NASA Kennedy Space Center, “Extracting Resources of Interest”. The 400 kWh/kg figure is for oxygen produced by prototype systems.</p>\n<p><span id=\"ref-39\">[39]</span> NASA Kennedy Space Center. <a href=\"https://www.nasa.gov/centers-and-facilities/kennedy/nasa-kennedy-breathes-life-into-moon-soil-testing/\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;NASA Kennedy Breathes Life into Moon Soil Testing.&quot;</a>\nTechnology development for molten regolith electrolysis and oxygen extraction from simulated lunar regolith. See also: Grossman, K.D. et al. (2021). <a href=\"https://arc.aiaa.org/doi/10.2514/6.2021-4019\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;GaLORE (Gaseous Lunar Oxygen from Regolith Electrolysis): Technology Advances for a Cold-Walled Molten Regolith Electrolysis Reactor.&quot;</a></p>\n<p><span id=\"ref-40\">[40]</span> Fitzpatrick, R., University of Texas at Austin. <a href=\"https://farside.ph.utexas.edu/teaching/336k/lectures/node58.html\" target=\"_blank\" rel=\"noopener noreferrer\">“Coriolis Force.”</a> The displacement in F integrates the westward acceleration of a vertically rising body in a rotating frame.</p>\n<p><span id=\"ref-41\">[41]</span> Toray Advanced Composites. <a href=\"https://www.toraytac.com/media/cc13e808-7ca4-46e0-b9ba-e821255540ee/qMTcLA/TAC/Documents/Data_sheets/Thermoset/UD%20tapes%20and%20prepregs/RS-17B_Epoxy_PDS.pdf#page=2\" target=\"_blank\" rel=\"noopener noreferrer\">RS-17B epoxy data sheet, p. 2.</a> M55J unidirectional laminate, 0° compressive modulus across three cure cycles. NASA. <a href=\"https://ntrs.nasa.gov/citations/20250008896\" target=\"_blank\" rel=\"noopener noreferrer\">“Multiple Mechanical Behaviors of Carbon Nanotube Fiber Reinforced Epoxy Composites.”</a> Table 2, pp. 31–32. The values in F are the three mean moduli in combined loading compression measured with a laser extensometer.</p>\n<p><span id=\"ref-42\">[42]</span> NOAA National Centers for Environmental Information. <a href=\"https://www.ncei.noaa.gov/products/weather-balloon/integrated-global-radiosonde-archive\" target=\"_blank\" rel=\"noopener noreferrer\">Integrated Global Radiosonde Archive</a>, version 2.2. Lhasa, station CHM00055591, 2025, 00 and 12 UTC. I interpolated the two horizontal components of wind to eleven heights, retaining profiles with observations no more than a kilometre apart bracketing each height. Excluding incomplete profiles can bias the sample towards calmer winds.</p>\n<p><span id=\"ref-43\">[43]</span> NASA. <a href=\"https://ntrs.nasa.gov/citations/20205011530\" target=\"_blank\" rel=\"noopener noreferrer\">“Buckling of Thin-Walled Circular Cylinders.”</a> NASA SP-8007, revision 2. The pressure in F is a proposed test condition.</p>\n<p><span id=\"ref-44\">[44]</span> L3Harris. <a href=\"https://www.l3harris.com/sites/default/files/2024-07/l3harris-ar-rs-25-spec-sheet.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">RS-25 engine specifications.</a> I used the maximum vacuum thrust and vacuum specific impulse as performance references. The restart, throttle schedule and installation mass are separate assumptions.</p>\n<h3>Background References</h3>\n<p>NASA Technical Reports Server. Herman, D.A. et al. (2022). <a href=\"https://ntrs.nasa.gov/citations/20220009251\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Development and Qualification Status of the Electric Propulsion Systems for the NASA PPE Mission and Gateway Program.&quot;</a> NASA Gateway Power and Propulsion Element: 50 kW-class solar electric propulsion spacecraft for cis-lunar logistics.</p>\n<p>Landis, G.A. (2005). &quot;Reactionless Orbital Propulsion Using Tether Deployment.&quot; <em>AIAA/ASME/SAE/ASEE Joint Propulsion Conference.</em> NASA Glenn Research Center. High-altitude launch analysis.</p>\n<p>Lofstrom, K. (1985). &quot;The Launch Loop: A Low Cost Earth-to-High Orbit Launch System.&quot; <em>AIAA Space Programs and Technologies Conference.</em> Active dynamic structure for launch assist.</p>\n<p>Birch, P. (1982). &quot;Orbital Ring Systems and Jacob&#39;s Ladders.&quot; <em>Journal of the British Interplanetary Society</em> 35. Orbital ring concept for Earth-to-space transport at high throughput.</p>\n<p>National Research Council (2012). <em>NASA Space Technology Roadmaps and Priorities.</em> The National Academies Press. <a href=\"https://doi.org/10.17226/13354\" target=\"_blank\" rel=\"noopener noreferrer\">https://doi.org/10.17226/13354</a></p>\n<p>Smil, V. (2017). <em>Energy and Civilization: A History.</em> MIT Press.</p>\n<p>NASA (2026). <a href=\"https://www.nasa.gov/image-article/earthset/\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Earthset.&quot;</a> Photograph taken by the Artemis II crew on 6 April.</p>\n<p>NASA In-Situ Resource Utilisation (ISRU) Strategy. <a href=\"https://www.nasa.gov/isru\" target=\"_blank\" rel=\"noopener noreferrer\">https://www.nasa.gov/isru</a></p>\n<p>Jenett, B. et al. (2017). &quot;Digital Morphing Wing: Active Wing Shaping Concept Using Composite Lattice-Based Cellular Structures.&quot; <em>Soft Robotics</em> 4(1). Architected lattice materials for ultra-light aerospace structures.</p>"}];
"use strict";(()=>{var Yf=4435.5477949999995,jf=6371,$f=398600.44,je=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),Qf=Math.sqrt($f/(jf+200)),Qh=(i,e=465)=>Math.exp(i/(e*9.80665)),qb=(Qh(9200,380)-1)*100,xc=[["Passenger",780,6.88,7744.475177090164],["Fast freight",3e3,67.68,7120.451532828354]],Zf=[{mass:541.6749731882151,dry:82.97521205020023,payload:5.531680803346681,reserve:5.531680803346681,area:490.3325,isp:452.3},{mass:481.0971306903838,dry:48.5,payload:47.59713069038378,reserve:4.85,area:490,isp:465}],Ko=[[0,1.225,101325],[8,.52675,35600],[10,.414,26500],[15,.195,12110],[18,.122,7565],[20,.089,5475],[22,.065,4e3],[23,.055,3467],[25,.039,2511],[28,.024,1616],[30,.018,1172],[35,.0082,559],[40,.003996,287],[45,.001966,149],[50,.001027,79.8],[55,568e-6,42.5],[60,3097e-7,22],[65,164e-6,10.9],[70,8283e-8,5.22],[75,3992e-8,2.39],[80,1846e-8,1.05],[85,822e-8,.446],[90,342e-8,.184],[100,56e-8,.032],[110,971e-10,.007],[120,222e-10,.0025],[140,383e-11,72e-5],[160,123e-11,3e-4],[200,254e-12,85e-6]];function ep(i,e){let t=Ko.findIndex(r=>r[0]>=i);if(t<=0)return Ko[t===0?0:Ko.length-1][e];let n=Ko[t-1],s=Ko[t];return n[e]*Math.pow(s[e]/n[e],(i-n[0])/(s[0]-n[0]))}var eu=i=>ep(i,1),_c=(i=0,e=18,t=2e3,n=.5,s=1.5,r=1)=>{if(!Zf[i]||!(e>=8&&t>0&&s>0&&r>0))throw new RangeError("Invalid release case");let[o,a,l,c]=xc[i],u=eu(e),h=.5*u*a*a,{mass:d,area:f,dry:m,payload:v,reserve:g,isp:p}=Zf[i],x=f*2e3/t,M=Qh(c,p),y=d/M,w=d-m-v,S=h*x*n,A=S/s,R=S/(d*1e3),_=7500/a,b=R*_,C=183e-6*Math.sqrt(u/r)*a**3;return{name:o,v:a,limit:l,dv:c,rho:u,q:h,S:x,R:M,mass:d,prop:w,arrival:y,dry:m,payload:v,reserve:g,isp:p,F:S,D:A,lateral:R,tau:_,side:b,heat:C,combined:Math.hypot(S,A)/d/1e3/9.80665,heatTotal:C*2*_,stress:S*2/(16*1.12*.25*.56),gain:D=>b*(1-Math.exp(-D/_)),speedSummit:Math.sqrt(a*a+2*9.80665*(e-8)*1e3)}},Ut=_c(),jo=Ut.speedSummit,ea=11,Vr=2e3,li=1e3,Js=7200,Ti=150,qs=2*Vr/Ti,tp=li/Ti,W0=2*Js/(Ti+jo),np=2e4/(jo+Ut.v),Ms=i=>Math.PI/2*i*i*(3-2*i),Yb=Ti**2*Math.PI/(2*li*9.80665);function yc(i,e=Ti){let t=3*Math.PI*i*(1-i)/li;return Math.hypot(Math.sin(Ms(i)),e*e*t/9.80665+Math.cos(Ms(i)))}function ip(i){let e=0;for(let t=0;t<16;t++){let n=t*i/16,s=(t+1)*i/16;e+=Math.sin(Ms(n))+4*Math.sin(Ms((n+s)/2))+Math.sin(Ms(s))}return li*i*e/96}var Jh=ip(1),tu=8e3-Js,jh=tu-Jh,sp=()=>({r:4*li/(3*Math.PI),rise:Jh,run:Jh,lower:tu,entrance:jh,peak:yc(.46890383)});function Kf(i,e,t,n,s){let r=2*e/(t+n);if(!(s>0&&2*s<=r&&n>=t))throw new RangeError("Invalid acceleration ramp");let o=(n-t)/(r-s),a=Math.PI/s,l=je(i,0,r),c=l>r/2,u=c?r-l:l,h=Math.min(u,s),d=u-h,f=o*(1-Math.cos(a*h))/2,m=o*((h-Math.sin(a*h)/a)/2+d),v=o*(h*h/4+(Math.cos(a*h)-1)/(2*a*a)+d*(h+d)/2);return{a:f,v:c?n-m:t+m,d:c?e-n*u+v:t*u+v,T:r}}var qi={v:2380,a:9.80665*20,time:2380/(9.80665*20),length:2380**2/(40*9.80665)},Ks={r:500,omega:Math.sqrt(9.80665/500)};function nu(i){let e=je(i-1.5,0,qi.time),t=qi.a*e;return{v:t,d:e*t/2,s:e}}function kr(i){return{angle:i*Ks.omega,period:Math.PI*2/Ks.omega}}var on=294.5512785677442,Hr=977.9806087925253,ta=2.67943427077567,bs=on+Hr+ta,zr=on+Hr,Br=qs+tp,$o=Br+W0,gc=$o+np,Jo=gc+ea,rp=[0,14,20,31,47,53,59,60.75,61.5],op=[0,qs,Br,$o,gc,Jo,Jo+on,Jo+zr,Jo+bs];function ap(i,e,t,n){let s=e.findLastIndex(o=>o<=i);if(s<0)return i;if(s===e.length-1)return t[s]+(i-e[s]);let r=(i-e[s])/(e[s+1]-e[s]);return s===5&&(r=n?Math.log1p(r*Math.expm1(3.6))/3.6:Math.expm1(3.6*r)/Math.expm1(3.6)),t[s]+r*(t[s+1]-t[s])}var Gr=i=>ap(i,rp,op,!1),cp=i=>ap(i,op,rp,!0),vc=1.2869823195814707,Jf=Ut.isp*(1/vc-1/5);function Wr(i){let e=je(i,0,on),t=je(i-zr,0,ta),n=(1-vc*Math.min(e,Jf)/Ut.isp)*Math.exp(-(5*Math.max(0,e-Jf)+3*t)/Ut.isp),s=Ut.mass*n,r=i<0?"Bank":i<on?"Main":i<zr?"Coast":i<bs?"Restart":"Orbit",o=r==="Main"?Math.min(5,vc/n):r==="Restart"?3:0,a=s*o/Ut.isp;return{phase:r,mass:s,flow:a,accel:o,delta:-Yf*Math.log(n),thrust:a*Yf/1e3}}var mc=jf*1e3,X0=$f*1e9,$h=7292115e-11*Math.cos(28.5*Math.PI/180),Zs=[0,.035,.1,.22,.38,.56,.74,.89,1],Qo=[67.3928326086363,30.370153614036557,34.374263135231836,28.28690511047219,22.2958913172696,15.65085306915567,8.936235494677698,3.697446386901128,.279087044404635].map(i=>i*Math.PI/180);function q0(){let i=[],e=[18e3,Ut.v,$h*(mc+18e3),0];function t(n,s,r,o,a=0,l=0){let c=(d,f)=>{let[m,v,g]=f,p=mc+m,x=g-$h*p,M=Math.hypot(v,x),y=.5*eu(m/1e3)*M*M,w=Math.atan2(v,x),S=a+(l-a)*(d-n)/(s-n),A=o==="bank"?-.5:o==="main"?je((S-w)*6/Math.PI,-.5,.5):0,R=.045+4*(.5/1.5-.045)*A*A,{mass:_}=Wr(d),b=o==="main"?9.80665*Math.min(5,vc*Ut.mass/_)*(1-(1-369.04430997462424/Ut.isp)*ep(m/1e3,2)/101325):o==="restart"?3*9.80665:0,C=y*Ut.S/(_*1e3)*A,D=y*Ut.S/(_*1e3)*R;return[v,(g*g-X0/p)/p+b*Math.sin(S)+C*Math.cos(w)-D*Math.sin(w),-v*g/p+b*Math.cos(S)-C*Math.sin(w)-D*Math.cos(w),x*mc/p]},u=(s-n)/r,h=(d,f)=>e.map((m,v)=>m+d[v]*f);for(let d=0;d<r;d++){let f=n+d*u,m=c(f,e),v=c(f+u/2,h(m,u/2)),g=c(f+u/2,h(v,u/2)),p=c(f+u,h(g,u));e=e.map((x,M)=>x+u*(m[M]+2*v[M]+2*g[M]+p[M])/6),i.push([d===r-1?s:f+u,...e])}}i.push([-ea,...e]),t(-ea,0,700,"bank");for(let n=1;n<Zs.length;n++){let s=Zs[n-1],r=Zs[n];t(on*s,on*r,Math.ceil(4200*(r-s)),"main",Qo[n-1],Qo[n])}return t(on,zr,512,"coast"),t(zr,bs,64,"restart"),i}var pc=q0();function Mc(i){let e=je(i,-ea,bs),t=0,n=pc.length-1;for(;n-t>1;){let p=t+n>>1;pc[p][0]<=e?t=p:n=p}let s=pc[t],r=pc[n],o=(e-s[0])/(r[0]-s[0]),a=p=>s[p]+o*(r[p]-s[p]),l=a(1),c=a(2),u=a(3),h=a(4),d=u-$h*(mc+l),f=.5*eu(l/1e3)*(c**2+d**2),m=je(e/on),v=Math.max(1,Zs.findIndex(p=>p>=m)),g=i<0?Math.atan2(c,d)-Math.PI/12:i>=on?0:Qo[v-1]+(Qo[v]-Qo[v-1])*(m-Zs[v-1])/(Zs[v]-Zs[v-1]);return{altitude:l,radial:c,tangent:u,airEast:d,distance:h,q:f,pitch:g,...Wr(i)}}var Y0=Mc(0);function Ss(i){let e=Gr(i),t=je(e/qs),n=je((e-qs)/tp),s=Kf(e,Vr,0,Ti,2),r=Kf(e-Br,Js,Ti,jo,.8),o=je(e-$o,0,np),a=je(e-gc,0,ea),l=i===59?on:i===60.75?zr:i>=61.5?bs:e-Jo,c=Mc(l),u=8e3+jo*o-.5*9.80665*o*o,h=l<0?c:Y0,d=s.d+li*n+r.d,f=e<qs?s.v:e<Br?Ti:r.v,m=e<qs?Math.hypot(1,s.a/9.80665):e<Br?yc(n):e<$o?1+r.a/9.80665:0,v=e<qs?jh:e<Br?jh+ip(n):e<$o?tu+r.d:e<gc?u:c.altitude;return{...c,t:e,a:t,u:n,s:o,bank:a,b:Math.max(0,l),track:d,boreSpeed:f,load:m,push:s.a,height:u,coastV:jo-9.80665*o,vy:h.radial,side:h.airEast,bankAlt:h.altitude,altitude:v}}function lp(i=7120.452,e=48.5/481.1,t=.7,n=57.5,s=13){if(!(t>0&&t<=1&&e>=0&&e<=1&&i>0))throw new RangeError("Mass or efficiency outside physical bounds");let r=i===7120.452?481.1/100.95:Qh(i),o=1/r-e-4.85/481.1;if(o<=0)return{R:r,fraction:o,viable:!1};let a=1/o,l=a*(1-o-e),c=l/6.5,u=5.5*c,h=a*2248.954/481.1/3.6/t,d=c*(n+s)+u*.25;return{R:r,fraction:o,viable:!0,gross:a,prop:l,hydrogen:c,oxygen:u,launch:h,fuel:d,total:h+d}}var Ys=[[2070,.5,null],[2090,10,.75],[2100,50,2],[2120,200,5],[2150,500,10],[2200,500,null]];function iu(i=4,e=.5,t=.9,n=22.5,s=!0){if(!(t>0&&t<=1&&e>=0&&n>0))throw new RangeError("Invalid transport assumptions");let[r,o,a]=Ys[i],l=o/n,c=s?.25+1.25/(1+(o/100)**1.5):1.5,u=0;for(let m=1;m<=i;m++)u+=(Ys[m][0]-Ys[m-1][0])*(Ys[m][1]+Ys[m-1][1])*.5/n;let h=l*c,d=l*e,f=h+d;return{year:r,L:o,capacity:a,places:l,parts:c,goods:h,passengers:d,demand:f,built:u,launchers:Math.ceil(f/(.876*t)),goodsOnly:Math.ceil(h/(.876*t)),average:h*116/8.76,moon:o*2376**2/2/36e5/.7/8.76}}var Y=(i,e=1)=>i.toLocaleString("en-US",{minimumFractionDigits:e,maximumFractionDigits:e});function hp(i,e){let t=Ss(e),n=nu(e-79),s=()=>["Mission","T+"+Y(t.t,1)+" s"];switch(i){case 0:case 1:return[s(),["Track",Y(t.track/1e3,2)+" km"],["Load",Y(t.load,2)+" g"],["Bore speed",Y(t.boreSpeed,0)+" m/s"]];case 2:return[s(),["Altitude",Y(t.height/1e3,2)+" km"],["Coast",Y(t.s,1)+" s"],["Vertical",Y(t.coastV,0)+" m/s"]];case 3:return e<53?[s(),["Bank",Y(t.bank)+" s"],["East in air",Y(t.side)+" m/s"],["Dynamic q",Y(t.q*.001)+" kPa"]]:[s(),["Altitude",Y(t.altitude/1e3)+" km"],["Mass",Y(t.mass)+" t"],[t.phase,t.accel?Y(t.accel,2)+" g":Y(t.tangent/1e3,3)+" km/s"]];case 4:return[["Summit","8 km"],["Pylon","10 km"],["Exit","18 km"],["Overhead air","7.5%"]];case 5:return[["Push",e<80.5||e>=80.5+qi.time?"0 g":"20 g"],["Elapsed",Y(n.s,2)+" s"],["Rail",Y(n.d/1e3,2)+" km"],["Release run",Y(n.v,0)+" m/s"]];case 6:return[["Lunar share","135,000 t"],["From Earth","15,000 t"],["Turn",Y(kr(e-94).angle*180/Math.PI,1)+"\xB0"],["Period",Y(kr(0).period)+" s"]];case 7:return[["Capacity","10,000"],["Radius","500 m"],["Rotation",Y(Ks.omega*60/(2*Math.PI),3)+" rpm"],["Deck","1.00 g"]];case 8:return[["Goods \xB7 2150","7.84 Mt/yr"],["Average","104 GW"],["PV at 34%","305 GW"],["PV at 21.4%","485 GW"]];case 9:return[["Earth\u2013Moon","384,400 km"],["Round trip","2.6 s"]]}}var ru=1e3*Math.PI,up=ru/8,dp=[-88,-182,-149,-158,-163,-182,-169,-179],su=[[-.28,.18,0],[.09,.17,9],[.11,-.035,-5],[-.16,.03,18],[.39,-.23,-13],[.56,-.105,-8],[-.26,-.115,8],[-.08,.15,3],[.2,.018,-8],[-.35,.014,-7],[-.036,-.025,3],[.09,.41,-9],[-.22,.125,-6],[.15,.185,-18],[-.32,-.16,-5],[-.065,.16,8]],fp=(i,e=0,t=0,n=0)=>{let s=(i+2*ru+up*.53)%ru/up,r=Math.floor(s),a=(s-r)*2,l=2*r+Math.floor(a),c=a%1,u=c*c*(3-2*c),h=su[l],d=su[(l+1)%su.length],f=m=>h[m]+u*(d[m]-h[m]);return{walk:i,lift:n+f(2),slide:0,a:e+f(0),e:je(t+f(1),-1.44,1.44)}};var $p=0,Zu=1,Qp=2;var za=1,em=2,Di=3,Un=0,Bt=1,Et=2,us=0,nr=1,Qn=2,Ku=3,Ju=4,tm=5,Is=100,nm=101,im=102,sm=103,rm=104,om=200,am=201,cm=202,lm=203,jc=204,$c=205,hm=206,um=207,dm=208,fm=209,pm=210,mm=211,gm=212,vm=213,xm=214,vl=0,xl=1,_l=2,ir=3,yl=4,Ml=5,bl=6,Sl=7,Tl=0,_m=1,ym=2,ds=0,Mm=1,bm=2,Sm=3,Tm=4,wm=5,Am=6,Em=7,Ou="attached",Rm="detached",ju=300,mr=301,gr=302,bo=303,wl=304,Va=306,Sn=1e3,wi=1001,ho=1002,en=1003,Al=1004;var vr=1005;var Lt=1006,So=1007;var Bn=1008;var vi=1009,$u=1010,Qu=1011,To=1012,El=1013,Ni=1014,ei=1015,vn=1016,Rl=1017,Cl=1018,wo=1020,ed=35902,td=35899,nd=1021,id=1022,qt=1023,uo=1026,Ao=1027,xr=1028,Il=1029,sd=1030,Pl=1031;var Ll=1033,Ha=33776,Ga=33777,Wa=33778,Xa=33779,Dl=35840,Nl=35841,Ul=35842,Fl=35843,Ol=36196,Bl=37492,kl=37496,zl=37808,Vl=37809,Hl=37810,Gl=37811,Wl=37812,Xl=37813,ql=37814,Yl=37815,Zl=37816,Kl=37817,Jl=37818,jl=37819,$l=37820,Ql=37821,eh=36492,th=36494,nh=36495,ih=36283,sh=36284,rh=36285,oh=36286;var sr=2300,rr=2301,Jc=2302,Bu=2400,ku=2401,zu=2402,Cm=2500;var rd=0,qa=1,Eo=2,Im=3200,Pm=3201;var ah=0,Lm=1,fs="",Xt="srgb",tn="srgb-linear",ma="linear",ft="srgb";var tr=7680;var Vu=519,Dm=512,Nm=513,Um=514,od=515,Fm=516,Om=517,Bm=518,km=519,Qc=35044,ad=35048;var cd="300 es",pi=2e3,ga=2001;var ns=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pp=1234567,fa=Math.PI/180,or=180/Math.PI;function mi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function ld(i,e){return(i%e+e)%e}function Z0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function K0(i,e,t){return i!==e?(t-i)/(e-i):0}function pa(i,e,t){return(1-t)*i+t*e}function J0(i,e,t,n){return pa(i,e,1-Math.exp(-t*n))}function j0(i,e=1){return e-Math.abs(ld(i,e*2)-e)}function $0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Q0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ev(i,e){return i+Math.floor(Math.random()*(e-i+1))}function tv(i,e){return i+Math.random()*(e-i)}function nv(i){return i*(.5-Math.random())}function iv(i){i!==void 0&&(pp=i);let e=pp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function sv(i){return i*fa}function rv(i){return i*or}function ov(i){return(i&i-1)===0&&i!==0}function av(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function cv(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function lv(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*m,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*m,a*c);break;case"ZYZ":i.set(l*m,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var hd={DEG2RAD:fa,RAD2DEG:or,generateUUID:mi,clamp:Ze,euclideanModulo:ld,mapLinear:Z0,inverseLerp:K0,lerp:pa,damp:J0,pingpong:j0,smoothstep:$0,smootherstep:Q0,randInt:ev,randFloat:tv,randFloatSpread:nv,seededRandom:iv,degToRad:sv,radToDeg:rv,isPowerOfTwo:ov,ceilPowerOfTwo:av,floorPowerOfTwo:cv,setQuaternionFromProperEuler:lv,normalize:dt,denormalize:fi},Le=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=v;return}if(h!==v||l!==d||c!==f||u!==m){let g=1-a,p=l*d+c*f+u*m+h*v,x=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let w=Math.sqrt(M),S=Math.atan2(w,p*x);g=Math.sin(g*S)/w,a=Math.sin(a*S)/w}let y=a*x;if(l=l*g+d*y,c=c*g+f*y,u=u*g+m*y,h=h*g+v*y,g===1-a){let w=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=w,c*=w,u*=w,h*=w}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+u*h+l*f-c*d,e[t+1]=l*m+u*d+c*h-a*f,e[t+2]=c*m+u*f+a*d-l*h,e[t+3]=u*m-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"YZX":this._x=d*u*h+c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h-d*f*m;break;case"XZY":this._x=d*u*h-c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ou.copy(this).projectOnVector(e),this.sub(ou)}reflect(e){return this.sub(ou.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ou=new L,mp=new Tn,Xe=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],m=n[8],v=s[0],g=s[3],p=s[6],x=s[1],M=s[4],y=s[7],w=s[2],S=s[5],A=s[8];return r[0]=o*v+a*x+l*w,r[3]=o*g+a*M+l*S,r[6]=o*p+a*y+l*A,r[1]=c*v+u*x+h*w,r[4]=c*g+u*M+h*S,r[7]=c*p+u*y+h*A,r[2]=d*v+f*x+m*w,r[5]=d*g+f*M+m*S,r[8]=d*p+f*y+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,m=t*h+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=h*v,e[1]=(s*c-u*n)*v,e[2]=(a*n-s*o)*v,e[3]=d*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(au.makeScale(e,t)),this}rotate(e){return this.premultiply(au.makeRotation(-e)),this}translate(e,t){return this.premultiply(au.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},au=new Xe;function ud(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function fo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zm(){let i=fo("canvas");return i.style.display="block",i}var gp={};function po(i){i in gp||(gp[i]=!0,console.warn(i))}function Vm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var vp=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xp=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hv(){let i={enabled:!0,workingColorSpace:tn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ft&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ft&&(s.r=lo(s.r),s.g=lo(s.g),s.b=lo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fs?ma:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return po("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return po("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[tn]:{primaries:e,whitePoint:n,transfer:ma,toXYZ:vp,fromXYZ:xp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:vp,fromXYZ:xp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),i}var nt=hv();function ts(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function lo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Xr,el=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Xr===void 0&&(Xr=fo("canvas")),Xr.width=e.width,Xr.height=e.height;let s=Xr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Xr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ts(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ts(t[n]/255)*255):t[n]=ts(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},uv=0,mo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:uv++}),this.uuid=mi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(cu(s[o].image)):r.push(cu(s[o]))}else r=cu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function cu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?el.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var dv=0,lu=new L,Jt=class i extends ns{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=wi,s=wi,r=Lt,o=Bn,a=qt,l=vi,c=i.DEFAULT_ANISOTROPY,u=fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dv++}),this.uuid=mi(),this.name="",this.source=new mo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(lu).x}get height(){return this.source.getSize(lu).y}get depth(){return this.source.getSize(lu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ju)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Sn:e.x=e.x-Math.floor(e.x);break;case wi:e.x=e.x<0?0:1;break;case ho:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Sn:e.y=e.y-Math.floor(e.y);break;case wi:e.y=e.y<0?0:1;break;case ho:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=ju;Jt.DEFAULT_ANISOTROPY=1;var $e=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(f+1)/2,w=(p+1)/2,S=(u+d)/4,A=(h+v)/4,R=(m+g)/4;return M>y&&M>w?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=A/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=R/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=A/r,s=R/r),this.set(n,s,r,t),this}let x=Math.sqrt((g-m)*(g-m)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(h-v)/x,this.z=(d-u)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tl=class extends ns{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Lt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new $e(0,0,e,t),this.scissorTest=!1,this.viewport=new $e(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Jt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Lt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new mo(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends tl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},va=class extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var nl=class extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,hi):hi.fromBufferAttribute(r,o),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bc.copy(n.boundingBox)),bc.applyMatrix4(e.matrixWorld),this.union(bc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(na),Sc.subVectors(this.max,na),qr.subVectors(e.a,na),Yr.subVectors(e.b,na),Zr.subVectors(e.c,na),Ts.subVectors(Yr,qr),ws.subVectors(Zr,Yr),js.subVectors(qr,Zr);let t=[0,-Ts.z,Ts.y,0,-ws.z,ws.y,0,-js.z,js.y,Ts.z,0,-Ts.x,ws.z,0,-ws.x,js.z,0,-js.x,-Ts.y,Ts.x,0,-ws.y,ws.x,0,-js.y,js.x,0];return!hu(t,qr,Yr,Zr,Sc)||(t=[1,0,0,0,1,0,0,0,1],!hu(t,qr,Yr,Zr,Sc))?!1:(Tc.crossVectors(Ts,ws),t=[Tc.x,Tc.y,Tc.z],hu(t,qr,Yr,Zr,Sc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yi=[new L,new L,new L,new L,new L,new L,new L,new L],hi=new L,bc=new Fn,qr=new L,Yr=new L,Zr=new L,Ts=new L,ws=new L,js=new L,na=new L,Sc=new L,Tc=new L,$s=new L;function hu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){$s.fromArray(i,r);let a=s.x*Math.abs($s.x)+s.y*Math.abs($s.y)+s.z*Math.abs($s.z),l=e.dot($s),c=t.dot($s),u=n.dot($s);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var fv=new Fn,ia=new L,uu=new L,wn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):fv.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ia.subVectors(e,this.center);let t=ia.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ia,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ia.copy(e.center).add(uu)),this.expandByPoint(ia.copy(e.center).sub(uu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Zi=new L,du=new L,wc=new L,As=new L,fu=new L,Ac=new L,pu=new L,ar=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){du.copy(e).add(t).multiplyScalar(.5),wc.copy(t).sub(e).normalize(),As.copy(this.origin).sub(du);let r=e.distanceTo(t)*.5,o=-this.direction.dot(wc),a=As.dot(this.direction),l=-As.dot(wc),c=As.lengthSq(),u=Math.abs(1-o*o),h,d,f,m;if(u>0)if(h=o*l-a,d=o*a-l,m=r*u,h>=0)if(d>=-m)if(d<=m){let v=1/u;h*=v,d*=v,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-m?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=m?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(du).addScaledVector(wc,d),f}intersectSphere(e,t){Zi.subVectors(e.center,this.origin);let n=Zi.dot(this.direction),s=Zi.dot(Zi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,n,s,r){fu.subVectors(t,e),Ac.subVectors(n,e),pu.crossVectors(fu,Ac);let o=this.direction.dot(pu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;As.subVectors(this.origin,e);let l=a*this.direction.dot(Ac.crossVectors(As,Ac));if(l<0)return null;let c=a*this.direction.dot(fu.cross(As));if(c<0||l+c>o)return null;let u=-a*As.dot(pu);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ie=class i{constructor(e,t,n,s,r,o,a,l,c,u,h,d,f,m,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,d,f,m,v,g)}set(e,t,n,s,r,o,a,l,c,u,h,d,f,m,v,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Kr.setFromMatrixColumn(e,0).length(),r=1/Kr.setFromMatrixColumn(e,1).length(),o=1/Kr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,m=a*u,v=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+m*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,m=c*u,v=c*h;t[0]=d+v*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-m,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,m=c*u,v=c*h;t[0]=d-v*a,t[4]=-o*h,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*u,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,m=a*u,v=a*h;t[0]=l*u,t[4]=m*c-f,t[8]=d*c+v,t[1]=l*h,t[5]=v*c+d,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,m=a*l,v=a*c;t[0]=l*u,t[4]=v-d*h,t[8]=m*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+m,t[10]=d-v*h}else if(e.order==="XZY"){let d=o*l,f=o*c,m=a*l,v=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+v,t[5]=o*u,t[9]=f*h-m,t[2]=m*h-f,t[6]=a*u,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pv,e,mv)}lookAt(e,t,n){let s=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Es.crossVectors(n,Dn),Es.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Es.crossVectors(n,Dn)),Es.normalize(),Ec.crossVectors(Dn,Es),s[0]=Es.x,s[4]=Ec.x,s[8]=Dn.x,s[1]=Es.y,s[5]=Ec.y,s[9]=Dn.y,s[2]=Es.z,s[6]=Ec.z,s[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],m=n[2],v=n[6],g=n[10],p=n[14],x=n[3],M=n[7],y=n[11],w=n[15],S=s[0],A=s[4],R=s[8],_=s[12],b=s[1],C=s[5],D=s[9],U=s[13],O=s[2],G=s[6],k=s[10],Z=s[14],V=s[3],ne=s[7],le=s[11],ye=s[15];return r[0]=o*S+a*b+l*O+c*V,r[4]=o*A+a*C+l*G+c*ne,r[8]=o*R+a*D+l*k+c*le,r[12]=o*_+a*U+l*Z+c*ye,r[1]=u*S+h*b+d*O+f*V,r[5]=u*A+h*C+d*G+f*ne,r[9]=u*R+h*D+d*k+f*le,r[13]=u*_+h*U+d*Z+f*ye,r[2]=m*S+v*b+g*O+p*V,r[6]=m*A+v*C+g*G+p*ne,r[10]=m*R+v*D+g*k+p*le,r[14]=m*_+v*U+g*Z+p*ye,r[3]=x*S+M*b+y*O+w*V,r[7]=x*A+M*C+y*G+w*ne,r[11]=x*R+M*D+y*k+w*le,r[15]=x*_+M*U+y*Z+w*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+r*l*h-s*c*h-r*a*d+n*c*d+s*a*f-n*l*f)+v*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*u-r*l*u)+g*(+t*c*h-t*a*f-r*o*h+n*o*f+r*a*u-n*c*u)+p*(-s*a*u-t*l*h+t*a*d+s*o*h-n*o*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],m=e[12],v=e[13],g=e[14],p=e[15],x=h*g*c-v*d*c+v*l*f-a*g*f-h*l*p+a*d*p,M=m*d*c-u*g*c-m*l*f+o*g*f+u*l*p-o*d*p,y=u*v*c-m*h*c+m*a*f-o*v*f-u*a*p+o*h*p,w=m*h*l-u*v*l-m*a*d+o*v*d+u*a*g-o*h*g,S=t*x+n*M+s*y+r*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/S;return e[0]=x*A,e[1]=(v*d*r-h*g*r-v*s*f+n*g*f+h*s*p-n*d*p)*A,e[2]=(a*g*r-v*l*r+v*s*c-n*g*c-a*s*p+n*l*p)*A,e[3]=(h*l*r-a*d*r-h*s*c+n*d*c+a*s*f-n*l*f)*A,e[4]=M*A,e[5]=(u*g*r-m*d*r+m*s*f-t*g*f-u*s*p+t*d*p)*A,e[6]=(m*l*r-o*g*r-m*s*c+t*g*c+o*s*p-t*l*p)*A,e[7]=(o*d*r-u*l*r+u*s*c-t*d*c-o*s*f+t*l*f)*A,e[8]=y*A,e[9]=(m*h*r-u*v*r-m*n*f+t*v*f+u*n*p-t*h*p)*A,e[10]=(o*v*r-m*a*r+m*n*c-t*v*c-o*n*p+t*a*p)*A,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*f-t*a*f)*A,e[12]=w*A,e[13]=(u*v*s-m*h*s+m*n*d-t*v*d-u*n*g+t*h*g)*A,e[14]=(m*a*s-o*v*s-m*n*l+t*v*l+o*n*g-t*a*g)*A,e[15]=(o*h*s-u*a*s+u*n*l-t*h*l-o*n*d+t*a*d)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,m=r*h,v=o*u,g=o*h,p=a*h,x=l*c,M=l*u,y=l*h,w=n.x,S=n.y,A=n.z;return s[0]=(1-(v+p))*w,s[1]=(f+y)*w,s[2]=(m-M)*w,s[3]=0,s[4]=(f-y)*S,s[5]=(1-(d+p))*S,s[6]=(g+x)*S,s[7]=0,s[8]=(m+M)*A,s[9]=(g-x)*A,s[10]=(1-(d+v))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Kr.set(s[0],s[1],s[2]).length(),o=Kr.set(s[4],s[5],s[6]).length(),a=Kr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ui.copy(this);let c=1/r,u=1/o,h=1/a;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=u,ui.elements[5]*=u,ui.elements[6]*=u,ui.elements[8]*=h,ui.elements[9]*=h,ui.elements[10]*=h,t.setFromRotationMatrix(ui),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=pi,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,v;if(l)m=r/(o-r),v=o*r/(o-r);else if(a===pi)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===ga)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=pi,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),m,v;if(l)m=1/(o-r),v=o/(o-r);else if(a===pi)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===ga)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Kr=new L,ui=new Ie,pv=new L(0,0,0),mv=new L(1,1,1),Es=new L,Ec=new L,Dn=new L,_p=new Ie,yp=new Tn,Jn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _p.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_p,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yp.setFromEuler(this),this.setFromQuaternion(yp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var xa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},gv=0,Mp=new L,Jr=new Tn,Ki=new Ie,Rc=new L,sa=new L,vv=new L,xv=new Tn,bp=new L(1,0,0),Sp=new L(0,1,0),Tp=new L(0,0,1),wp={type:"added"},_v={type:"removed"},jr={type:"childadded",child:null},mu={type:"childremoved",child:null},pt=class i extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gv++}),this.uuid=mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new Jn,n=new Tn,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ie},normalMatrix:{value:new Xe}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Jr.setFromAxisAngle(e,t),this.quaternion.multiply(Jr),this}rotateOnWorldAxis(e,t){return Jr.setFromAxisAngle(e,t),this.quaternion.premultiply(Jr),this}rotateX(e){return this.rotateOnAxis(bp,e)}rotateY(e){return this.rotateOnAxis(Sp,e)}rotateZ(e){return this.rotateOnAxis(Tp,e)}translateOnAxis(e,t){return Mp.copy(e).applyQuaternion(this.quaternion),this.position.add(Mp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bp,e)}translateY(e){return this.translateOnAxis(Sp,e)}translateZ(e){return this.translateOnAxis(Tp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Rc.copy(e):Rc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(sa,Rc,this.up):Ki.lookAt(Rc,sa,this.up),this.quaternion.setFromRotationMatrix(Ki),s&&(Ki.extractRotation(s.matrixWorld),Jr.setFromRotationMatrix(Ki),this.quaternion.premultiply(Jr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wp),jr.child=e,this.dispatchEvent(jr),jr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_v),mu.child=e,this.dispatchEvent(mu),mu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wp),jr.child=e,this.dispatchEvent(jr),jr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,e,vv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,xv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};pt.DEFAULT_UP=new L(0,1,0);pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var di=new L,Ji=new L,gu=new L,ji=new L,$r=new L,Qr=new L,Ap=new L,vu=new L,xu=new L,_u=new L,yu=new $e,Mu=new $e,bu=new $e,Qi=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),di.subVectors(e,t),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){di.subVectors(s,t),Ji.subVectors(n,t),gu.subVectors(e,t);let o=di.dot(di),a=di.dot(Ji),l=di.dot(gu),c=Ji.dot(Ji),u=Ji.dot(gu),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,m=(o*u-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ji.x),l.addScaledVector(o,ji.y),l.addScaledVector(a,ji.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return yu.setScalar(0),Mu.setScalar(0),bu.setScalar(0),yu.fromBufferAttribute(e,t),Mu.fromBufferAttribute(e,n),bu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(yu,r.x),o.addScaledVector(Mu,r.y),o.addScaledVector(bu,r.z),o}static isFrontFacing(e,t,n,s){return di.subVectors(n,t),Ji.subVectors(e,t),di.cross(Ji).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return di.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),di.cross(Ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;$r.subVectors(s,n),Qr.subVectors(r,n),vu.subVectors(e,n);let l=$r.dot(vu),c=Qr.dot(vu);if(l<=0&&c<=0)return t.copy(n);xu.subVectors(e,s);let u=$r.dot(xu),h=Qr.dot(xu);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector($r,o);_u.subVectors(e,r);let f=$r.dot(_u),m=Qr.dot(_u);if(m>=0&&f<=m)return t.copy(r);let v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Qr,a);let g=u*m-f*h;if(g<=0&&h-u>=0&&f-m>=0)return Ap.subVectors(r,s),a=(h-u)/(h-u+(f-m)),t.copy(s).addScaledVector(Ap,a);let p=1/(g+v+d);return o=v*p,a=d*p,t.copy(n).addScaledVector($r,o).addScaledVector(Qr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rs={h:0,s:0,l:0},Cc={h:0,s:0,l:0};function Su(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=nt.workingColorSpace){if(e=ld(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Su(o,r,e+1/3),this.g=Su(o,r,e),this.b=Su(o,r,e-1/3)}return nt.colorSpaceToWorking(this,s),this}setStyle(e,t=Xt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){let n=Hm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}copyLinearToSRGB(e){return this.r=lo(e.r),this.g=lo(e.g),this.b=lo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return nt.workingToColorSpace(cn.copy(this),e),Math.round(Ze(cn.r*255,0,255))*65536+Math.round(Ze(cn.g*255,0,255))*256+Math.round(Ze(cn.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(cn.copy(this),t);let n=cn.r,s=cn.g,r=cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=Xt){nt.workingToColorSpace(cn.copy(this),e);let t=cn.r,n=cn.g,s=cn.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Rs),this.setHSL(Rs.h+e,Rs.s+t,Rs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Rs),e.getHSL(Cc);let n=pa(Rs.h,Cc.h,t),s=pa(Rs.s,Cc.s,t),r=pa(Rs.l,Cc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new pe;pe.NAMES=Hm;var yv=0,ln=class extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yv++}),this.uuid=mi(),this.name="",this.type="Material",this.blending=nr,this.side=Un,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jc,this.blendDst=$c,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tr,this.stencilZFail=tr,this.stencilZPass=tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==nr&&(n.blending=this.blending),this.side!==Un&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==jc&&(n.blendSrc=this.blendSrc),this.blendDst!==$c&&(n.blendDst=this.blendDst),this.blendEquation!==Is&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ir&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==tr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==tr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==tr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},zt=class extends ln{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=Tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},es=Mv();function Mv(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function bv(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Ze(i,-65504,65504),es.floatView[0]=i;let e=es.uint32View[0],t=e>>23&511;return es.baseTable[t]+((e&8388607)>>es.shiftTable[t])}function Sv(i){let e=i>>10;return es.uint32View[0]=es.mantissaTable[es.offsetTable[e]+(i&1023)]+es.exponentTable[e],es.floatView[0]}var _a=class{static toHalfFloat(e){return bv(e)}static fromHalfFloat(e){return Sv(e)}},kt=new L,Ic=new Le,Tv=0,At=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Qc,this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ic.fromBufferAttribute(this,t),Ic.applyMatrix3(e),this.setXY(t,Ic.x,Ic.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=fi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fi(t,this.array)),t}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fi(t,this.array)),t}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fi(t,this.array)),t}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array),r=dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Qc&&(e.usage=this.usage),e}};var ya=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ma=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ze=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}},wv=0,Zn=new Ie,Tu=new pt,eo=new L,Nn=new Fn,ra=new Fn,Kt=new L,rt=class i extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wv++}),this.uuid=mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ud(e)?Ma:ya)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Zn.makeRotationFromQuaternion(e),this.applyMatrix4(Zn),this}rotateX(e){return Zn.makeRotationX(e),this.applyMatrix4(Zn),this}rotateY(e){return Zn.makeRotationY(e),this.applyMatrix4(Zn),this}rotateZ(e){return Zn.makeRotationZ(e),this.applyMatrix4(Zn),this}translate(e,t,n){return Zn.makeTranslation(e,t,n),this.applyMatrix4(Zn),this}scale(e,t,n){return Zn.makeScale(e,t,n),this.applyMatrix4(Zn),this}lookAt(e){return Tu.lookAt(e),Tu.updateMatrix(),this.applyMatrix4(Tu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(eo).negate(),this.translate(eo.x,eo.y,eo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ze(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ra.setFromBufferAttribute(a),this.morphTargetsRelative?(Kt.addVectors(Nn.min,ra.min),Nn.expandByPoint(Kt),Kt.addVectors(Nn.max,ra.max),Nn.expandByPoint(Kt)):(Nn.expandByPoint(ra.min),Nn.expandByPoint(ra.max))}Nn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Kt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Kt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Kt.fromBufferAttribute(a,c),l&&(eo.fromBufferAttribute(e,c),Kt.add(eo)),s=Math.max(s,n.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new L,l[R]=new L;let c=new L,u=new L,h=new L,d=new Le,f=new Le,m=new Le,v=new L,g=new L;function p(R,_,b){c.fromBufferAttribute(n,R),u.fromBufferAttribute(n,_),h.fromBufferAttribute(n,b),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,_),m.fromBufferAttribute(r,b),u.sub(c),h.sub(c),f.sub(d),m.sub(d);let C=1/(f.x*m.y-m.x*f.y);isFinite(C)&&(v.copy(u).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(C),g.copy(h).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(C),a[R].add(v),a[_].add(v),a[b].add(v),l[R].add(g),l[_].add(g),l[b].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let R=0,_=x.length;R<_;++R){let b=x[R],C=b.start,D=b.count;for(let U=C,O=C+D;U<O;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let M=new L,y=new L,w=new L,S=new L;function A(R){w.fromBufferAttribute(s,R),S.copy(w);let _=a[R];M.copy(_),M.sub(w.multiplyScalar(w.dot(_))).normalize(),y.crossVectors(S,_);let C=y.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,C)}for(let R=0,_=x.length;R<_;++R){let b=x[R],C=b.start,D=b.count;for(let U=C,O=C+D;U<O;U+=3)A(e.getX(U+0)),A(e.getX(U+1)),A(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,u=new L,h=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),v=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,m=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*u;for(let p=0;p<u;p++)d[m++]=c[f++]}return new At(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ep=new Ie,Qs=new ar,Pc=new wn,Rp=new L,Lc=new L,Dc=new L,Nc=new L,wu=new L,Uc=new L,Cp=new L,Fc=new L,Ge=class extends pt{constructor(e=new rt,t=new zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Uc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(wu.fromBufferAttribute(h,e),o?Uc.addScaledVector(wu,u):Uc.addScaledVector(wu.sub(t),u))}t.add(Uc)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pc.copy(n.boundingSphere),Pc.applyMatrix4(r),Qs.copy(e.ray).recast(e.near),!(Pc.containsPoint(Qs.origin)===!1&&(Qs.intersectSphere(Pc,Rp)===null||Qs.origin.distanceToSquared(Rp)>(e.far-e.near)**2))&&(Ep.copy(r).invert(),Qs.copy(e.ray).applyMatrix4(Ep),!(n.boundingBox!==null&&Qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=d.length;m<v;m++){let g=d[m],p=o[g.materialIndex],x=Math.max(g.start,f.start),M=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=x,w=M;y<w;y+=3){let S=a.getX(y),A=a.getX(y+1),R=a.getX(y+2);s=Oc(this,p,e,n,c,u,h,S,A,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){let x=a.getX(g),M=a.getX(g+1),y=a.getX(g+2);s=Oc(this,o,e,n,c,u,h,x,M,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=d.length;m<v;m++){let g=d[m],p=o[g.materialIndex],x=Math.max(g.start,f.start),M=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=x,w=M;y<w;y+=3){let S=y,A=y+1,R=y+2;s=Oc(this,p,e,n,c,u,h,S,A,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){let x=g,M=g+1,y=g+2;s=Oc(this,o,e,n,c,u,h,x,M,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Av(i,e,t,n,s,r,o,a){let l;if(e.side===Bt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Un,a),l===null)return null;Fc.copy(a),Fc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Fc);return c<t.near||c>t.far?null:{distance:c,point:Fc.clone(),object:i}}function Oc(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Lc),i.getVertexPosition(l,Dc),i.getVertexPosition(c,Nc);let u=Av(i,e,t,n,Lc,Dc,Nc,Cp);if(u){let h=new L;Qi.getBarycoord(Cp,Lc,Dc,Nc,h),s&&(u.uv=Qi.getInterpolatedAttribute(s,a,l,c,h,new Le)),r&&(u.uv1=Qi.getInterpolatedAttribute(r,a,l,c,h,new Le)),o&&(u.normal=Qi.getInterpolatedAttribute(o,a,l,c,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new L,materialIndex:0};Qi.getNormal(Lc,Dc,Nc,d.normal),u.face=d,u.barycoord=h}return u}var jn=class i extends rt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ze(c,3)),this.setAttribute("normal",new ze(u,3)),this.setAttribute("uv",new ze(h,2));function m(v,g,p,x,M,y,w,S,A,R,_){let b=y/A,C=w/R,D=y/2,U=w/2,O=S/2,G=A+1,k=R+1,Z=0,V=0,ne=new L;for(let le=0;le<k;le++){let ye=le*C-U;for(let He=0;He<G;He++){let ot=He*b-D;ne[v]=ot*x,ne[g]=ye*M,ne[p]=O,c.push(ne.x,ne.y,ne.z),ne[v]=0,ne[g]=0,ne[p]=S>0?1:-1,u.push(ne.x,ne.y,ne.z),h.push(He/A),h.push(1-le/R),Z+=1}}for(let le=0;le<R;le++)for(let ye=0;ye<A;ye++){let He=d+ye+G*le,ot=d+ye+G*(le+1),ut=d+(ye+1)+G*(le+1),it=d+(ye+1)+G*le;l.push(He,ot,it),l.push(ot,ut,it),V+=6}a.addGroup(f,V,_),f+=V,d+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function _r(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function hn(i){let e={};for(let t=0;t<i.length;t++){let n=_r(i[t]);for(let s in n)e[s]=n[s]}return e}function Ev(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function dd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var ch={clone:_r,merge:hn},Rv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ke=class extends ln{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rv,this.fragmentShader=Cv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_r(e.uniforms),this.uniformsGroups=Ev(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ba=class extends pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Cs=new L,Ip=new Le,Pp=new Le,ct=class extends ba{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=or*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return or*2*Math.atan(Math.tan(fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cs.x,Cs.y).multiplyScalar(-e/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cs.x,Cs.y).multiplyScalar(-e/Cs.z)}getViewSize(e,t){return this.getViewBounds(e,Ip,Pp),t.subVectors(Pp,Ip)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},to=-90,no=1,il=class extends pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ct(to,no,e,t);s.layers=this.layers,this.add(s);let r=new ct(to,no,e,t);r.layers=this.layers,this.add(r);let o=new ct(to,no,e,t);o.layers=this.layers,this.add(o);let a=new ct(to,no,e,t);a.layers=this.layers,this.add(a);let l=new ct(to,no,e,t);l.layers=this.layers,this.add(l);let c=new ct(to,no,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ga)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Sa=class extends Jt{constructor(e=[],t=mr,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},sl=class extends nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Sa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jn(5,5,5),r=new Ke({name:"CubemapFromEquirect",uniforms:_r(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bt,blending:us});r.uniforms.tEquirect.value=t;let o=new Ge(s,r),a=t.minFilter;return t.minFilter===Bn&&(t.minFilter=Lt),new il(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Ft=class extends pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Iv={type:"move"},go=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Iv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},is=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new pe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var sn=class extends pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},cr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Qc,this.updateRanges=[],this.version=0,this.uuid=mi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},pn=new L,Ps=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=fi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=fi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=fi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=fi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=fi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array),r=dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new At(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},vo=class extends ln{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},io,oa=new L,so=new L,ro=new L,oo=new Le,aa=new Le,Gm=new Ie,Bc=new L,ca=new L,kc=new L,Lp=new Le,Au=new Le,Dp=new Le,Ta=class extends pt{constructor(e=new vo){if(super(),this.isSprite=!0,this.type="Sprite",io===void 0){io=new rt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new cr(t,5);io.setIndex([0,1,2,0,2,3]),io.setAttribute("position",new Ps(n,3,0,!1)),io.setAttribute("uv",new Ps(n,2,3,!1))}this.geometry=io,this.material=e,this.center=new Le(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),so.setFromMatrixScale(this.matrixWorld),Gm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ro.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&so.multiplyScalar(-ro.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;zc(Bc.set(-.5,-.5,0),ro,o,so,s,r),zc(ca.set(.5,-.5,0),ro,o,so,s,r),zc(kc.set(.5,.5,0),ro,o,so,s,r),Lp.set(0,0),Au.set(1,0),Dp.set(1,1);let a=e.ray.intersectTriangle(Bc,ca,kc,!1,oa);if(a===null&&(zc(ca.set(-.5,.5,0),ro,o,so,s,r),Au.set(0,1),a=e.ray.intersectTriangle(Bc,kc,ca,!1,oa),a===null))return;let l=e.ray.origin.distanceTo(oa);l<e.near||l>e.far||t.push({distance:l,point:oa.clone(),uv:Qi.getInterpolation(oa,Bc,ca,kc,Lp,Au,Dp,new Le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function zc(i,e,t,n,s,r){oo.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(aa.x=r*oo.x-s*oo.y,aa.y=s*oo.x+r*oo.y):aa.copy(oo),i.copy(e),i.x+=aa.x,i.y+=aa.y,i.applyMatrix4(Gm)}var Np=new L,Up=new $e,Fp=new $e,Pv=new L,Op=new Ie,Vc=new L,Eu=new wn,Bp=new Ie,Ru=new ar,wa=class extends Ge{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ou,this.bindMatrix=new Ie,this.bindMatrixInverse=new Ie,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Fn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Vc),this.boundingBox.expandByPoint(Vc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new wn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Vc),this.boundingSphere.expandByPoint(Vc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eu.copy(this.boundingSphere),Eu.applyMatrix4(s),e.ray.intersectsSphere(Eu)!==!1&&(Bp.copy(s).invert(),Ru.copy(e.ray).applyMatrix4(Bp),!(this.boundingBox!==null&&Ru.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ru)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new $e,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ou?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Rm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Up.fromBufferAttribute(s.attributes.skinIndex,e),Fp.fromBufferAttribute(s.attributes.skinWeight,e),Np.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Fp.getComponent(r);if(o!==0){let a=Up.getComponent(r);Op.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Pv.copy(Np).applyMatrix4(Op),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},xo=class extends pt{constructor(){super(),this.isBone=!0,this.type="Bone"}},mn=class extends Jt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=en,u=en,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},kp=new Ie,Lv=new Ie,Aa=class i{constructor(e=[],t=[]){this.uuid=mi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ie)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ie;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Lv;kp.multiplyMatrices(a,t[r]),kp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new mn(t,e,e,qt,ei);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new xo),this.bones.push(o),this.boneInverses.push(new Ie().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},gi=class extends At{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ao=new Ie,zp=new Ie,Hc=[],Vp=new Fn,Dv=new Ie,la=new Ge,ha=new wn,gn=class extends Ge{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Dv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ao),Vp.copy(e.boundingBox).applyMatrix4(ao),this.boundingBox.union(Vp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ao),ha.copy(e.boundingSphere).applyMatrix4(ao),this.boundingSphere.union(ha)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(la.geometry=this.geometry,la.material=this.material,la.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ha.copy(this.boundingSphere),ha.applyMatrix4(n),e.ray.intersectsSphere(ha)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ao),zp.multiplyMatrices(n,ao),la.matrixWorld=zp,la.raycast(e,Hc);for(let o=0,a=Hc.length;o<a;o++){let l=Hc[o];l.instanceId=r,l.object=this,t.push(l)}Hc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new gi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new mn(new Float32Array(s*this.count),s,this.count,xr,ei));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Cu=new L,Nv=new L,Uv=new Xe,Kn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Cu.subVectors(n,t).cross(Nv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Cu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Uv.getNormalMatrix(e),s=this.coplanarPoint(Cu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},er=new wn,Fv=new Le(.5,.5),Gc=new L,_o=class{constructor(e=new Kn,t=new Kn,n=new Kn,s=new Kn,r=new Kn,o=new Kn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],m=r[8],v=r[9],g=r[10],p=r[11],x=r[12],M=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-o,f-u,p-m,w-x).normalize(),s[1].setComponents(c+o,f+u,p+m,w+x).normalize(),s[2].setComponents(c+a,f+h,p+v,w+M).normalize(),s[3].setComponents(c-a,f-h,p-v,w-M).normalize(),n)s[4].setComponents(l,d,g,y).normalize(),s[5].setComponents(c-l,f-d,p-g,w-y).normalize();else if(s[4].setComponents(c-l,f-d,p-g,w-y).normalize(),t===pi)s[5].setComponents(c+l,f+d,p+g,w+y).normalize();else if(t===ga)s[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(e){er.center.set(0,0,0);let t=Fv.distanceTo(e.center);return er.radius=.7071067811865476+t,er.applyMatrix4(e.matrixWorld),this.intersectsSphere(er)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Gc.x=s.normal.x>0?e.max.x:e.min.x,Gc.y=s.normal.y>0?e.max.y:e.min.y,Gc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Gc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var yo=class extends ln{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},rl=new L,ol=new L,Hp=new Ie,ua=new ar,Wc=new wn,Iu=new L,Gp=new L,lr=class extends pt{constructor(e=new rt,t=new yo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)rl.fromBufferAttribute(t,s-1),ol.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=rl.distanceTo(ol);e.setAttribute("lineDistance",new ze(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wc.copy(n.boundingSphere),Wc.applyMatrix4(s),Wc.radius+=r,e.ray.intersectsSphere(Wc)===!1)return;Hp.copy(s).invert(),ua.copy(e.ray).applyMatrix4(Hp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let v=f,g=m-1;v<g;v+=c){let p=u.getX(v),x=u.getX(v+1),M=Xc(this,e,ua,l,p,x,v);M&&t.push(M)}if(this.isLineLoop){let v=u.getX(m-1),g=u.getX(f),p=Xc(this,e,ua,l,v,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let v=f,g=m-1;v<g;v+=c){let p=Xc(this,e,ua,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=Xc(this,e,ua,l,m-1,f,m-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Xc(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(rl.fromBufferAttribute(a,s),ol.fromBufferAttribute(a,r),t.distanceSqToSegment(rl,ol,Iu,Gp)>n)return;Iu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Iu);if(!(c<e.near||c>e.far))return{distance:c,point:Gp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Wp=new L,Xp=new L,Ea=class extends lr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Wp.fromBufferAttribute(t,s),Xp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Wp.distanceTo(Xp);e.setAttribute("lineDistance",new ze(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ra=class extends lr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ls=class extends ln{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qp=new Ie,Hu=new ar,qc=new wn,Yc=new L,$n=class extends pt{constructor(e=new rt,t=new Ls){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qc.copy(n.boundingSphere),qc.applyMatrix4(s),qc.radius+=r,e.ray.intersectsSphere(qc)===!1)return;qp.copy(s).invert(),Hu.copy(e.ray).applyMatrix4(qp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,v=f;m<v;m++){let g=c.getX(m);Yc.fromBufferAttribute(h,g),Yp(Yc,g,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let m=d,v=f;m<v;m++)Yc.fromBufferAttribute(h,m),Yp(Yc,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Yp(i,e,t,n,s,r,o){let a=Hu.distanceSqToPoint(i);if(a<t){let l=new L;Hu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var hr=class extends Jt{constructor(e,t,n=Ni,s,r,o,a=en,l=en,c,u=uo,h=1){if(u!==uo&&u!==Ao)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ca=class extends Jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ia=class i extends rt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new L,u=new Le;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ze(o,3)),this.setAttribute("normal",new ze(a,3)),this.setAttribute("uv",new ze(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ss=class i extends rt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],m=0,v=[],g=n/2,p=0;x(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new ze(h,3)),this.setAttribute("normal",new ze(d,3)),this.setAttribute("uv",new ze(f,2));function x(){let y=new L,w=new L,S=0,A=(t-e)/n;for(let R=0;R<=r;R++){let _=[],b=R/r,C=b*(t-e)+e;for(let D=0;D<=s;D++){let U=D/s,O=U*l+a,G=Math.sin(O),k=Math.cos(O);w.x=C*G,w.y=-b*n+g,w.z=C*k,h.push(w.x,w.y,w.z),y.set(G,A,k).normalize(),d.push(y.x,y.y,y.z),f.push(U,1-b),_.push(m++)}v.push(_)}for(let R=0;R<s;R++)for(let _=0;_<r;_++){let b=v[_][R],C=v[_+1][R],D=v[_+1][R+1],U=v[_][R+1];(e>0||_!==0)&&(u.push(b,C,U),S+=3),(t>0||_!==r-1)&&(u.push(C,D,U),S+=3)}c.addGroup(p,S,0),p+=S}function M(y){let w=m,S=new Le,A=new L,R=0,_=y===!0?e:t,b=y===!0?1:-1;for(let D=1;D<=s;D++)h.push(0,g*b,0),d.push(0,b,0),f.push(.5,.5),m++;let C=m;for(let D=0;D<=s;D++){let O=D/s*l+a,G=Math.cos(O),k=Math.sin(O);A.x=_*k,A.y=g*b,A.z=_*G,h.push(A.x,A.y,A.z),d.push(0,b,0),S.x=G*.5+.5,S.y=k*.5*b+.5,f.push(S.x,S.y),m++}for(let D=0;D<s;D++){let U=w+D,O=C+D;y===!0?u.push(O,O+1,U):u.push(O+1,O,U),R+=3}c.addGroup(p,R,y===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Pa=class i extends rt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new ze(r,3)),this.setAttribute("normal",new ze(r.slice(),3)),this.setAttribute("uv",new ze(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let M=new L,y=new L,w=new L;for(let S=0;S<t.length;S+=3)f(t[S+0],M),f(t[S+1],y),f(t[S+2],w),l(M,y,w,x)}function l(x,M,y,w){let S=w+1,A=[];for(let R=0;R<=S;R++){A[R]=[];let _=x.clone().lerp(y,R/S),b=M.clone().lerp(y,R/S),C=S-R;for(let D=0;D<=C;D++)D===0&&R===S?A[R][D]=_:A[R][D]=_.clone().lerp(b,D/C)}for(let R=0;R<S;R++)for(let _=0;_<2*(S-R)-1;_++){let b=Math.floor(_/2);_%2===0?(d(A[R][b+1]),d(A[R+1][b]),d(A[R][b])):(d(A[R][b+1]),d(A[R+1][b+1]),d(A[R+1][b]))}}function c(x){let M=new L;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(x),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function u(){let x=new L;for(let M=0;M<r.length;M+=3){x.x=r[M+0],x.y=r[M+1],x.z=r[M+2];let y=g(x)/2/Math.PI+.5,w=p(x)/Math.PI+.5;o.push(y,1-w)}m(),h()}function h(){for(let x=0;x<o.length;x+=6){let M=o[x+0],y=o[x+2],w=o[x+4],S=Math.max(M,y,w),A=Math.min(M,y,w);S>.9&&A<.1&&(M<.2&&(o[x+0]+=1),y<.2&&(o[x+2]+=1),w<.2&&(o[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,M){let y=x*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function m(){let x=new L,M=new L,y=new L,w=new L,S=new Le,A=new Le,R=new Le;for(let _=0,b=0;_<r.length;_+=9,b+=6){x.set(r[_+0],r[_+1],r[_+2]),M.set(r[_+3],r[_+4],r[_+5]),y.set(r[_+6],r[_+7],r[_+8]),S.set(o[b+0],o[b+1]),A.set(o[b+2],o[b+3]),R.set(o[b+4],o[b+5]),w.copy(x).add(M).add(y).divideScalar(3);let C=g(w);v(S,b+0,x,C),v(A,b+2,M,C),v(R,b+4,y,C)}}function v(x,M,y,w){w<0&&x.x===1&&(o[M]=x.x-1),y.x===0&&y.z===0&&(o[M]=w/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},La=class i extends Pa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var al=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Le:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],o=[],a=new L,l=new Ie;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Ze(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ze(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function fd(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Zc=new L,Pu=new fd,Lu=new fd,Du=new fd,ur=class extends al{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Zc.subVectors(s[0],s[1]).add(s[0]),c=Zc);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Zc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Zc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Pu.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,m,v,g),Lu.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,m,v,g),Du.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,m,v,g)}else this.curveType==="catmullrom"&&(Pu.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Lu.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Du.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Pu.calc(l),Lu.calc(l),Du.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Da=class i extends Pa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ot=class i extends rt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,f=[],m=[],v=[],g=[];for(let p=0;p<u;p++){let x=p*d-o;for(let M=0;M<c;M++){let y=M*h-r;m.push(y,-x,0),v.push(0,0,1),g.push(M/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){let M=x+c*p,y=x+c*(p+1),w=x+1+c*(p+1),S=x+1+c*p;f.push(M,y,S),f.push(y,w,S)}this.setIndex(f),this.setAttribute("position",new ze(m,3)),this.setAttribute("normal",new ze(v,3)),this.setAttribute("uv",new ze(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Vt=class i extends rt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new L,d=new L,f=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){let x=[],M=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){let S=w/t;h.x=-e*Math.cos(s+S*r)*Math.sin(o+M*a),h.y=e*Math.cos(o+M*a),h.z=e*Math.sin(s+S*r)*Math.sin(o+M*a),m.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),g.push(S+y,1-M),x.push(c++)}u.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let M=u[p][x+1],y=u[p][x],w=u[p+1][x],S=u[p+1][x+1];(p!==0||o>0)&&f.push(M,y,S),(p!==n-1||l<Math.PI)&&f.push(y,w,S)}this.setIndex(f),this.setAttribute("position",new ze(m,3)),this.setAttribute("normal",new ze(v,3)),this.setAttribute("uv",new ze(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var dr=class i extends rt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new L,h=new L,d=new L;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){let v=m/s*r,g=f/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(v),h.y=(e+t*Math.cos(g))*Math.sin(v),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){let v=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,x=(s+1)*f+m;o.push(v,g,x),o.push(g,p,x)}this.setIndex(o),this.setAttribute("position",new ze(a,3)),this.setAttribute("normal",new ze(l,3)),this.setAttribute("uv",new ze(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ei=class extends ln{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ah,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},An=class extends Ei{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},rs=class extends ln{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new pe(16777215),this.specular=new pe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ah,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=Tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var cl=class extends ln{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Im,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ll=class extends ln{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Kc(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ov(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Bv(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Zp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function Wm(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var os=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},hl=class extends os{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bu,endingEnd:Bu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ku:r=e,a=2*t-n;break;case zu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ku:o=e,l=2*n-t;break;case zu:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),v=m*m,g=v*m,p=-d*g+2*d*v-d*m,x=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*m+1,M=(-1-f)*g+(1.5+f)*v+.5*m,y=f*g-f*v;for(let w=0;w!==a;++w)r[w]=p*o[u+w]+x*o[c+w]+M*o[l+w]+y*o[h+w];return r}},ul=class extends os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},dl=class extends os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},En=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Kc(t,this.TimeBufferType),this.values=Kc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Kc(e.times,Array),values:Kc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case sr:t=this.InterpolantFactoryMethodDiscrete;break;case rr:t=this.InterpolantFactoryMethodLinear;break;case Jc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sr;case this.InterpolantFactoryMethodLinear:return rr;case this.InterpolantFactoryMethodSmooth:return Jc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Ov(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Jc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let m=0;m!==n;++m){let v=t[h+m];if(v!==t[d+m]||v!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=rr;var as=class extends En{constructor(e,t,n){super(e,t,n)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=sr;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends En{constructor(e,t,n,s){super(e,t,n,s)}};Na.prototype.ValueTypeName="color";var Ri=class extends En{constructor(e,t,n,s){super(e,t,n,s)}};Ri.prototype.ValueTypeName="number";var fl=class extends os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Tn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ci=class extends En{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new fl(this.times,this.values,this.getValueSize(),e)}};Ci.prototype.ValueTypeName="quaternion";Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends En{constructor(e,t,n){super(e,t,n)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=sr;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends En{constructor(e,t,n,s){super(e,t,n,s)}};Ii.prototype.ValueTypeName="vector";var Ua=class{constructor(e="",t=-1,n=[],s=Cm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=mi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(zv(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(En.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=Bv(l);l=Zp(l,1,u),c=Zp(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ri(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,f,m,v){if(f.length!==0){let g=[],p=[];Wm(f,g,p,m),g.length!==0&&v.push(new h(d,g,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let v=0;v<d[m].morphTargets.length;v++)f[d[m].morphTargets[v]]=-1;for(let v in f){let g=[],p=[];for(let x=0;x!==d[m].morphTargets.length;++x){let M=d[m];g.push(M.time),p.push(M.morphTarget===v?1:0)}s.push(new Ri(".morphTargetInfluence["+v+"]",g,p))}l=f.length*o}else{let f=".bones["+t[h].name+"]";n(Ii,f+".position",d,"pos",s),n(Ci,f+".quaternion",d,"rot",s),n(Ii,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function kv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ri;case"vector":case"vector2":case"vector3":case"vector4":return Ii;case"color":return Na;case"quaternion":return Ci;case"bool":case"boolean":return as;case"string":return cs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function zv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=kv(i.type);if(i.times===void 0){let t=[],n=[];Wm(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Ai={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},pl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],m=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Xm=new pl,Pi=class{constructor(e){this.manager=e!==void 0?e:Xm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Pi.DEFAULT_MATERIAL_NAME="__DEFAULT";var $i={},Gu=class extends Error{constructor(e,t){super(e),this.response=t}},Mo=class extends Pi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ai.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if($i[e]!==void 0){$i[e].push({onLoad:t,onProgress:n,onError:s});return}$i[e]=[],$i[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=$i[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,v=0,g=new ReadableStream({start(p){x();function x(){h.read().then(({done:M,value:y})=>{if(M)p.close();else{v+=y.byteLength;let w=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:f});for(let S=0,A=u.length;S<A;S++){let R=u[S];R.onProgress&&R.onProgress(w)}p.enqueue(y),x()}},M=>{p.error(M)})}}});return new Response(g)}else throw new Gu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{Ai.add(`file:${e}`,c);let u=$i[e];delete $i[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=$i[e];if(u===void 0)throw this.manager.itemError(e),c;delete $i[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var co=new WeakMap,ml=class extends Pi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ai.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=co.get(o);h===void 0&&(h=[],co.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=fo("img");function l(){u(),t&&t(this);let h=co.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}co.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),Ai.remove(`image:${e}`);let d=co.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(h)}co.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ai.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Fa=class extends Pi{constructor(e){super(e)}load(e,t,n,s){let r=new Jt,o=new ml(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},fr=class extends pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},On=class extends fr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Nu=new Ie,Kp=new L,Jp=new L,Oa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=vi,this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _o,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Kp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Kp),Jp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jp),t.updateMatrixWorld(),Nu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Nu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Wu=class extends Oa{constructor(){super(new ct(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=or*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},pr=class extends fr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Wu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},jp=new Ie,da=new L,Uu=new L,Xu=class extends Oa{constructor(){super(new ct(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Le(4,2),this._viewportCount=6,this._viewports=[new $e(2,1,1,1),new $e(0,1,1,1),new $e(3,1,1,1),new $e(1,1,1,1),new $e(3,0,1,1),new $e(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),da.setFromMatrixPosition(e.matrixWorld),n.position.copy(da),Uu.copy(n.position),Uu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Uu),n.updateMatrixWorld(),s.makeTranslation(-da.x,-da.y,-da.z),jp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jp,n.coordinateSystem,n.reversedDepth)}},Li=class extends fr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Xu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ls=class extends ba{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},qu=class extends Oa{constructor(){super(new ls(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ht=class extends fr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.shadow=new qu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var hs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ba=class extends rt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Fu=new WeakMap,ka=class extends Pi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ai.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(Fu.has(o)===!0)s&&s(Fu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ai.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Fu.set(l,c),Ai.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ai.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var gl=class extends ct{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var pd="\\[\\]\\.:\\/",Vv=new RegExp("["+pd+"]","g"),md="[^"+pd+"]",Hv="[^"+pd.replace("\\.","")+"]",Gv=/((?:WC+[\/:])*)/.source.replace("WC",md),Wv=/(WCOD+)?/.source.replace("WCOD",Hv),Xv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",md),qv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",md),Yv=new RegExp("^"+Gv+Wv+Xv+qv+"$"),Zv=["material","materials","bones","map"],Yu=class{constructor(e,t,n){let s=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vv,"")}static parseTrackName(e){let t=Yv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Zv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=Yu;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jb=new Float32Array(1);function gd(i,e,t,n){let s=Kv(n);switch(t){case nd:return i*e;case xr:return i*e/s.components*s.byteLength;case Il:return i*e/s.components*s.byteLength;case sd:return i*e*2/s.components*s.byteLength;case Pl:return i*e*2/s.components*s.byteLength;case id:return i*e*3/s.components*s.byteLength;case qt:return i*e*4/s.components*s.byteLength;case Ll:return i*e*4/s.components*s.byteLength;case Ha:case Ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wa:case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Nl:case Fl:return Math.max(i,16)*Math.max(e,8)/4;case Dl:case Ul:return Math.max(i,8)*Math.max(e,8)/2;case Ol:case Bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Hl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ql:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case jl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case $l:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ql:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case eh:case th:case nh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ih:case sh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case rh:case oh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Kv(i){switch(i){case vi:case $u:return{byteLength:1,components:1};case To:case Qu:case vn:return{byteLength:2,components:1};case Rl:case Cl:return{byteLength:2,components:4};case Ni:case El:case ei:return{byteLength:4,components:1};case ed:case td:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function mg(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function jv(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){let m=h[d],v=h[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,h[d]=v)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){let v=h[f];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var $v=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qv=`#ifdef USE_ALPHAHASH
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
#endif`,ex=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ix=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sx=`#ifdef USE_AOMAP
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
#endif`,rx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ox=`#ifdef USE_BATCHING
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
#endif`,ax=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ux=`#ifdef USE_IRIDESCENCE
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
#endif`,dx=`#ifdef USE_BUMPMAP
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
#endif`,fx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,px=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_x=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Mx=`#define PI 3.141592653589793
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
} // validated`,bx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sx=`vec3 transformedNormal = objectNormal;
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
#endif`,Tx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ax=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ex=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ix=`#ifdef USE_ENVMAP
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
#endif`,Px=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lx=`#ifdef USE_ENVMAP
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
#endif`,Dx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nx=`#ifdef USE_ENVMAP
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
#endif`,Ux=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ox=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kx=`#ifdef USE_GRADIENTMAP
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
}`,zx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gx=`uniform bool receiveShadow;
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
#endif`,Wx=`#ifdef USE_ENVMAP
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
#endif`,Xx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kx=`PhysicalMaterial material;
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
#endif`,Jx=`struct PhysicalMaterial {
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
}`,jx=`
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
#endif`,$x=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,e1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,t1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,s1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,o1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,a1=`#if defined( USE_POINTS_UV )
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
#endif`,c1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,l1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,h1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,u1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,d1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f1=`#ifdef USE_MORPHTARGETS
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
#endif`,p1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,g1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,v1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,y1=`#ifdef USE_NORMALMAP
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
#endif`,M1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,b1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,S1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,T1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,w1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,A1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,E1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,C1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,I1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,P1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,L1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,D1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,F1=`float getShadowMask() {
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
}`,O1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B1=`#ifdef USE_SKINNING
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
#endif`,k1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,z1=`#ifdef USE_SKINNING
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
#endif`,V1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,G1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,W1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,X1=`#ifdef USE_TRANSMISSION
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
#endif`,q1=`#ifdef USE_TRANSMISSION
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
#endif`,Y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,j1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$1=`uniform sampler2D t2D;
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
}`,Q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,t_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i_=`#include <common>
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
}`,s_=`#if DEPTH_PACKING == 3200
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
}`,r_=`#define DISTANCE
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
}`,o_=`#define DISTANCE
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
}`,a_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,c_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l_=`uniform float scale;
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
}`,h_=`uniform vec3 diffuse;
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
}`,u_=`#include <common>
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
}`,d_=`uniform vec3 diffuse;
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
}`,f_=`#define LAMBERT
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
}`,p_=`#define LAMBERT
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
}`,m_=`#define MATCAP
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
}`,g_=`#define MATCAP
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
}`,v_=`#define NORMAL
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
}`,x_=`#define NORMAL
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
}`,__=`#define PHONG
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
}`,y_=`#define PHONG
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
}`,M_=`#define STANDARD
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
}`,b_=`#define STANDARD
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
}`,S_=`#define TOON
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
}`,T_=`#define TOON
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
}`,w_=`uniform float size;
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
}`,A_=`uniform vec3 diffuse;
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
}`,E_=`#include <common>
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
}`,R_=`uniform vec3 color;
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
}`,C_=`uniform float rotation;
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
}`,I_=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:$v,alphahash_pars_fragment:Qv,alphamap_fragment:ex,alphamap_pars_fragment:tx,alphatest_fragment:nx,alphatest_pars_fragment:ix,aomap_fragment:sx,aomap_pars_fragment:rx,batching_pars_vertex:ox,batching_vertex:ax,begin_vertex:cx,beginnormal_vertex:lx,bsdfs:hx,iridescence_fragment:ux,bumpmap_pars_fragment:dx,clipping_planes_fragment:fx,clipping_planes_pars_fragment:px,clipping_planes_pars_vertex:mx,clipping_planes_vertex:gx,color_fragment:vx,color_pars_fragment:xx,color_pars_vertex:_x,color_vertex:yx,common:Mx,cube_uv_reflection_fragment:bx,defaultnormal_vertex:Sx,displacementmap_pars_vertex:Tx,displacementmap_vertex:wx,emissivemap_fragment:Ax,emissivemap_pars_fragment:Ex,colorspace_fragment:Rx,colorspace_pars_fragment:Cx,envmap_fragment:Ix,envmap_common_pars_fragment:Px,envmap_pars_fragment:Lx,envmap_pars_vertex:Dx,envmap_physical_pars_fragment:Wx,envmap_vertex:Nx,fog_vertex:Ux,fog_pars_vertex:Fx,fog_fragment:Ox,fog_pars_fragment:Bx,gradientmap_pars_fragment:kx,lightmap_pars_fragment:zx,lights_lambert_fragment:Vx,lights_lambert_pars_fragment:Hx,lights_pars_begin:Gx,lights_toon_fragment:Xx,lights_toon_pars_fragment:qx,lights_phong_fragment:Yx,lights_phong_pars_fragment:Zx,lights_physical_fragment:Kx,lights_physical_pars_fragment:Jx,lights_fragment_begin:jx,lights_fragment_maps:$x,lights_fragment_end:Qx,logdepthbuf_fragment:e1,logdepthbuf_pars_fragment:t1,logdepthbuf_pars_vertex:n1,logdepthbuf_vertex:i1,map_fragment:s1,map_pars_fragment:r1,map_particle_fragment:o1,map_particle_pars_fragment:a1,metalnessmap_fragment:c1,metalnessmap_pars_fragment:l1,morphinstance_vertex:h1,morphcolor_vertex:u1,morphnormal_vertex:d1,morphtarget_pars_vertex:f1,morphtarget_vertex:p1,normal_fragment_begin:m1,normal_fragment_maps:g1,normal_pars_fragment:v1,normal_pars_vertex:x1,normal_vertex:_1,normalmap_pars_fragment:y1,clearcoat_normal_fragment_begin:M1,clearcoat_normal_fragment_maps:b1,clearcoat_pars_fragment:S1,iridescence_pars_fragment:T1,opaque_fragment:w1,packing:A1,premultiplied_alpha_fragment:E1,project_vertex:R1,dithering_fragment:C1,dithering_pars_fragment:I1,roughnessmap_fragment:P1,roughnessmap_pars_fragment:L1,shadowmap_pars_fragment:D1,shadowmap_pars_vertex:N1,shadowmap_vertex:U1,shadowmask_pars_fragment:F1,skinbase_vertex:O1,skinning_pars_vertex:B1,skinning_vertex:k1,skinnormal_vertex:z1,specularmap_fragment:V1,specularmap_pars_fragment:H1,tonemapping_fragment:G1,tonemapping_pars_fragment:W1,transmission_fragment:X1,transmission_pars_fragment:q1,uv_pars_fragment:Y1,uv_pars_vertex:Z1,uv_vertex:K1,worldpos_vertex:J1,background_vert:j1,background_frag:$1,backgroundCube_vert:Q1,backgroundCube_frag:e_,cube_vert:t_,cube_frag:n_,depth_vert:i_,depth_frag:s_,distanceRGBA_vert:r_,distanceRGBA_frag:o_,equirect_vert:a_,equirect_frag:c_,linedashed_vert:l_,linedashed_frag:h_,meshbasic_vert:u_,meshbasic_frag:d_,meshlambert_vert:f_,meshlambert_frag:p_,meshmatcap_vert:m_,meshmatcap_frag:g_,meshnormal_vert:v_,meshnormal_frag:x_,meshphong_vert:__,meshphong_frag:y_,meshphysical_vert:M_,meshphysical_frag:b_,meshtoon_vert:S_,meshtoon_frag:T_,points_vert:w_,points_frag:A_,shadow_vert:E_,shadow_frag:R_,sprite_vert:C_,sprite_frag:I_},he={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Ui={basic:{uniforms:hn([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:hn([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new pe(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:hn([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:hn([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:hn([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new pe(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:hn([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:hn([he.points,he.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:hn([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:hn([he.common,he.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:hn([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:hn([he.sprite,he.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:hn([he.common,he.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:hn([he.lights,he.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Ui.physical={uniforms:hn([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var lh={r:0,b:0,g:0},yr=new Jn,P_=new Ie;function L_(i,e,t,n,s,r,o){let a=new pe(0),l=r===!0?0:1,c,u,h=null,d=0,f=null;function m(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?t:e).get(y)),y}function v(M){let y=!1,w=m(M);w===null?p(a,l):w&&w.isColor&&(p(w,1),y=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(M,y){let w=m(y);w&&(w.isCubeTexture||w.mapping===Va)?(u===void 0&&(u=new Ge(new jn(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:_r(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),yr.copy(y.backgroundRotation),yr.x*=-1,yr.y*=-1,yr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(yr.y*=-1,yr.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(P_.makeRotationFromEuler(yr)),u.material.toneMapped=nt.getTransfer(w.colorSpace)!==ft,(h!==w||d!==w.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=w,d=w.version,f=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new Ge(new Ot(2,2),new Ke({name:"BackgroundMaterial",uniforms:_r(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=nt.getTransfer(w.colorSpace)!==ft,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||d!==w.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=w,d=w.version,f=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,y){M.getRGB(lh,dd(i)),n.buffers.color.setClear(lh.r,lh.g,lh.b,y,o)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:v,addToRenderList:g,dispose:x}}function D_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(b,C,D,U,O){let G=!1,k=h(U,D,C);r!==k&&(r=k,c(r.object)),G=f(b,U,D,O),G&&m(b,U,D,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,y(b,C,D,U),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function h(b,C,D){let U=D.wireframe===!0,O=n[b.id];O===void 0&&(O={},n[b.id]=O);let G=O[C.id];G===void 0&&(G={},O[C.id]=G);let k=G[U];return k===void 0&&(k=d(l()),G[U]=k),k}function d(b){let C=[],D=[],U=[];for(let O=0;O<t;O++)C[O]=0,D[O]=0,U[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:U,object:b,attributes:{},index:null}}function f(b,C,D,U){let O=r.attributes,G=C.attributes,k=0,Z=D.getAttributes();for(let V in Z)if(Z[V].location>=0){let le=O[V],ye=G[V];if(ye===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(ye=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(ye=b.instanceColor)),le===void 0||le.attribute!==ye||ye&&le.data!==ye.data)return!0;k++}return r.attributesNum!==k||r.index!==U}function m(b,C,D,U){let O={},G=C.attributes,k=0,Z=D.getAttributes();for(let V in Z)if(Z[V].location>=0){let le=G[V];le===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(le=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(le=b.instanceColor));let ye={};ye.attribute=le,le&&le.data&&(ye.data=le.data),O[V]=ye,k++}r.attributes=O,r.attributesNum=k,r.index=U}function v(){let b=r.newAttributes;for(let C=0,D=b.length;C<D;C++)b[C]=0}function g(b){p(b,0)}function p(b,C){let D=r.newAttributes,U=r.enabledAttributes,O=r.attributeDivisors;D[b]=1,U[b]===0&&(i.enableVertexAttribArray(b),U[b]=1),O[b]!==C&&(i.vertexAttribDivisor(b,C),O[b]=C)}function x(){let b=r.newAttributes,C=r.enabledAttributes;for(let D=0,U=C.length;D<U;D++)C[D]!==b[D]&&(i.disableVertexAttribArray(D),C[D]=0)}function M(b,C,D,U,O,G,k){k===!0?i.vertexAttribIPointer(b,C,D,O,G):i.vertexAttribPointer(b,C,D,U,O,G)}function y(b,C,D,U){v();let O=U.attributes,G=D.getAttributes(),k=C.defaultAttributeValues;for(let Z in G){let V=G[Z];if(V.location>=0){let ne=O[Z];if(ne===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(ne=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(ne=b.instanceColor)),ne!==void 0){let le=ne.normalized,ye=ne.itemSize,He=e.get(ne);if(He===void 0)continue;let ot=He.buffer,ut=He.type,it=He.bytesPerElement,K=ut===i.INT||ut===i.UNSIGNED_INT||ne.gpuType===El;if(ne.isInterleavedBufferAttribute){let J=ne.data,re=J.stride,Ue=ne.offset;if(J.isInstancedInterleavedBuffer){for(let Ee=0;Ee<V.locationSize;Ee++)p(V.location+Ee,J.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Ee=0;Ee<V.locationSize;Ee++)g(V.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let Ee=0;Ee<V.locationSize;Ee++)M(V.location+Ee,ye/V.locationSize,ut,le,re*it,(Ue+ye/V.locationSize*Ee)*it,K)}else{if(ne.isInstancedBufferAttribute){for(let J=0;J<V.locationSize;J++)p(V.location+J,ne.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let J=0;J<V.locationSize;J++)g(V.location+J);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let J=0;J<V.locationSize;J++)M(V.location+J,ye/V.locationSize,ut,le,ye*it,ye/V.locationSize*J*it,K)}}else if(k!==void 0){let le=k[Z];if(le!==void 0)switch(le.length){case 2:i.vertexAttrib2fv(V.location,le);break;case 3:i.vertexAttrib3fv(V.location,le);break;case 4:i.vertexAttrib4fv(V.location,le);break;default:i.vertexAttrib1fv(V.location,le)}}}}x()}function w(){R();for(let b in n){let C=n[b];for(let D in C){let U=C[D];for(let O in U)u(U[O].object),delete U[O];delete C[D]}delete n[b]}}function S(b){if(n[b.id]===void 0)return;let C=n[b.id];for(let D in C){let U=C[D];for(let O in U)u(U[O].object),delete U[O];delete C[D]}delete n[b.id]}function A(b){for(let C in n){let D=n[C];if(D[b.id]===void 0)continue;let U=D[b.id];for(let O in U)u(U[O].object),delete U[O];delete D[b.id]}}function R(){_(),o=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:_,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function N_(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let m=0;m<h;m++)f+=u[m];t.update(f,n,1)}function l(c,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],u[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let m=0;for(let v=0;v<h;v++)m+=u[v]*d[v];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function U_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==qt&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let R=A===vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==vi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ei&&!R)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:w,maxSamples:S}}function F_(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Kn,a=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let m=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let x=r?0:n,M=x*4,y=p.clippingState||null;l.value=y,y=u(m,d,M,f);for(let w=0;w!==M;++w)y[w]=t[w];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,m){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let p=f+v*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,y=f;M!==v;++M,y+=4)o.copy(h[M]).applyMatrix4(x,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function O_(i){let e=new WeakMap;function t(o,a){return a===bo?o.mapping=mr:a===wl&&(o.mapping=gr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===bo||a===wl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new sl(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Co=4,qm=[.125,.215,.35,.446,.526,.582],Sr=20,vd=new ls,Ym=new pe,xd=null,_d=0,yd=0,Md=!1,br=(1+Math.sqrt(5))/2,Ro=1/br,Zm=[new L(-br,Ro,0),new L(br,Ro,0),new L(-Ro,0,br),new L(Ro,0,br),new L(0,br,-Ro),new L(0,br,Ro),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],B_=new L,Po=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=B_}=r;xd=this._renderer.getRenderTarget(),_d=this._renderer.getActiveCubeFace(),yd=this._renderer.getActiveMipmapLevel(),Md=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(xd,_d,yd),this._renderer.xr.enabled=Md,e.scissorTest=!1,hh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===mr||e.mapping===gr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),xd=this._renderer.getRenderTarget(),_d=this._renderer.getActiveCubeFace(),yd=this._renderer.getActiveMipmapLevel(),Md=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Lt,minFilter:Lt,generateMipmaps:!1,type:vn,format:qt,colorSpace:tn,depthBuffer:!1},s=Km(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Km(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=k_(r)),this._blurMaterial=z_(r,e,t)}return s}_compileMaterial(e){let t=new Ge(this._lodPlanes[0],e);this._renderer.compile(t,vd)}_sceneToCubeUV(e,t,n,s,r){let l=new ct(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Ym),h.toneMapping=ds,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let v=new zt({name:"PMREM.Background",side:Bt,depthWrite:!1,depthTest:!1}),g=new Ge(new jn,v),p=!1,x=e.background;x?x.isColor&&(v.color.copy(x),e.background=null,p=!0):(v.color.copy(Ym),p=!0);for(let M=0;M<6;M++){let y=M%3;y===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[M],r.y,r.z)):y===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[M]));let w=this._cubeSize;hh(s,y*w,M>2?w:0,w,w),h.setRenderTarget(s),p&&h.render(g,l),h.render(e,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===mr||e.mapping===gr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ge(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;hh(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,vd)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Zm[(s-r-1)%Zm.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ge(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Sr-1),v=r/m,g=isFinite(r)?1+Math.floor(u*v):Sr;g>Sr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Sr}`);let p=[],x=0;for(let A=0;A<Sr;++A){let R=A/v,_=Math.exp(-R*R/2);p.push(_),A===0?x+=_:A<g&&(x+=2*_)}for(let A=0;A<p.length;A++)p[A]=p[A]/x;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:M}=this;d.dTheta.value=m,d.mipInt.value=M-n;let y=this._sizeLods[s],w=3*y*(s>M-Co?s-M+Co:0),S=4*(this._cubeSize-y);hh(t,w,S,3*y,2*y),l.setRenderTarget(t),l.render(h,vd)}};function k_(i){let e=[],t=[],n=[],s=i,r=i-Co+1+qm.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Co?l=qm[o-i+Co-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,m=6,v=3,g=2,p=1,x=new Float32Array(v*m*f),M=new Float32Array(g*m*f),y=new Float32Array(p*m*f);for(let S=0;S<f;S++){let A=S%3*2/3-1,R=S>2?0:-1,_=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];x.set(_,v*m*S),M.set(d,g*m*S);let b=[S,S,S,S,S,S];y.set(b,p*m*S)}let w=new rt;w.setAttribute("position",new At(x,v)),w.setAttribute("uv",new At(M,g)),w.setAttribute("faceIndex",new At(y,p)),e.push(w),s>Co&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Km(i,e,t){let n=new nn(i,e,t);return n.texture.mapping=Va,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function hh(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function z_(i,e,t){let n=new Float32Array(Sr),s=new L(0,1,0);return new Ke({name:"SphericalGaussianBlur",defines:{n:Sr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Pd(),fragmentShader:`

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
		`,blending:us,depthTest:!1,depthWrite:!1})}function Jm(){return new Ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pd(),fragmentShader:`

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
		`,blending:us,depthTest:!1,depthWrite:!1})}function jm(){return new Ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:us,depthTest:!1,depthWrite:!1})}function Pd(){return`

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
	`}function V_(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===bo||l===wl,u=l===mr||l===gr;if(c||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Po(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new Po(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function H_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&po("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function G_(i,e,t,n){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(h){let d=[],f=h.index,m=h.attributes.position,v=0;if(f!==null){let x=f.array;v=f.version;for(let M=0,y=x.length;M<y;M+=3){let w=x[M+0],S=x[M+1],A=x[M+2];d.push(w,S,S,A,A,w)}}else if(m!==void 0){let x=m.array;v=m.version;for(let M=0,y=x.length/3-1;M<y;M+=3){let w=M+0,S=M+1,A=M+2;d.push(w,S,S,A,A,w)}}else return;let g=new(ud(d)?Ma:ya)(d,1);g.version=v;let p=r.get(h);p&&e.remove(p),r.set(h,g)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function W_(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*o,m),t.update(f,n,m))}function u(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function h(d,f,m,v){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,m);let p=0;for(let x=0;x<m;x++)p+=f[x]*v[x];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function X_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function q_(i,e,t){let n=new WeakMap,s=new $e;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let _=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],M=0;f===!0&&(M=1),m===!0&&(M=2),v===!0&&(M=3);let y=a.attributes.position.count*M,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*w*4*h),A=new va(S,y,w,h);A.type=ei,A.needsUpdate=!0;let R=M*4;for(let b=0;b<h;b++){let C=g[b],D=p[b],U=x[b],O=y*w*4*b;for(let G=0;G<C.count;G++){let k=G*R;f===!0&&(s.fromBufferAttribute(C,G),S[O+k+0]=s.x,S[O+k+1]=s.y,S[O+k+2]=s.z,S[O+k+3]=0),m===!0&&(s.fromBufferAttribute(D,G),S[O+k+4]=s.x,S[O+k+5]=s.y,S[O+k+6]=s.z,S[O+k+7]=0),v===!0&&(s.fromBufferAttribute(U,G),S[O+k+8]=s.x,S[O+k+9]=s.y,S[O+k+10]=s.z,S[O+k+11]=U.itemSize===4?s.w:1)}}d={count:h,texture:A,size:new Le(y,w)},n.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Y_(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var gg=new Jt,$m=new hr(1,1),vg=new va,xg=new nl,_g=new Sa,Qm=[],eg=[],tg=new Float32Array(16),ng=new Float32Array(9),ig=new Float32Array(4);function Lo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Qm[s];if(r===void 0&&(r=new Float32Array(s),Qm[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function fh(i,e){let t=eg[e];t===void 0&&(t=new Int32Array(e),eg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Z_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function K_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2fv(this.addr,e),Zt(t,e)}}function J_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;i.uniform3fv(this.addr,e),Zt(t,e)}}function j_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4fv(this.addr,e),Zt(t,e)}}function $_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;ig.set(n),i.uniformMatrix2fv(this.addr,!1,ig),Zt(t,n)}}function Q_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;ng.set(n),i.uniformMatrix3fv(this.addr,!1,ng),Zt(t,n)}}function ey(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;tg.set(n),i.uniformMatrix4fv(this.addr,!1,tg),Zt(t,n)}}function ty(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ny(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2iv(this.addr,e),Zt(t,e)}}function iy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3iv(this.addr,e),Zt(t,e)}}function sy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4iv(this.addr,e),Zt(t,e)}}function ry(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function oy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2uiv(this.addr,e),Zt(t,e)}}function ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3uiv(this.addr,e),Zt(t,e)}}function cy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4uiv(this.addr,e),Zt(t,e)}}function ly(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?($m.compareFunction=od,r=$m):r=gg,t.setTexture2D(e||r,s)}function hy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||xg,s)}function uy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||_g,s)}function dy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||vg,s)}function fy(i){switch(i){case 5126:return Z_;case 35664:return K_;case 35665:return J_;case 35666:return j_;case 35674:return $_;case 35675:return Q_;case 35676:return ey;case 5124:case 35670:return ty;case 35667:case 35671:return ny;case 35668:case 35672:return iy;case 35669:case 35673:return sy;case 5125:return ry;case 36294:return oy;case 36295:return ay;case 36296:return cy;case 35678:case 36198:case 36298:case 36306:case 35682:return ly;case 35679:case 36299:case 36307:return hy;case 35680:case 36300:case 36308:case 36293:return uy;case 36289:case 36303:case 36311:case 36292:return dy}}function py(i,e){i.uniform1fv(this.addr,e)}function my(i,e){let t=Lo(e,this.size,2);i.uniform2fv(this.addr,t)}function gy(i,e){let t=Lo(e,this.size,3);i.uniform3fv(this.addr,t)}function vy(i,e){let t=Lo(e,this.size,4);i.uniform4fv(this.addr,t)}function xy(i,e){let t=Lo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function _y(i,e){let t=Lo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function yy(i,e){let t=Lo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function My(i,e){i.uniform1iv(this.addr,e)}function by(i,e){i.uniform2iv(this.addr,e)}function Sy(i,e){i.uniform3iv(this.addr,e)}function Ty(i,e){i.uniform4iv(this.addr,e)}function wy(i,e){i.uniform1uiv(this.addr,e)}function Ay(i,e){i.uniform2uiv(this.addr,e)}function Ey(i,e){i.uniform3uiv(this.addr,e)}function Ry(i,e){i.uniform4uiv(this.addr,e)}function Cy(i,e,t){let n=this.cache,s=e.length,r=fh(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||gg,r[o])}function Iy(i,e,t){let n=this.cache,s=e.length,r=fh(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||xg,r[o])}function Py(i,e,t){let n=this.cache,s=e.length,r=fh(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||_g,r[o])}function Ly(i,e,t){let n=this.cache,s=e.length,r=fh(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||vg,r[o])}function Dy(i){switch(i){case 5126:return py;case 35664:return my;case 35665:return gy;case 35666:return vy;case 35674:return xy;case 35675:return _y;case 35676:return yy;case 5124:case 35670:return My;case 35667:case 35671:return by;case 35668:case 35672:return Sy;case 35669:case 35673:return Ty;case 5125:return wy;case 36294:return Ay;case 36295:return Ey;case 36296:return Ry;case 35678:case 36198:case 36298:case 36306:case 35682:return Cy;case 35679:case 36299:case 36307:return Iy;case 35680:case 36300:case 36308:case 36293:return Py;case 36289:case 36303:case 36311:case 36292:return Ly}}var Sd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=fy(t.type)}},Td=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Dy(t.type)}},wd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},bd=/(\w+)(\])?(\[|\.)?/g;function sg(i,e){i.seq.push(e),i.map[e.id]=e}function Ny(i,e,t){let n=i.name,s=n.length;for(bd.lastIndex=0;;){let r=bd.exec(n),o=bd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){sg(t,c===void 0?new Sd(a,i,e):new Td(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new wd(a),sg(t,h)),t=h}}}var Io=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Ny(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function rg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Uy=37297,Fy=0;function Oy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var og=new Xe;function By(i){nt._getMatrix(og,nt.workingColorSpace,i);let e=`mat3( ${og.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case ma:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ag(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Oy(i.getShaderSource(e),a)}else return r}function ky(i,e){let t=By(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function zy(i,e){let t;switch(e){case Mm:t="Linear";break;case bm:t="Reinhard";break;case Sm:t="Cineon";break;case Tm:t="ACESFilmic";break;case Am:t="AgX";break;case Em:t="Neutral";break;case wm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var uh=new L;function Vy(){nt.getLuminanceCoefficients(uh);let i=uh.x.toFixed(4),e=uh.y.toFixed(4),t=uh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ya).join(`
`)}function Gy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Wy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ya(i){return i!==""}function cg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function lg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Xy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ad(i){return i.replace(Xy,Yy)}var qy=new Map;function Yy(i,e){let t=qe[e];if(t===void 0){let n=qy.get(e);if(n!==void 0)t=qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ad(t)}var Zy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hg(i){return i.replace(Zy,Ky)}function Ky(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ug(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Jy(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===za?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===em?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Di&&(e="SHADOWMAP_TYPE_VSM"),e}function jy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case mr:case gr:e="ENVMAP_TYPE_CUBE";break;case Va:e="ENVMAP_TYPE_CUBE_UV";break}return e}function $y(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case gr:e="ENVMAP_MODE_REFRACTION";break}return e}function Qy(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Tl:e="ENVMAP_BLENDING_MULTIPLY";break;case _m:e="ENVMAP_BLENDING_MIX";break;case ym:e="ENVMAP_BLENDING_ADD";break}return e}function eM(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function tM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Jy(t),c=jy(t),u=$y(t),h=Qy(t),d=eM(t),f=Hy(t),m=Gy(r),v=s.createProgram(),g,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ya).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ya).join(`
`),p.length>0&&(p+=`
`)):(g=[ug(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ya).join(`
`),p=[ug(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ds?"#define TONE_MAPPING":"",t.toneMapping!==ds?qe.tonemapping_pars_fragment:"",t.toneMapping!==ds?zy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,ky("linearToOutputTexel",t.outputColorSpace),Vy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ya).join(`
`)),o=Ad(o),o=cg(o,t),o=lg(o,t),a=Ad(a),a=cg(a,t),a=lg(a,t),o=hg(o),a=hg(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===cd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=x+g+o,y=x+p+a,w=rg(s,s.VERTEX_SHADER,M),S=rg(s,s.FRAGMENT_SHADER,y);s.attachShader(v,w),s.attachShader(v,S),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(C){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(v)||"",U=s.getShaderInfoLog(w)||"",O=s.getShaderInfoLog(S)||"",G=D.trim(),k=U.trim(),Z=O.trim(),V=!0,ne=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,w,S);else{let le=ag(s,w,"vertex"),ye=ag(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+G+`
`+le+`
`+ye)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(k===""||Z==="")&&(ne=!1);ne&&(C.diagnostics={runnable:V,programLog:G,vertexShader:{log:k,prefix:g},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(w),s.deleteShader(S),R=new Io(s,v),_=Wy(s,v)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let _;this.getAttributes=function(){return _===void 0&&A(this),_};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,Uy)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Fy++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=S,this}var nM=0,Ed=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Rd(e),t.set(e,n)),n}},Rd=class{constructor(e){this.id=nM++,this.code=e,this.usedTimes=0}};function iM(i,e,t,n,s,r,o){let a=new xa,l=new Ed,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,b,C,D,U){let O=D.fog,G=U.geometry,k=_.isMeshStandardMaterial?D.environment:null,Z=(_.isMeshStandardMaterial?t:e).get(_.envMap||k),V=Z&&Z.mapping===Va?Z.image.height:null,ne=m[_.type];_.precision!==null&&(f=s.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let le=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ye=le!==void 0?le.length:0,He=0;G.morphAttributes.position!==void 0&&(He=1),G.morphAttributes.normal!==void 0&&(He=2),G.morphAttributes.color!==void 0&&(He=3);let ot,ut,it,K;if(ne){let lt=Ui[ne];ot=lt.vertexShader,ut=lt.fragmentShader}else ot=_.vertexShader,ut=_.fragmentShader,l.update(_),it=l.getVertexShaderID(_),K=l.getFragmentShaderID(_);let J=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),Ue=U.isInstancedMesh===!0,Ee=U.isBatchedMesh===!0,$=!!_.map,De=!!_.matcap,P=!!Z,Re=!!_.aoMap,xe=!!_.lightMap,Se=!!_.bumpMap,ce=!!_.normalMap,Je=!!_.displacementMap,me=!!_.emissiveMap,ke=!!_.metalnessMap,Ct=!!_.roughnessMap,st=_.anisotropy>0,I=_.clearcoat>0,T=_.dispersion>0,z=_.iridescence>0,q=_.sheen>0,Q=_.transmission>0,X=st&&!!_.anisotropyMap,Me=I&&!!_.clearcoatMap,oe=I&&!!_.clearcoatNormalMap,Te=I&&!!_.clearcoatRoughnessMap,Ae=z&&!!_.iridescenceMap,ee=z&&!!_.iridescenceThicknessMap,fe=q&&!!_.sheenColorMap,Oe=q&&!!_.sheenRoughnessMap,Ce=!!_.specularMap,ue=!!_.specularColorMap,Ye=!!_.specularIntensityMap,N=Q&&!!_.transmissionMap,se=Q&&!!_.thicknessMap,ae=!!_.gradientMap,_e=!!_.alphaMap,te=_.alphaTest>0,j=!!_.alphaHash,we=!!_.extensions,We=ds;_.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(We=i.toneMapping);let _t={shaderID:ne,shaderType:_.type,shaderName:_.name,vertexShader:ot,fragmentShader:ut,defines:_.defines,customVertexShaderID:it,customFragmentShaderID:K,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:Ee,batchingColor:Ee&&U._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&U.instanceColor!==null,instancingMorph:Ue&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:tn,alphaToCoverage:!!_.alphaToCoverage,map:$,matcap:De,envMap:P,envMapMode:P&&Z.mapping,envMapCubeUVHeight:V,aoMap:Re,lightMap:xe,bumpMap:Se,normalMap:ce,displacementMap:d&&Je,emissiveMap:me,normalMapObjectSpace:ce&&_.normalMapType===Lm,normalMapTangentSpace:ce&&_.normalMapType===ah,metalnessMap:ke,roughnessMap:Ct,anisotropy:st,anisotropyMap:X,clearcoat:I,clearcoatMap:Me,clearcoatNormalMap:oe,clearcoatRoughnessMap:Te,dispersion:T,iridescence:z,iridescenceMap:Ae,iridescenceThicknessMap:ee,sheen:q,sheenColorMap:fe,sheenRoughnessMap:Oe,specularMap:Ce,specularColorMap:ue,specularIntensityMap:Ye,transmission:Q,transmissionMap:N,thicknessMap:se,gradientMap:ae,opaque:_.transparent===!1&&_.blending===nr&&_.alphaToCoverage===!1,alphaMap:_e,alphaTest:te,alphaHash:j,combine:_.combine,mapUv:$&&v(_.map.channel),aoMapUv:Re&&v(_.aoMap.channel),lightMapUv:xe&&v(_.lightMap.channel),bumpMapUv:Se&&v(_.bumpMap.channel),normalMapUv:ce&&v(_.normalMap.channel),displacementMapUv:Je&&v(_.displacementMap.channel),emissiveMapUv:me&&v(_.emissiveMap.channel),metalnessMapUv:ke&&v(_.metalnessMap.channel),roughnessMapUv:Ct&&v(_.roughnessMap.channel),anisotropyMapUv:X&&v(_.anisotropyMap.channel),clearcoatMapUv:Me&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:oe&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&v(_.sheenRoughnessMap.channel),specularMapUv:Ce&&v(_.specularMap.channel),specularColorMapUv:ue&&v(_.specularColorMap.channel),specularIntensityMapUv:Ye&&v(_.specularIntensityMap.channel),transmissionMapUv:N&&v(_.transmissionMap.channel),thicknessMapUv:se&&v(_.thicknessMap.channel),alphaMapUv:_e&&v(_.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ce||st),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!G.attributes.uv&&($||_e),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:re,skinning:U.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:He,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:We,decodeVideoTexture:$&&_.map.isVideoTexture===!0&&nt.getTransfer(_.map.colorSpace)===ft,decodeVideoTextureEmissive:me&&_.emissiveMap.isVideoTexture===!0&&nt.getTransfer(_.emissiveMap.colorSpace)===ft,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Et,flipSided:_.side===Bt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:we&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&_.extensions.multiDraw===!0||Ee)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return _t.vertexUv1s=c.has(1),_t.vertexUv2s=c.has(2),_t.vertexUv3s=c.has(3),c.clear(),_t}function p(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)b.push(C),b.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(x(b,_),M(b,_),b.push(i.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function x(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapCubeUVHeight),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.morphAttributeCount),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function M(_,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),_.push(a.mask)}function y(_){let b=m[_.type],C;if(b){let D=Ui[b];C=ch.clone(D.uniforms)}else C=_.uniforms;return C}function w(_,b){let C;for(let D=0,U=u.length;D<U;D++){let O=u[D];if(O.cacheKey===b){C=O,++C.usedTimes;break}}return C===void 0&&(C=new tM(i,b,_,r),u.push(C)),C}function S(_){if(--_.usedTimes===0){let b=u.indexOf(_);u[b]=u[u.length-1],u.pop(),_.destroy()}}function A(_){l.remove(_)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:w,releaseProgram:S,releaseShaderCache:A,programs:u,dispose:R}}function sM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function rM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function dg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function fg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,d,f,m,v,g){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:m,renderOrder:h.renderOrder,z:v,group:g},i[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=v,p.group=g),e++,p}function a(h,d,f,m,v,g){let p=o(h,d,f,m,v,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(h,d,f,m,v,g){let p=o(h,d,f,m,v,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,d){t.length>1&&t.sort(h||rM),n.length>1&&n.sort(d||dg),s.length>1&&s.sort(d||dg)}function u(){for(let h=e,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function oM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new fg,i.set(n,[o])):s>=r.length?(o=new fg,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function aM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new pe};break;case"SpotLight":t={position:new L,direction:new L,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":t={color:new pe,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function cM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var lM=0;function hM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function uM(i){let e=new aM,t=cM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new Ie,o=new Ie;function a(c){let u=0,h=0,d=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let f=0,m=0,v=0,g=0,p=0,x=0,M=0,y=0,w=0,S=0,A=0;c.sort(hM);for(let _=0,b=c.length;_<b;_++){let C=c[_],D=C.color,U=C.intensity,O=C.distance,G=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=D.r*U,h+=D.g*U,d+=D.b*U;else if(C.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(C.sh.coefficients[k],U);A++}else if(C.isDirectionalLight){let k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Z=C.shadow,V=t.get(C);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=G,n.directionalShadowMatrix[f]=C.shadow.matrix,x++}n.directional[f]=k,f++}else if(C.isSpotLight){let k=e.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(D).multiplyScalar(U),k.distance=O,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,n.spot[v]=k;let Z=C.shadow;if(C.map&&(n.spotLightMap[w]=C.map,w++,Z.updateMatrices(C),C.castShadow&&S++),n.spotLightMatrix[v]=Z.matrix,C.castShadow){let V=t.get(C);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=G,y++}v++}else if(C.isRectAreaLight){let k=e.get(C);k.color.copy(D).multiplyScalar(U),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=k,g++}else if(C.isPointLight){let k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){let Z=C.shadow,V=t.get(C);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,V.shadowCameraNear=Z.camera.near,V.shadowCameraFar=Z.camera.far,n.pointShadow[m]=V,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=C.shadow.matrix,M++}n.point[m]=k,m++}else if(C.isHemisphereLight){let k=e.get(C);k.skyColor.copy(C.color).multiplyScalar(U),k.groundColor.copy(C.groundColor).multiplyScalar(U),n.hemi[p]=k,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==f||R.pointLength!==m||R.spotLength!==v||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==x||R.numPointShadows!==M||R.numSpotShadows!==y||R.numSpotMaps!==w||R.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+w-S,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,R.directionalLength=f,R.pointLength=m,R.spotLength=v,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=x,R.numPointShadows=M,R.numSpotShadows=y,R.numSpotMaps=w,R.numLightProbes=A,n.version=lM++)}function l(c,u){let h=0,d=0,f=0,m=0,v=0,g=u.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){let M=c[p];if(M.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),h++}else if(M.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(M.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function pg(i){let e=new uM(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function dM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new pg(i),e.set(s,[a])):r>=o.length?(a=new pg(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var fM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pM=`uniform sampler2D shadow_pass;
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
}`;function mM(i,e,t){let n=new _o,s=new Le,r=new Le,o=new $e,a=new cl({depthPacking:Pm}),l=new ll,c={},u=t.maxTextureSize,h={[Un]:Bt,[Bt]:Un,[Et]:Et},d=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:fM,fragmentShader:pM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new rt;m.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ge(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=za;let p=this.type;this.render=function(S,A,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let _=i.getRenderTarget(),b=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),D=i.state;D.setBlending(us),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let U=p!==Di&&this.type===Di,O=p===Di&&this.type!==Di;for(let G=0,k=S.length;G<k;G++){let Z=S[G],V=Z.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let ne=V.getFrameExtents();if(s.multiply(ne),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ne.x),s.x=r.x*ne.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ne.y),s.y=r.y*ne.y,V.mapSize.y=r.y)),V.map===null||U===!0||O===!0){let ye=this.type!==Di?{minFilter:en,magFilter:en}:{};V.map!==null&&V.map.dispose(),V.map=new nn(s.x,s.y,ye),V.map.texture.name=Z.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let le=V.getViewportCount();for(let ye=0;ye<le;ye++){let He=V.getViewport(ye);o.set(r.x*He.x,r.y*He.y,r.x*He.z,r.y*He.w),D.viewport(o),V.updateMatrices(Z,ye),n=V.getFrustum(),y(A,R,V.camera,Z,this.type)}V.isPointLightShadow!==!0&&this.type===Di&&x(V,R),V.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(_,b,C)};function x(S,A){let R=e.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new nn(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(A,null,R,d,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(A,null,R,f,v,null)}function M(S,A,R,_){let b=null,C=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)b=C;else if(b=R.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let D=b.uuid,U=A.uuid,O=c[D];O===void 0&&(O={},c[D]=O);let G=O[U];G===void 0&&(G=b.clone(),O[U]=G,A.addEventListener("dispose",w)),b=G}if(b.visible=A.visible,b.wireframe=A.wireframe,_===Di?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:h[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let D=i.properties.get(b);D.light=R}return b}function y(S,A,R,_,b){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===Di)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);let U=e.update(S),O=S.material;if(Array.isArray(O)){let G=U.groups;for(let k=0,Z=G.length;k<Z;k++){let V=G[k],ne=O[V.materialIndex];if(ne&&ne.visible){let le=M(S,ne,_,b);S.onBeforeShadow(i,S,A,R,U,le,V),i.renderBufferDirect(R,null,U,le,S,V),S.onAfterShadow(i,S,A,R,U,le,V)}}}else if(O.visible){let G=M(S,O,_,b);S.onBeforeShadow(i,S,A,R,U,G,null),i.renderBufferDirect(R,null,U,G,S,null),S.onAfterShadow(i,S,A,R,U,G,null)}}let D=S.children;for(let U=0,O=D.length;U<O;U++)y(D[U],A,R,_,b)}function w(S){S.target.removeEventListener("dispose",w);for(let R in c){let _=c[R],b=S.target.uuid;b in _&&(_[b].dispose(),delete _[b])}}}var gM={[vl]:xl,[_l]:bl,[yl]:Sl,[ir]:Ml,[xl]:vl,[bl]:_l,[Sl]:yl,[Ml]:ir};function vM(i,e){function t(){let N=!1,se=new $e,ae=null,_e=new $e(0,0,0,0);return{setMask:function(te){ae!==te&&!N&&(i.colorMask(te,te,te,te),ae=te)},setLocked:function(te){N=te},setClear:function(te,j,we,We,_t){_t===!0&&(te*=We,j*=We,we*=We),se.set(te,j,we,We),_e.equals(se)===!1&&(i.clearColor(te,j,we,We),_e.copy(se))},reset:function(){N=!1,ae=null,_e.set(-1,0,0,0)}}}function n(){let N=!1,se=!1,ae=null,_e=null,te=null;return{setReversed:function(j){if(se!==j){let we=e.get("EXT_clip_control");j?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),se=j;let We=te;te=null,this.setClear(We)}},getReversed:function(){return se},setTest:function(j){j?J(i.DEPTH_TEST):re(i.DEPTH_TEST)},setMask:function(j){ae!==j&&!N&&(i.depthMask(j),ae=j)},setFunc:function(j){if(se&&(j=gM[j]),_e!==j){switch(j){case vl:i.depthFunc(i.NEVER);break;case xl:i.depthFunc(i.ALWAYS);break;case _l:i.depthFunc(i.LESS);break;case ir:i.depthFunc(i.LEQUAL);break;case yl:i.depthFunc(i.EQUAL);break;case Ml:i.depthFunc(i.GEQUAL);break;case bl:i.depthFunc(i.GREATER);break;case Sl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=j}},setLocked:function(j){N=j},setClear:function(j){te!==j&&(se&&(j=1-j),i.clearDepth(j),te=j)},reset:function(){N=!1,ae=null,_e=null,te=null,se=!1}}}function s(){let N=!1,se=null,ae=null,_e=null,te=null,j=null,we=null,We=null,_t=null;return{setTest:function(lt){N||(lt?J(i.STENCIL_TEST):re(i.STENCIL_TEST))},setMask:function(lt){se!==lt&&!N&&(i.stencilMask(lt),se=lt)},setFunc:function(lt,Xi,Si){(ae!==lt||_e!==Xi||te!==Si)&&(i.stencilFunc(lt,Xi,Si),ae=lt,_e=Xi,te=Si)},setOp:function(lt,Xi,Si){(j!==lt||we!==Xi||We!==Si)&&(i.stencilOp(lt,Xi,Si),j=lt,we=Xi,We=Si)},setLocked:function(lt){N=lt},setClear:function(lt){_t!==lt&&(i.clearStencil(lt),_t=lt)},reset:function(){N=!1,se=null,ae=null,_e=null,te=null,j=null,we=null,We=null,_t=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,f=[],m=null,v=!1,g=null,p=null,x=null,M=null,y=null,w=null,S=null,A=new pe(0,0,0),R=0,_=!1,b=null,C=null,D=null,U=null,O=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Z=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(V)[1]),k=Z>=1):V.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),k=Z>=2);let ne=null,le={},ye=i.getParameter(i.SCISSOR_BOX),He=i.getParameter(i.VIEWPORT),ot=new $e().fromArray(ye),ut=new $e().fromArray(He);function it(N,se,ae,_e){let te=new Uint8Array(4),j=i.createTexture();i.bindTexture(N,j),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let we=0;we<ae;we++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,te):i.texImage2D(se+we,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,te);return j}let K={};K[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(i.DEPTH_TEST),o.setFunc(ir),Se(!1),ce(Zu),J(i.CULL_FACE),Re(us);function J(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function re(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function Ue(N,se){return h[N]!==se?(i.bindFramebuffer(N,se),h[N]=se,N===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=se),N===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=se),!0):!1}function Ee(N,se){let ae=f,_e=!1;if(N){ae=d.get(se),ae===void 0&&(ae=[],d.set(se,ae));let te=N.textures;if(ae.length!==te.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let j=0,we=te.length;j<we;j++)ae[j]=i.COLOR_ATTACHMENT0+j;ae.length=te.length,_e=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,_e=!0);_e&&i.drawBuffers(ae)}function $(N){return m!==N?(i.useProgram(N),m=N,!0):!1}let De={[Is]:i.FUNC_ADD,[nm]:i.FUNC_SUBTRACT,[im]:i.FUNC_REVERSE_SUBTRACT};De[sm]=i.MIN,De[rm]=i.MAX;let P={[om]:i.ZERO,[am]:i.ONE,[cm]:i.SRC_COLOR,[jc]:i.SRC_ALPHA,[pm]:i.SRC_ALPHA_SATURATE,[dm]:i.DST_COLOR,[hm]:i.DST_ALPHA,[lm]:i.ONE_MINUS_SRC_COLOR,[$c]:i.ONE_MINUS_SRC_ALPHA,[fm]:i.ONE_MINUS_DST_COLOR,[um]:i.ONE_MINUS_DST_ALPHA,[mm]:i.CONSTANT_COLOR,[gm]:i.ONE_MINUS_CONSTANT_COLOR,[vm]:i.CONSTANT_ALPHA,[xm]:i.ONE_MINUS_CONSTANT_ALPHA};function Re(N,se,ae,_e,te,j,we,We,_t,lt){if(N===us){v===!0&&(re(i.BLEND),v=!1);return}if(v===!1&&(J(i.BLEND),v=!0),N!==tm){if(N!==g||lt!==_){if((p!==Is||y!==Is)&&(i.blendEquation(i.FUNC_ADD),p=Is,y=Is),lt)switch(N){case nr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qn:i.blendFunc(i.ONE,i.ONE);break;case Ku:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ju:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ku:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ju:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}x=null,M=null,w=null,S=null,A.set(0,0,0),R=0,g=N,_=lt}return}te=te||se,j=j||ae,we=we||_e,(se!==p||te!==y)&&(i.blendEquationSeparate(De[se],De[te]),p=se,y=te),(ae!==x||_e!==M||j!==w||we!==S)&&(i.blendFuncSeparate(P[ae],P[_e],P[j],P[we]),x=ae,M=_e,w=j,S=we),(We.equals(A)===!1||_t!==R)&&(i.blendColor(We.r,We.g,We.b,_t),A.copy(We),R=_t),g=N,_=!1}function xe(N,se){N.side===Et?re(i.CULL_FACE):J(i.CULL_FACE);let ae=N.side===Bt;se&&(ae=!ae),Se(ae),N.blending===nr&&N.transparent===!1?Re(us):Re(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let _e=N.stencilWrite;a.setTest(_e),_e&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),me(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):re(i.SAMPLE_ALPHA_TO_COVERAGE)}function Se(N){b!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),b=N)}function ce(N){N!==$p?(J(i.CULL_FACE),N!==C&&(N===Zu?i.cullFace(i.BACK):N===Qp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):re(i.CULL_FACE),C=N}function Je(N){N!==D&&(k&&i.lineWidth(N),D=N)}function me(N,se,ae){N?(J(i.POLYGON_OFFSET_FILL),(U!==se||O!==ae)&&(i.polygonOffset(se,ae),U=se,O=ae)):re(i.POLYGON_OFFSET_FILL)}function ke(N){N?J(i.SCISSOR_TEST):re(i.SCISSOR_TEST)}function Ct(N){N===void 0&&(N=i.TEXTURE0+G-1),ne!==N&&(i.activeTexture(N),ne=N)}function st(N,se,ae){ae===void 0&&(ne===null?ae=i.TEXTURE0+G-1:ae=ne);let _e=le[ae];_e===void 0&&(_e={type:void 0,texture:void 0},le[ae]=_e),(_e.type!==N||_e.texture!==se)&&(ne!==ae&&(i.activeTexture(ae),ne=ae),i.bindTexture(N,se||K[N]),_e.type=N,_e.texture=se)}function I(){let N=le[ne];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function q(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Me(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function oe(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Te(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ae(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ee(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function fe(N){ot.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),ot.copy(N))}function Oe(N){ut.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),ut.copy(N))}function Ce(N,se){let ae=c.get(se);ae===void 0&&(ae=new WeakMap,c.set(se,ae));let _e=ae.get(N);_e===void 0&&(_e=i.getUniformBlockIndex(se,N.name),ae.set(N,_e))}function ue(N,se){let _e=c.get(se).get(N);l.get(se)!==_e&&(i.uniformBlockBinding(se,_e,N.__bindingPointIndex),l.set(se,_e))}function Ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ne=null,le={},h={},d=new WeakMap,f=[],m=null,v=!1,g=null,p=null,x=null,M=null,y=null,w=null,S=null,A=new pe(0,0,0),R=0,_=!1,b=null,C=null,D=null,U=null,O=null,ot.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:re,bindFramebuffer:Ue,drawBuffers:Ee,useProgram:$,setBlending:Re,setMaterial:xe,setFlipSided:Se,setCullFace:ce,setLineWidth:Je,setPolygonOffset:me,setScissorTest:ke,activeTexture:Ct,bindTexture:st,unbindTexture:I,compressedTexImage2D:T,compressedTexImage3D:z,texImage2D:Ae,texImage3D:ee,updateUBOMapping:Ce,uniformBlockBinding:ue,texStorage2D:oe,texStorage3D:Te,texSubImage2D:q,texSubImage3D:Q,compressedTexSubImage2D:X,compressedTexSubImage3D:Me,scissor:fe,viewport:Oe,reset:Ye}}function xM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Le,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,T){return f?new OffscreenCanvas(I,T):fo("canvas")}function v(I,T,z){let q=1,Q=st(I);if((Q.width>z||Q.height>z)&&(q=z/Math.max(Q.width,Q.height)),q<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let X=Math.floor(q*Q.width),Me=Math.floor(q*Q.height);h===void 0&&(h=m(X,Me));let oe=T?m(X,Me):h;return oe.width=X,oe.height=Me,oe.getContext("2d").drawImage(I,0,0,X,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+X+"x"+Me+")."),oe}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function x(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,T,z,q,Q=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let X=T;if(T===i.RED&&(z===i.FLOAT&&(X=i.R32F),z===i.HALF_FLOAT&&(X=i.R16F),z===i.UNSIGNED_BYTE&&(X=i.R8)),T===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(X=i.R8UI),z===i.UNSIGNED_SHORT&&(X=i.R16UI),z===i.UNSIGNED_INT&&(X=i.R32UI),z===i.BYTE&&(X=i.R8I),z===i.SHORT&&(X=i.R16I),z===i.INT&&(X=i.R32I)),T===i.RG&&(z===i.FLOAT&&(X=i.RG32F),z===i.HALF_FLOAT&&(X=i.RG16F),z===i.UNSIGNED_BYTE&&(X=i.RG8)),T===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(X=i.RG8UI),z===i.UNSIGNED_SHORT&&(X=i.RG16UI),z===i.UNSIGNED_INT&&(X=i.RG32UI),z===i.BYTE&&(X=i.RG8I),z===i.SHORT&&(X=i.RG16I),z===i.INT&&(X=i.RG32I)),T===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(X=i.RGB8UI),z===i.UNSIGNED_SHORT&&(X=i.RGB16UI),z===i.UNSIGNED_INT&&(X=i.RGB32UI),z===i.BYTE&&(X=i.RGB8I),z===i.SHORT&&(X=i.RGB16I),z===i.INT&&(X=i.RGB32I)),T===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),z===i.UNSIGNED_INT&&(X=i.RGBA32UI),z===i.BYTE&&(X=i.RGBA8I),z===i.SHORT&&(X=i.RGBA16I),z===i.INT&&(X=i.RGBA32I)),T===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),T===i.RGBA){let Me=Q?ma:nt.getTransfer(q);z===i.FLOAT&&(X=i.RGBA32F),z===i.HALF_FLOAT&&(X=i.RGBA16F),z===i.UNSIGNED_BYTE&&(X=Me===ft?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function y(I,T){let z;return I?T===null||T===Ni||T===wo?z=i.DEPTH24_STENCIL8:T===ei?z=i.DEPTH32F_STENCIL8:T===To&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ni||T===wo?z=i.DEPTH_COMPONENT24:T===ei?z=i.DEPTH_COMPONENT32F:T===To&&(z=i.DEPTH_COMPONENT16),z}function w(I,T){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==en&&I.minFilter!==Lt?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function S(I){let T=I.target;T.removeEventListener("dispose",S),R(T),T.isVideoTexture&&u.delete(T)}function A(I){let T=I.target;T.removeEventListener("dispose",A),b(T)}function R(I){let T=n.get(I);if(T.__webglInit===void 0)return;let z=I.source,q=d.get(z);if(q){let Q=q[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&_(I),Object.keys(q).length===0&&d.delete(z)}n.remove(I)}function _(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let z=I.source,q=d.get(z);delete q[T.__cacheKey],o.memory.textures--}function b(I){let T=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(T.__webglFramebuffer[q]))for(let Q=0;Q<T.__webglFramebuffer[q].length;Q++)i.deleteFramebuffer(T.__webglFramebuffer[q][Q]);else i.deleteFramebuffer(T.__webglFramebuffer[q]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[q])}else{if(Array.isArray(T.__webglFramebuffer))for(let q=0;q<T.__webglFramebuffer.length;q++)i.deleteFramebuffer(T.__webglFramebuffer[q]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let q=0;q<T.__webglColorRenderbuffer.length;q++)T.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[q]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let z=I.textures;for(let q=0,Q=z.length;q<Q;q++){let X=n.get(z[q]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),o.memory.textures--),n.remove(z[q])}n.remove(I)}let C=0;function D(){C=0}function U(){let I=C;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),C+=1,I}function O(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function G(I,T){let z=n.get(I);if(I.isVideoTexture&&ke(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&z.__version!==I.version){let q=I.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(z,I,T);return}}else I.isExternalTexture&&(z.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+T)}function k(I,T){let z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){K(z,I,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+T)}function Z(I,T){let z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){K(z,I,T);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+T)}function V(I,T){let z=n.get(I);if(I.version>0&&z.__version!==I.version){J(z,I,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+T)}let ne={[Sn]:i.REPEAT,[wi]:i.CLAMP_TO_EDGE,[ho]:i.MIRRORED_REPEAT},le={[en]:i.NEAREST,[Al]:i.NEAREST_MIPMAP_NEAREST,[vr]:i.NEAREST_MIPMAP_LINEAR,[Lt]:i.LINEAR,[So]:i.LINEAR_MIPMAP_NEAREST,[Bn]:i.LINEAR_MIPMAP_LINEAR},ye={[Dm]:i.NEVER,[km]:i.ALWAYS,[Nm]:i.LESS,[od]:i.LEQUAL,[Um]:i.EQUAL,[Bm]:i.GEQUAL,[Fm]:i.GREATER,[Om]:i.NOTEQUAL};function He(I,T){if(T.type===ei&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Lt||T.magFilter===So||T.magFilter===vr||T.magFilter===Bn||T.minFilter===Lt||T.minFilter===So||T.minFilter===vr||T.minFilter===Bn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,ne[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,ne[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,ne[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,le[T.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,le[T.minFilter]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ye[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===en||T.minFilter!==vr&&T.minFilter!==Bn||T.type===ei&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ot(I,T){let z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",S));let q=T.source,Q=d.get(q);Q===void 0&&(Q={},d.set(q,Q));let X=O(T);if(X!==I.__cacheKey){Q[X]===void 0&&(Q[X]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),Q[X].usedTimes++;let Me=Q[I.__cacheKey];Me!==void 0&&(Q[I.__cacheKey].usedTimes--,Me.usedTimes===0&&_(T)),I.__cacheKey=X,I.__webglTexture=Q[X].texture}return z}function ut(I,T,z){return Math.floor(Math.floor(I/z)/T)}function it(I,T,z,q){let X=I.updateRanges;if(X.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,z,q,T.data);else{X.sort((ee,fe)=>ee.start-fe.start);let Me=0;for(let ee=1;ee<X.length;ee++){let fe=X[Me],Oe=X[ee],Ce=fe.start+fe.count,ue=ut(Oe.start,T.width,4),Ye=ut(fe.start,T.width,4);Oe.start<=Ce+1&&ue===Ye&&ut(Oe.start+Oe.count-1,T.width,4)===ue?fe.count=Math.max(fe.count,Oe.start+Oe.count-fe.start):(++Me,X[Me]=Oe)}X.length=Me+1;let oe=i.getParameter(i.UNPACK_ROW_LENGTH),Te=i.getParameter(i.UNPACK_SKIP_PIXELS),Ae=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let ee=0,fe=X.length;ee<fe;ee++){let Oe=X[ee],Ce=Math.floor(Oe.start/4),ue=Math.ceil(Oe.count/4),Ye=Ce%T.width,N=Math.floor(Ce/T.width),se=ue,ae=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ye),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),t.texSubImage2D(i.TEXTURE_2D,0,Ye,N,se,ae,z,q,T.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,oe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function K(I,T,z){let q=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(q=i.TEXTURE_3D);let Q=ot(I,T),X=T.source;t.bindTexture(q,I.__webglTexture,i.TEXTURE0+z);let Me=n.get(X);if(X.version!==Me.__version||Q===!0){t.activeTexture(i.TEXTURE0+z);let oe=nt.getPrimaries(nt.workingColorSpace),Te=T.colorSpace===fs?null:nt.getPrimaries(T.colorSpace),Ae=T.colorSpace===fs||oe===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let ee=v(T.image,!1,s.maxTextureSize);ee=Ct(T,ee);let fe=r.convert(T.format,T.colorSpace),Oe=r.convert(T.type),Ce=M(T.internalFormat,fe,Oe,T.colorSpace,T.isVideoTexture);He(q,T);let ue,Ye=T.mipmaps,N=T.isVideoTexture!==!0,se=Me.__version===void 0||Q===!0,ae=X.dataReady,_e=w(T,ee);if(T.isDepthTexture)Ce=y(T.format===Ao,T.type),se&&(N?t.texStorage2D(i.TEXTURE_2D,1,Ce,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,Ce,ee.width,ee.height,0,fe,Oe,null));else if(T.isDataTexture)if(Ye.length>0){N&&se&&t.texStorage2D(i.TEXTURE_2D,_e,Ce,Ye[0].width,Ye[0].height);for(let te=0,j=Ye.length;te<j;te++)ue=Ye[te],N?ae&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,ue.width,ue.height,fe,Oe,ue.data):t.texImage2D(i.TEXTURE_2D,te,Ce,ue.width,ue.height,0,fe,Oe,ue.data);T.generateMipmaps=!1}else N?(se&&t.texStorage2D(i.TEXTURE_2D,_e,Ce,ee.width,ee.height),ae&&it(T,ee,fe,Oe)):t.texImage2D(i.TEXTURE_2D,0,Ce,ee.width,ee.height,0,fe,Oe,ee.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){N&&se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,Ce,Ye[0].width,Ye[0].height,ee.depth);for(let te=0,j=Ye.length;te<j;te++)if(ue=Ye[te],T.format!==qt)if(fe!==null)if(N){if(ae)if(T.layerUpdates.size>0){let we=gd(ue.width,ue.height,T.format,T.type);for(let We of T.layerUpdates){let _t=ue.data.subarray(We*we/ue.data.BYTES_PER_ELEMENT,(We+1)*we/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,We,ue.width,ue.height,1,fe,_t)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,ue.width,ue.height,ee.depth,fe,ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,Ce,ue.width,ue.height,ee.depth,0,ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,ue.width,ue.height,ee.depth,fe,Oe,ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,Ce,ue.width,ue.height,ee.depth,0,fe,Oe,ue.data)}else{N&&se&&t.texStorage2D(i.TEXTURE_2D,_e,Ce,Ye[0].width,Ye[0].height);for(let te=0,j=Ye.length;te<j;te++)ue=Ye[te],T.format!==qt?fe!==null?N?ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,ue.width,ue.height,fe,ue.data):t.compressedTexImage2D(i.TEXTURE_2D,te,Ce,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?ae&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,ue.width,ue.height,fe,Oe,ue.data):t.texImage2D(i.TEXTURE_2D,te,Ce,ue.width,ue.height,0,fe,Oe,ue.data)}else if(T.isDataArrayTexture)if(N){if(se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,Ce,ee.width,ee.height,ee.depth),ae)if(T.layerUpdates.size>0){let te=gd(ee.width,ee.height,T.format,T.type);for(let j of T.layerUpdates){let we=ee.data.subarray(j*te/ee.data.BYTES_PER_ELEMENT,(j+1)*te/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,ee.width,ee.height,1,fe,Oe,we)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,fe,Oe,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ce,ee.width,ee.height,ee.depth,0,fe,Oe,ee.data);else if(T.isData3DTexture)N?(se&&t.texStorage3D(i.TEXTURE_3D,_e,Ce,ee.width,ee.height,ee.depth),ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,fe,Oe,ee.data)):t.texImage3D(i.TEXTURE_3D,0,Ce,ee.width,ee.height,ee.depth,0,fe,Oe,ee.data);else if(T.isFramebufferTexture){if(se)if(N)t.texStorage2D(i.TEXTURE_2D,_e,Ce,ee.width,ee.height);else{let te=ee.width,j=ee.height;for(let we=0;we<_e;we++)t.texImage2D(i.TEXTURE_2D,we,Ce,te,j,0,fe,Oe,null),te>>=1,j>>=1}}else if(Ye.length>0){if(N&&se){let te=st(Ye[0]);t.texStorage2D(i.TEXTURE_2D,_e,Ce,te.width,te.height)}for(let te=0,j=Ye.length;te<j;te++)ue=Ye[te],N?ae&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,fe,Oe,ue):t.texImage2D(i.TEXTURE_2D,te,Ce,fe,Oe,ue);T.generateMipmaps=!1}else if(N){if(se){let te=st(ee);t.texStorage2D(i.TEXTURE_2D,_e,Ce,te.width,te.height)}ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,Oe,ee)}else t.texImage2D(i.TEXTURE_2D,0,Ce,fe,Oe,ee);g(T)&&p(q),Me.__version=X.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function J(I,T,z){if(T.image.length!==6)return;let q=ot(I,T),Q=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+z);let X=n.get(Q);if(Q.version!==X.__version||q===!0){t.activeTexture(i.TEXTURE0+z);let Me=nt.getPrimaries(nt.workingColorSpace),oe=T.colorSpace===fs?null:nt.getPrimaries(T.colorSpace),Te=T.colorSpace===fs||Me===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let Ae=T.isCompressedTexture||T.image[0].isCompressedTexture,ee=T.image[0]&&T.image[0].isDataTexture,fe=[];for(let j=0;j<6;j++)!Ae&&!ee?fe[j]=v(T.image[j],!0,s.maxCubemapSize):fe[j]=ee?T.image[j].image:T.image[j],fe[j]=Ct(T,fe[j]);let Oe=fe[0],Ce=r.convert(T.format,T.colorSpace),ue=r.convert(T.type),Ye=M(T.internalFormat,Ce,ue,T.colorSpace),N=T.isVideoTexture!==!0,se=X.__version===void 0||q===!0,ae=Q.dataReady,_e=w(T,Oe);He(i.TEXTURE_CUBE_MAP,T);let te;if(Ae){N&&se&&t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Ye,Oe.width,Oe.height);for(let j=0;j<6;j++){te=fe[j].mipmaps;for(let we=0;we<te.length;we++){let We=te[we];T.format!==qt?Ce!==null?N?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,we,0,0,We.width,We.height,Ce,We.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,we,Ye,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,we,0,0,We.width,We.height,Ce,ue,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,we,Ye,We.width,We.height,0,Ce,ue,We.data)}}}else{if(te=T.mipmaps,N&&se){te.length>0&&_e++;let j=st(fe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Ye,j.width,j.height)}for(let j=0;j<6;j++)if(ee){N?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,fe[j].width,fe[j].height,Ce,ue,fe[j].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ye,fe[j].width,fe[j].height,0,Ce,ue,fe[j].data);for(let we=0;we<te.length;we++){let _t=te[we].image[j].image;N?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,we+1,0,0,_t.width,_t.height,Ce,ue,_t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,we+1,Ye,_t.width,_t.height,0,Ce,ue,_t.data)}}else{N?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ce,ue,fe[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ye,Ce,ue,fe[j]);for(let we=0;we<te.length;we++){let We=te[we];N?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,we+1,0,0,Ce,ue,We.image[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,we+1,Ye,Ce,ue,We.image[j])}}}g(T)&&p(i.TEXTURE_CUBE_MAP),X.__version=Q.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function re(I,T,z,q,Q,X){let Me=r.convert(z.format,z.colorSpace),oe=r.convert(z.type),Te=M(z.internalFormat,Me,oe,z.colorSpace),Ae=n.get(T),ee=n.get(z);if(ee.__renderTarget=T,!Ae.__hasExternalTextures){let fe=Math.max(1,T.width>>X),Oe=Math.max(1,T.height>>X);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,X,Te,fe,Oe,T.depth,0,Me,oe,null):t.texImage2D(Q,X,Te,fe,Oe,0,Me,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),me(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,Q,ee.__webglTexture,0,Je(T)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,Q,ee.__webglTexture,X),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(I,T,z){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let q=T.depthTexture,Q=q&&q.isDepthTexture?q.type:null,X=y(T.stencilBuffer,Q),Me=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=Je(T);me(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,X,T.width,T.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,X,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,X,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,I)}else{let q=T.textures;for(let Q=0;Q<q.length;Q++){let X=q[Q],Me=r.convert(X.format,X.colorSpace),oe=r.convert(X.type),Te=M(X.internalFormat,Me,oe,X.colorSpace),Ae=Je(T);z&&me(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,Te,T.width,T.height):me(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae,Te,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Te,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ee(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(T.depthTexture);q.__renderTarget=T,(!q.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),G(T.depthTexture,0);let Q=q.__webglTexture,X=Je(T);if(T.depthTexture.format===uo)me(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(T.depthTexture.format===Ao)me(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function $(I){let T=n.get(I),z=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let q=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),q){let Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,q.removeEventListener("dispose",Q)};q.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=q}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let q=I.texture.mipmaps;q&&q.length>0?Ee(T.__webglFramebuffer[0],I):Ee(T.__webglFramebuffer,I)}else if(z){T.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[q]),T.__webglDepthbuffer[q]===void 0)T.__webglDepthbuffer[q]=i.createRenderbuffer(),Ue(T.__webglDepthbuffer[q],I,!1);else{let Q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=T.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,X)}}else{let q=I.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Ue(T.__webglDepthbuffer,I,!1);else{let Q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,X)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function De(I,T,z){let q=n.get(I);T!==void 0&&re(q.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&$(I)}function P(I){let T=I.texture,z=n.get(I),q=n.get(T);I.addEventListener("dispose",A);let Q=I.textures,X=I.isWebGLCubeRenderTarget===!0,Me=Q.length>1;if(Me||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=T.version,o.memory.textures++),X){z.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer[oe]=[];for(let Te=0;Te<T.mipmaps.length;Te++)z.__webglFramebuffer[oe][Te]=i.createFramebuffer()}else z.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer=[];for(let oe=0;oe<T.mipmaps.length;oe++)z.__webglFramebuffer[oe]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Me)for(let oe=0,Te=Q.length;oe<Te;oe++){let Ae=n.get(Q[oe]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&me(I)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let oe=0;oe<Q.length;oe++){let Te=Q[oe];z.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[oe]);let Ae=r.convert(Te.format,Te.colorSpace),ee=r.convert(Te.type),fe=M(Te.internalFormat,Ae,ee,Te.colorSpace,I.isXRRenderTarget===!0),Oe=Je(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,fe,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,z.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Ue(z.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),He(i.TEXTURE_CUBE_MAP,T);for(let oe=0;oe<6;oe++)if(T.mipmaps&&T.mipmaps.length>0)for(let Te=0;Te<T.mipmaps.length;Te++)re(z.__webglFramebuffer[oe][Te],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Te);else re(z.__webglFramebuffer[oe],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);g(T)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let oe=0,Te=Q.length;oe<Te;oe++){let Ae=Q[oe],ee=n.get(Ae),fe=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(fe=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,ee.__webglTexture),He(fe,Ae),re(z.__webglFramebuffer,I,Ae,i.COLOR_ATTACHMENT0+oe,fe,0),g(Ae)&&p(fe)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(oe=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,q.__webglTexture),He(oe,T),T.mipmaps&&T.mipmaps.length>0)for(let Te=0;Te<T.mipmaps.length;Te++)re(z.__webglFramebuffer[Te],I,T,i.COLOR_ATTACHMENT0,oe,Te);else re(z.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,oe,0);g(T)&&p(oe),t.unbindTexture()}I.depthBuffer&&$(I)}function Re(I){let T=I.textures;for(let z=0,q=T.length;z<q;z++){let Q=T[z];if(g(Q)){let X=x(I),Me=n.get(Q).__webglTexture;t.bindTexture(X,Me),p(X),t.unbindTexture()}}}let xe=[],Se=[];function ce(I){if(I.samples>0){if(me(I)===!1){let T=I.textures,z=I.width,q=I.height,Q=i.COLOR_BUFFER_BIT,X=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(I),oe=T.length>1;if(oe)for(let Ae=0;Ae<T.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer);let Te=I.texture.mipmaps;Te&&Te.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Ae=0;Ae<T.length;Ae++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[Ae]);let ee=n.get(T[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ee,0)}i.blitFramebuffer(0,0,z,q,0,0,z,q,Q,i.NEAREST),l===!0&&(xe.length=0,Se.length=0,xe.push(i.COLOR_ATTACHMENT0+Ae),I.depthBuffer&&I.resolveDepthBuffer===!1&&(xe.push(X),Se.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Se)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let Ae=0;Ae<T.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,Me.__webglColorRenderbuffer[Ae]);let ee=n.get(T[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,ee,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Je(I){return Math.min(s.maxSamples,I.samples)}function me(I){let T=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ke(I){let T=o.render.frame;u.get(I)!==T&&(u.set(I,T),I.update())}function Ct(I,T){let z=I.colorSpace,q=I.format,Q=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||z!==tn&&z!==fs&&(nt.getTransfer(z)===ft?(q!==qt||Q!==vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),T}function st(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=D,this.setTexture2D=G,this.setTexture2DArray=k,this.setTexture3D=Z,this.setTextureCube=V,this.rebindTextures=De,this.setupRenderTarget=P,this.updateRenderTargetMipmap=Re,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=$,this.setupFrameBufferTexture=re,this.useMultisampledRTT=me}function _M(i,e){function t(n,s=fs){let r,o=nt.getTransfer(s);if(n===vi)return i.UNSIGNED_BYTE;if(n===Rl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Cl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ed)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===td)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$u)return i.BYTE;if(n===Qu)return i.SHORT;if(n===To)return i.UNSIGNED_SHORT;if(n===El)return i.INT;if(n===Ni)return i.UNSIGNED_INT;if(n===ei)return i.FLOAT;if(n===vn)return i.HALF_FLOAT;if(n===nd)return i.ALPHA;if(n===id)return i.RGB;if(n===qt)return i.RGBA;if(n===uo)return i.DEPTH_COMPONENT;if(n===Ao)return i.DEPTH_STENCIL;if(n===xr)return i.RED;if(n===Il)return i.RED_INTEGER;if(n===sd)return i.RG;if(n===Pl)return i.RG_INTEGER;if(n===Ll)return i.RGBA_INTEGER;if(n===Ha||n===Ga||n===Wa||n===Xa)if(o===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Dl||n===Nl||n===Ul||n===Fl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Dl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ol||n===Bl||n===kl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ol||n===Bl)return o===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===kl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===zl||n===Vl||n===Hl||n===Gl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Kl||n===Jl||n===jl||n===$l||n===Ql)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Hl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ql)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$l)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ql)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===eh||n===th||n===nh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===eh)return o===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===th)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ih||n===sh||n===rh||n===oh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ih)return r.COMPRESSED_RED_RGTC1_EXT;if(n===sh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===rh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===oh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===wo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var yM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,MM=`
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

}`,Cd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ca(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ke({vertexShader:yM,fragmentShader:MM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ge(new Ot(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Id=class extends ns{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,m=null,v=typeof XRWebGLBinding<"u",g=new Cd,p={},x=t.getContextAttributes(),M=null,y=null,w=[],S=[],A=new Le,R=null,_=new ct;_.viewport=new $e;let b=new ct;b.viewport=new $e;let C=[_,b],D=new gl,U=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let J=w[K];return J===void 0&&(J=new go,w[K]=J),J.getTargetRaySpace()},this.getControllerGrip=function(K){let J=w[K];return J===void 0&&(J=new go,w[K]=J),J.getGripSpace()},this.getHand=function(K){let J=w[K];return J===void 0&&(J=new go,w[K]=J),J.getHandSpace()};function G(K){let J=S.indexOf(K.inputSource);if(J===-1)return;let re=w[J];re!==void 0&&(re.update(K.inputSource,K.frame,c||o),re.dispatchEvent({type:K.type,data:K.inputSource}))}function k(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",Z);for(let K=0;K<w.length;K++){let J=S[K];J!==null&&(S[K]=null,w[K].disconnect(J))}U=null,O=null,g.reset();for(let K in p)delete p[K];e.setRenderTarget(M),f=null,d=null,h=null,s=null,y=null,it.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",k),s.addEventListener("inputsourceschange",Z),x.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,Ue=null,Ee=null;x.depth&&(Ee=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=x.stencil?Ao:uo,Ue=x.stencil?wo:Ni);let $={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer($),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new nn(d.textureWidth,d.textureHeight,{format:qt,type:vi,depthTexture:new hr(d.textureWidth,d.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let re={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new nn(f.framebufferWidth,f.framebufferHeight,{format:qt,type:vi,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),it.setContext(s),it.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(K){for(let J=0;J<K.removed.length;J++){let re=K.removed[J],Ue=S.indexOf(re);Ue>=0&&(S[Ue]=null,w[Ue].disconnect(re))}for(let J=0;J<K.added.length;J++){let re=K.added[J],Ue=S.indexOf(re);if(Ue===-1){for(let $=0;$<w.length;$++)if($>=S.length){S.push(re),Ue=$;break}else if(S[$]===null){S[$]=re,Ue=$;break}if(Ue===-1)break}let Ee=w[Ue];Ee&&Ee.connect(re)}}let V=new L,ne=new L;function le(K,J,re){V.setFromMatrixPosition(J.matrixWorld),ne.setFromMatrixPosition(re.matrixWorld);let Ue=V.distanceTo(ne),Ee=J.projectionMatrix.elements,$=re.projectionMatrix.elements,De=Ee[14]/(Ee[10]-1),P=Ee[14]/(Ee[10]+1),Re=(Ee[9]+1)/Ee[5],xe=(Ee[9]-1)/Ee[5],Se=(Ee[8]-1)/Ee[0],ce=($[8]+1)/$[0],Je=De*Se,me=De*ce,ke=Ue/(-Se+ce),Ct=ke*-Se;if(J.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Ct),K.translateZ(ke),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ee[10]===-1)K.projectionMatrix.copy(J.projectionMatrix),K.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let st=De+ke,I=P+ke,T=Je-Ct,z=me+(Ue-Ct),q=Re*P/I*st,Q=xe*P/I*st;K.projectionMatrix.makePerspective(T,z,q,Q,st,I),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ye(K,J){J===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(J.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let J=K.near,re=K.far;g.texture!==null&&(g.depthNear>0&&(J=g.depthNear),g.depthFar>0&&(re=g.depthFar)),D.near=b.near=_.near=J,D.far=b.far=_.far=re,(U!==D.near||O!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),U=D.near,O=D.far),D.layers.mask=K.layers.mask|6,_.layers.mask=D.layers.mask&3,b.layers.mask=D.layers.mask&5;let Ue=K.parent,Ee=D.cameras;ye(D,Ue);for(let $=0;$<Ee.length;$++)ye(Ee[$],Ue);Ee.length===2?le(D,_,b):D.projectionMatrix.copy(_.projectionMatrix),He(K,D,Ue)};function He(K,J,re){re===null?K.matrix.copy(J.matrixWorld):(K.matrix.copy(re.matrixWorld),K.matrix.invert(),K.matrix.multiply(J.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(J.projectionMatrix),K.projectionMatrixInverse.copy(J.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=or*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(K){return p[K]};let ot=null;function ut(K,J){if(u=J.getViewerPose(c||o),m=J,u!==null){let re=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Ue=!1;re.length!==D.cameras.length&&(D.cameras.length=0,Ue=!0);for(let P=0;P<re.length;P++){let Re=re[P],xe=null;if(f!==null)xe=f.getViewport(Re);else{let ce=h.getViewSubImage(d,Re);xe=ce.viewport,P===0&&(e.setRenderTargetTextures(y,ce.colorTexture,ce.depthStencilTexture),e.setRenderTarget(y))}let Se=C[P];Se===void 0&&(Se=new ct,Se.layers.enable(P),Se.viewport=new $e,C[P]=Se),Se.matrix.fromArray(Re.transform.matrix),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.projectionMatrix.fromArray(Re.projectionMatrix),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Se.viewport.set(xe.x,xe.y,xe.width,xe.height),P===0&&(D.matrix.copy(Se.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ue===!0&&D.cameras.push(Se)}let Ee=s.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let P=h.getDepthInformation(re[0]);P&&P.isValid&&P.texture&&g.init(P,s.renderState)}if(Ee&&Ee.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let P=0;P<re.length;P++){let Re=re[P].camera;if(Re){let xe=p[Re];xe||(xe=new Ca,p[Re]=xe);let Se=h.getCameraImage(Re);xe.sourceTexture=Se}}}}for(let re=0;re<w.length;re++){let Ue=S[re],Ee=w[re];Ue!==null&&Ee!==void 0&&Ee.update(Ue,J,c||o)}ot&&ot(K,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),m=null}let it=new mg;it.setAnimationLoop(ut),this.setAnimationLoop=function(K){ot=K},this.dispose=function(){}}},Mr=new Jn,bM=new Ie;function SM(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,dd(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,x,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,x,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Bt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Bt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let x=e.get(p),M=x.envMap,y=x.envMapRotation;M&&(g.envMap.value=M,Mr.copy(y),Mr.x*=-1,Mr.y*=-1,Mr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Mr.y*=-1,Mr.z*=-1),g.envMapRotation.value.setFromMatrix4(bM.makeRotationFromEuler(Mr)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,x,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=M*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Bt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let x=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function TM(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,M){let y=M.program;n.uniformBlockBinding(x,y)}function c(x,M){let y=s[x.id];y===void 0&&(m(x),y=u(x),s[x.id]=y,x.addEventListener("dispose",g));let w=M.program;n.updateUBOMapping(x,w);let S=e.render.frame;r[x.id]!==S&&(d(x),r[x.id]=S)}function u(x){let M=h();x.__bindingPointIndex=M;let y=i.createBuffer(),w=x.__size,S=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,w,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function h(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let M=s[x.id],y=x.uniforms,w=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,A=y.length;S<A;S++){let R=Array.isArray(y[S])?y[S]:[y[S]];for(let _=0,b=R.length;_<b;_++){let C=R[_];if(f(C,S,_,w)===!0){let D=C.__offset,U=Array.isArray(C.value)?C.value:[C.value],O=0;for(let G=0;G<U.length;G++){let k=U[G],Z=v(k);typeof k=="number"||typeof k=="boolean"?(C.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,D+O,C.__data)):k.isMatrix3?(C.__data[0]=k.elements[0],C.__data[1]=k.elements[1],C.__data[2]=k.elements[2],C.__data[3]=0,C.__data[4]=k.elements[3],C.__data[5]=k.elements[4],C.__data[6]=k.elements[5],C.__data[7]=0,C.__data[8]=k.elements[6],C.__data[9]=k.elements[7],C.__data[10]=k.elements[8],C.__data[11]=0):(k.toArray(C.__data,O),O+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,M,y,w){let S=x.value,A=M+"_"+y;if(w[A]===void 0)return typeof S=="number"||typeof S=="boolean"?w[A]=S:w[A]=S.clone(),!0;{let R=w[A];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return w[A]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function m(x){let M=x.uniforms,y=0,w=16;for(let A=0,R=M.length;A<R;A++){let _=Array.isArray(M[A])?M[A]:[M[A]];for(let b=0,C=_.length;b<C;b++){let D=_[b],U=Array.isArray(D.value)?D.value:[D.value];for(let O=0,G=U.length;O<G;O++){let k=U[O],Z=v(k),V=y%w,ne=V%Z.boundary,le=V+ne;y+=ne,le!==0&&w-le<Z.storage&&(y+=w-le),D.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=y,y+=Z.storage}}}let S=y%w;return S>0&&(y+=w-S),x.__size=y,x.__cache={},this}function v(x){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function g(x){let M=x.target;M.removeEventListener("dispose",g);let y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var dh=class{constructor(e={}){let{canvas:t=zm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),v=new Int32Array(4),g=null,p=null,x=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ds,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,w=!1;this._outputColorSpace=Xt;let S=0,A=0,R=null,_=-1,b=null,C=new $e,D=new $e,U=null,O=new pe(0),G=0,k=t.width,Z=t.height,V=1,ne=null,le=null,ye=new $e(0,0,k,Z),He=new $e(0,0,k,Z),ot=!1,ut=new _o,it=!1,K=!1,J=new Ie,re=new L,Ue=new $e,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$=!1;function De(){return R===null?V:1}let P=n;function Re(E,F){return t.getContext(E,F)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",te,!1),P===null){let F="webgl2";if(P=Re(F,E),P===null)throw Re(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let xe,Se,ce,Je,me,ke,Ct,st,I,T,z,q,Q,X,Me,oe,Te,Ae,ee,fe,Oe,Ce,ue,Ye;function N(){xe=new H_(P),xe.init(),Ce=new _M(P,xe),Se=new U_(P,xe,e,Ce),ce=new vM(P,xe),Se.reversedDepthBuffer&&d&&ce.buffers.depth.setReversed(!0),Je=new X_(P),me=new sM,ke=new xM(P,xe,ce,me,Se,Ce,Je),Ct=new O_(y),st=new V_(y),I=new jv(P),ue=new D_(P,I),T=new G_(P,I,Je,ue),z=new Y_(P,T,I,Je),ee=new q_(P,Se,ke),oe=new F_(me),q=new iM(y,Ct,st,xe,Se,ue,oe),Q=new SM(y,me),X=new oM,Me=new dM(xe),Ae=new L_(y,Ct,st,ce,z,f,l),Te=new mM(y,z,Se),Ye=new TM(P,Je,Se,ce),fe=new N_(P,xe,Je),Oe=new W_(P,xe,Je),Je.programs=q.programs,y.capabilities=Se,y.extensions=xe,y.properties=me,y.renderLists=X,y.shadowMap=Te,y.state=ce,y.info=Je}N();let se=new Id(y,P);this.xr=se,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let E=xe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=xe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(E){E!==void 0&&(V=E,this.setSize(k,Z,!1))},this.getSize=function(E){return E.set(k,Z)},this.setSize=function(E,F,H=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=E,Z=F,t.width=Math.floor(E*V),t.height=Math.floor(F*V),H===!0&&(t.style.width=E+"px",t.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(k*V,Z*V).floor()},this.setDrawingBufferSize=function(E,F,H){k=E,Z=F,V=H,t.width=Math.floor(E*H),t.height=Math.floor(F*H),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(ye)},this.setViewport=function(E,F,H,W){E.isVector4?ye.set(E.x,E.y,E.z,E.w):ye.set(E,F,H,W),ce.viewport(C.copy(ye).multiplyScalar(V).round())},this.getScissor=function(E){return E.copy(He)},this.setScissor=function(E,F,H,W){E.isVector4?He.set(E.x,E.y,E.z,E.w):He.set(E,F,H,W),ce.scissor(D.copy(He).multiplyScalar(V).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(E){ce.setScissorTest(ot=E)},this.setOpaqueSort=function(E){ne=E},this.setTransparentSort=function(E){le=E},this.getClearColor=function(E){return E.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,H=!0){let W=0;if(E){let B=!1;if(R!==null){let ie=R.texture.format;B=ie===Ll||ie===Pl||ie===Il}if(B){let ie=R.texture.type,de=ie===vi||ie===Ni||ie===To||ie===wo||ie===Rl||ie===Cl,be=Ae.getClearColor(),ve=Ae.getClearAlpha(),Fe=be.r,Be=be.g,Pe=be.b;de?(m[0]=Fe,m[1]=Be,m[2]=Pe,m[3]=ve,P.clearBufferuiv(P.COLOR,0,m)):(v[0]=Fe,v[1]=Be,v[2]=Pe,v[3]=ve,P.clearBufferiv(P.COLOR,0,v))}else W|=P.COLOR_BUFFER_BIT}F&&(W|=P.DEPTH_BUFFER_BIT),H&&(W|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",te,!1),Ae.dispose(),X.dispose(),Me.dispose(),me.dispose(),Ct.dispose(),st.dispose(),z.dispose(),ue.dispose(),Ye.dispose(),q.dispose(),se.dispose(),se.removeEventListener("sessionstart",Si),se.removeEventListener("sessionend",Vf),Ws.stop()};function ae(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let E=Je.autoReset,F=Te.enabled,H=Te.autoUpdate,W=Te.needsUpdate,B=Te.type;N(),Je.autoReset=E,Te.enabled=F,Te.autoUpdate=H,Te.needsUpdate=W,Te.type=B}function te(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function j(E){let F=E.target;F.removeEventListener("dispose",j),we(F)}function we(E){We(E),me.remove(E)}function We(E){let F=me.get(E).programs;F!==void 0&&(F.forEach(function(H){q.releaseProgram(H)}),E.isShaderMaterial&&q.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,H,W,B,ie){F===null&&(F=Ee);let de=B.isMesh&&B.matrixWorld.determinant()<0,be=B0(E,F,H,W,B);ce.setMaterial(W,de);let ve=H.index,Fe=1;if(W.wireframe===!0){if(ve=T.getWireframeAttribute(H),ve===void 0)return;Fe=2}let Be=H.drawRange,Pe=H.attributes.position,tt=Be.start*Fe,mt=(Be.start+Be.count)*Fe;ie!==null&&(tt=Math.max(tt,ie.start*Fe),mt=Math.min(mt,(ie.start+ie.count)*Fe)),ve!==null?(tt=Math.max(tt,0),mt=Math.min(mt,ve.count)):Pe!=null&&(tt=Math.max(tt,0),mt=Math.min(mt,Pe.count));let Nt=mt-tt;if(Nt<0||Nt===1/0)return;ue.setup(B,W,be,H,ve);let bt,gt=fe;if(ve!==null&&(bt=I.get(ve),gt=Oe,gt.setIndex(bt)),B.isMesh)W.wireframe===!0?(ce.setLineWidth(W.wireframeLinewidth*De()),gt.setMode(P.LINES)):gt.setMode(P.TRIANGLES);else if(B.isLine){let Ne=W.linewidth;Ne===void 0&&(Ne=1),ce.setLineWidth(Ne*De()),B.isLineSegments?gt.setMode(P.LINES):B.isLineLoop?gt.setMode(P.LINE_LOOP):gt.setMode(P.LINE_STRIP)}else B.isPoints?gt.setMode(P.POINTS):B.isSprite&&gt.setMode(P.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)po("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(xe.get("WEBGL_multi_draw"))gt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Ne=B._multiDrawStarts,It=B._multiDrawCounts,at=B._multiDrawCount,Pn=ve?I.get(ve).bytesPerElement:1,Or=me.get(W).currentProgram.getUniforms();for(let Ln=0;Ln<at;Ln++)Or.setValue(P,"_gl_DrawID",Ln),gt.render(Ne[Ln]/Pn,It[Ln])}else if(B.isInstancedMesh)gt.renderInstances(tt,Nt,B.count);else if(H.isInstancedBufferGeometry){let Ne=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,It=Math.min(H.instanceCount,Ne);gt.renderInstances(tt,Nt,It)}else gt.render(tt,Nt)};function _t(E,F,H){E.transparent===!0&&E.side===Et&&E.forceSinglePass===!1?(E.side=Bt,E.needsUpdate=!0,fc(E,F,H),E.side=Un,E.needsUpdate=!0,fc(E,F,H),E.side=Et):fc(E,F,H)}this.compile=function(E,F,H=null){H===null&&(H=E),p=Me.get(H),p.init(F),M.push(p),H.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),E!==H&&E.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let W=new Set;return E.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ie=B.material;if(ie)if(Array.isArray(ie))for(let de=0;de<ie.length;de++){let be=ie[de];_t(be,H,B),W.add(be)}else _t(ie,H,B),W.add(ie)}),p=M.pop(),W},this.compileAsync=function(E,F,H=null){let W=this.compile(E,F,H);return new Promise(B=>{function ie(){if(W.forEach(function(de){me.get(de).currentProgram.isReady()&&W.delete(de)}),W.size===0){B(E);return}setTimeout(ie,10)}xe.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let lt=null;function Xi(E){lt&&lt(E)}function Si(){Ws.stop()}function Vf(){Ws.start()}let Ws=new mg;Ws.setAnimationLoop(Xi),typeof self<"u"&&Ws.setContext(self),this.setAnimationLoop=function(E){lt=E,se.setAnimationLoop(E),E===null?Ws.stop():Ws.start()},se.addEventListener("sessionstart",Si),se.addEventListener("sessionend",Vf),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(F),F=se.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,F,R),p=Me.get(E,M.length),p.init(F),M.push(p),J.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),ut.setFromProjectionMatrix(J,pi,F.reversedDepth),K=this.localClippingEnabled,it=oe.init(this.clippingPlanes,K),g=X.get(E,x.length),g.init(),x.push(g),se.enabled===!0&&se.isPresenting===!0){let ie=y.xr.getDepthSensingMesh();ie!==null&&Zh(ie,F,-1/0,y.sortObjects)}Zh(E,F,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(ne,le),$=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,$&&Ae.addToRenderList(g,E),this.info.render.frame++,it===!0&&oe.beginShadows();let H=p.state.shadowsArray;Te.render(H,E,F),it===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=g.opaque,B=g.transmissive;if(p.setupLights(),F.isArrayCamera){let ie=F.cameras;if(B.length>0)for(let de=0,be=ie.length;de<be;de++){let ve=ie[de];Gf(W,B,E,ve)}$&&Ae.render(E);for(let de=0,be=ie.length;de<be;de++){let ve=ie[de];Hf(g,E,ve,ve.viewport)}}else B.length>0&&Gf(W,B,E,F),$&&Ae.render(E),Hf(g,E,F);R!==null&&A===0&&(ke.updateMultisampleRenderTarget(R),ke.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(y,E,F),ue.resetDefaultState(),_=-1,b=null,M.pop(),M.length>0?(p=M[M.length-1],it===!0&&oe.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function Zh(E,F,H,W){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)H=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||ut.intersectsSprite(E)){W&&Ue.setFromMatrixPosition(E.matrixWorld).applyMatrix4(J);let de=z.update(E),be=E.material;be.visible&&g.push(E,de,be,H,Ue.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||ut.intersectsObject(E))){let de=z.update(E),be=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ue.copy(E.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Ue.copy(de.boundingSphere.center)),Ue.applyMatrix4(E.matrixWorld).applyMatrix4(J)),Array.isArray(be)){let ve=de.groups;for(let Fe=0,Be=ve.length;Fe<Be;Fe++){let Pe=ve[Fe],tt=be[Pe.materialIndex];tt&&tt.visible&&g.push(E,de,tt,H,Ue.z,Pe)}}else be.visible&&g.push(E,de,be,H,Ue.z,null)}}let ie=E.children;for(let de=0,be=ie.length;de<be;de++)Zh(ie[de],F,H,W)}function Hf(E,F,H,W){let B=E.opaque,ie=E.transmissive,de=E.transparent;p.setupLightsView(H),it===!0&&oe.setGlobalState(y.clippingPlanes,H),W&&ce.viewport(C.copy(W)),B.length>0&&dc(B,F,H),ie.length>0&&dc(ie,F,H),de.length>0&&dc(de,F,H),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function Gf(E,F,H,W){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new nn(1,1,{generateMipmaps:!0,type:xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float")?vn:vi,minFilter:Bn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let ie=p.state.transmissionRenderTarget[W.id],de=W.viewport||C;ie.setSize(de.z*y.transmissionResolutionScale,de.w*y.transmissionResolutionScale);let be=y.getRenderTarget(),ve=y.getActiveCubeFace(),Fe=y.getActiveMipmapLevel();y.setRenderTarget(ie),y.getClearColor(O),G=y.getClearAlpha(),G<1&&y.setClearColor(16777215,.5),y.clear(),$&&Ae.render(H);let Be=y.toneMapping;y.toneMapping=ds;let Pe=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),it===!0&&oe.setGlobalState(y.clippingPlanes,W),dc(E,H,W),ke.updateMultisampleRenderTarget(ie),ke.updateRenderTargetMipmap(ie),xe.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let mt=0,Nt=F.length;mt<Nt;mt++){let bt=F[mt],gt=bt.object,Ne=bt.geometry,It=bt.material,at=bt.group;if(It.side===Et&&gt.layers.test(W.layers)){let Pn=It.side;It.side=Bt,It.needsUpdate=!0,Wf(gt,H,W,Ne,It,at),It.side=Pn,It.needsUpdate=!0,tt=!0}}tt===!0&&(ke.updateMultisampleRenderTarget(ie),ke.updateRenderTargetMipmap(ie))}y.setRenderTarget(be,ve,Fe),y.setClearColor(O,G),Pe!==void 0&&(W.viewport=Pe),y.toneMapping=Be}function dc(E,F,H){let W=F.isScene===!0?F.overrideMaterial:null;for(let B=0,ie=E.length;B<ie;B++){let de=E[B],be=de.object,ve=de.geometry,Fe=de.group,Be=de.material;Be.allowOverride===!0&&W!==null&&(Be=W),be.layers.test(H.layers)&&Wf(be,F,H,ve,Be,Fe)}}function Wf(E,F,H,W,B,ie){E.onBeforeRender(y,F,H,W,B,ie),E.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),B.onBeforeRender(y,F,H,W,E,ie),B.transparent===!0&&B.side===Et&&B.forceSinglePass===!1?(B.side=Bt,B.needsUpdate=!0,y.renderBufferDirect(H,F,W,B,E,ie),B.side=Un,B.needsUpdate=!0,y.renderBufferDirect(H,F,W,B,E,ie),B.side=Et):y.renderBufferDirect(H,F,W,B,E,ie),E.onAfterRender(y,F,H,W,B,ie)}function fc(E,F,H){F.isScene!==!0&&(F=Ee);let W=me.get(E),B=p.state.lights,ie=p.state.shadowsArray,de=B.state.version,be=q.getParameters(E,B.state,ie,F,H),ve=q.getProgramCacheKey(be),Fe=W.programs;W.environment=E.isMeshStandardMaterial?F.environment:null,W.fog=F.fog,W.envMap=(E.isMeshStandardMaterial?st:Ct).get(E.envMap||W.environment),W.envMapRotation=W.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Fe===void 0&&(E.addEventListener("dispose",j),Fe=new Map,W.programs=Fe);let Be=Fe.get(ve);if(Be!==void 0){if(W.currentProgram===Be&&W.lightsStateVersion===de)return qf(E,be),Be}else be.uniforms=q.getUniforms(E),E.onBeforeCompile(be,y),Be=q.acquireProgram(be,ve),Fe.set(ve,Be),W.uniforms=be.uniforms;let Pe=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Pe.clippingPlanes=oe.uniform),qf(E,be),W.needsLights=z0(E),W.lightsStateVersion=de,W.needsLights&&(Pe.ambientLightColor.value=B.state.ambient,Pe.lightProbe.value=B.state.probe,Pe.directionalLights.value=B.state.directional,Pe.directionalLightShadows.value=B.state.directionalShadow,Pe.spotLights.value=B.state.spot,Pe.spotLightShadows.value=B.state.spotShadow,Pe.rectAreaLights.value=B.state.rectArea,Pe.ltc_1.value=B.state.rectAreaLTC1,Pe.ltc_2.value=B.state.rectAreaLTC2,Pe.pointLights.value=B.state.point,Pe.pointLightShadows.value=B.state.pointShadow,Pe.hemisphereLights.value=B.state.hemi,Pe.directionalShadowMap.value=B.state.directionalShadowMap,Pe.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Pe.spotShadowMap.value=B.state.spotShadowMap,Pe.spotLightMatrix.value=B.state.spotLightMatrix,Pe.spotLightMap.value=B.state.spotLightMap,Pe.pointShadowMap.value=B.state.pointShadowMap,Pe.pointShadowMatrix.value=B.state.pointShadowMatrix),W.currentProgram=Be,W.uniformsList=null,Be}function Xf(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=Io.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function qf(E,F){let H=me.get(E);H.outputColorSpace=F.outputColorSpace,H.batching=F.batching,H.batchingColor=F.batchingColor,H.instancing=F.instancing,H.instancingColor=F.instancingColor,H.instancingMorph=F.instancingMorph,H.skinning=F.skinning,H.morphTargets=F.morphTargets,H.morphNormals=F.morphNormals,H.morphColors=F.morphColors,H.morphTargetsCount=F.morphTargetsCount,H.numClippingPlanes=F.numClippingPlanes,H.numIntersection=F.numClipIntersection,H.vertexAlphas=F.vertexAlphas,H.vertexTangents=F.vertexTangents,H.toneMapping=F.toneMapping}function B0(E,F,H,W,B){F.isScene!==!0&&(F=Ee),ke.resetTextureUnits();let ie=F.fog,de=W.isMeshStandardMaterial?F.environment:null,be=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:tn,ve=(W.isMeshStandardMaterial?st:Ct).get(W.envMap||de),Fe=W.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Be=!!H.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Pe=!!H.morphAttributes.position,tt=!!H.morphAttributes.normal,mt=!!H.morphAttributes.color,Nt=ds;W.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Nt=y.toneMapping);let bt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,gt=bt!==void 0?bt.length:0,Ne=me.get(W),It=p.state.lights;if(it===!0&&(K===!0||E!==b)){let fn=E===b&&W.id===_;oe.setState(W,E,fn)}let at=!1;W.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==It.state.version||Ne.outputColorSpace!==be||B.isBatchedMesh&&Ne.batching===!1||!B.isBatchedMesh&&Ne.batching===!0||B.isBatchedMesh&&Ne.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ne.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ne.instancing===!1||!B.isInstancedMesh&&Ne.instancing===!0||B.isSkinnedMesh&&Ne.skinning===!1||!B.isSkinnedMesh&&Ne.skinning===!0||B.isInstancedMesh&&Ne.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ne.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ne.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ne.instancingMorph===!1&&B.morphTexture!==null||Ne.envMap!==ve||W.fog===!0&&Ne.fog!==ie||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==oe.numPlanes||Ne.numIntersection!==oe.numIntersection)||Ne.vertexAlphas!==Fe||Ne.vertexTangents!==Be||Ne.morphTargets!==Pe||Ne.morphNormals!==tt||Ne.morphColors!==mt||Ne.toneMapping!==Nt||Ne.morphTargetsCount!==gt)&&(at=!0):(at=!0,Ne.__version=W.version);let Pn=Ne.currentProgram;at===!0&&(Pn=fc(W,F,B));let Or=!1,Ln=!1,Zo=!1,Pt=Pn.getUniforms(),qn=Ne.uniforms;if(ce.useProgram(Pn.program)&&(Or=!0,Ln=!0,Zo=!0),W.id!==_&&(_=W.id,Ln=!0),Or||b!==E){ce.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Pt.setValue(P,"projectionMatrix",E.projectionMatrix),Pt.setValue(P,"viewMatrix",E.matrixWorldInverse);let bn=Pt.map.cameraPosition;bn!==void 0&&bn.setValue(P,re.setFromMatrixPosition(E.matrixWorld)),Se.logarithmicDepthBuffer&&Pt.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Pt.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),b!==E&&(b=E,Ln=!0,Zo=!0)}if(B.isSkinnedMesh){Pt.setOptional(P,B,"bindMatrix"),Pt.setOptional(P,B,"bindMatrixInverse");let fn=B.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Pt.setValue(P,"boneTexture",fn.boneTexture,ke))}B.isBatchedMesh&&(Pt.setOptional(P,B,"batchingTexture"),Pt.setValue(P,"batchingTexture",B._matricesTexture,ke),Pt.setOptional(P,B,"batchingIdTexture"),Pt.setValue(P,"batchingIdTexture",B._indirectTexture,ke),Pt.setOptional(P,B,"batchingColorTexture"),B._colorsTexture!==null&&Pt.setValue(P,"batchingColorTexture",B._colorsTexture,ke));let Yn=H.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&ee.update(B,H,Pn),(Ln||Ne.receiveShadow!==B.receiveShadow)&&(Ne.receiveShadow=B.receiveShadow,Pt.setValue(P,"receiveShadow",B.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(qn.envMap.value=ve,qn.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&F.environment!==null&&(qn.envMapIntensity.value=F.environmentIntensity),Ln&&(Pt.setValue(P,"toneMappingExposure",y.toneMappingExposure),Ne.needsLights&&k0(qn,Zo),ie&&W.fog===!0&&Q.refreshFogUniforms(qn,ie),Q.refreshMaterialUniforms(qn,W,V,Z,p.state.transmissionRenderTarget[E.id]),Io.upload(P,Xf(Ne),qn,ke)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Io.upload(P,Xf(Ne),qn,ke),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Pt.setValue(P,"center",B.center),Pt.setValue(P,"modelViewMatrix",B.modelViewMatrix),Pt.setValue(P,"normalMatrix",B.normalMatrix),Pt.setValue(P,"modelMatrix",B.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let fn=W.uniformsGroups;for(let bn=0,Kh=fn.length;bn<Kh;bn++){let Xs=fn[bn];Ye.update(Xs,Pn),Ye.bind(Xs,Pn)}}return Pn}function k0(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function z0(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,F,H){let W=me.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),me.get(E.texture).__webglTexture=F,me.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:H,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){let H=me.get(E);H.__webglFramebuffer=F,H.__useDefaultFramebuffer=F===void 0};let V0=P.createFramebuffer();this.setRenderTarget=function(E,F=0,H=0){R=E,S=F,A=H;let W=!0,B=null,ie=!1,de=!1;if(E){let ve=me.get(E);if(ve.__useDefaultFramebuffer!==void 0)ce.bindFramebuffer(P.FRAMEBUFFER,null),W=!1;else if(ve.__webglFramebuffer===void 0)ke.setupRenderTarget(E);else if(ve.__hasExternalTextures)ke.rebindTextures(E,me.get(E.texture).__webglTexture,me.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Pe=E.depthTexture;if(ve.__boundDepthTexture!==Pe){if(Pe!==null&&me.has(Pe)&&(E.width!==Pe.image.width||E.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(E)}}let Fe=E.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(de=!0);let Be=me.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Be[F])?B=Be[F][H]:B=Be[F],ie=!0):E.samples>0&&ke.useMultisampledRTT(E)===!1?B=me.get(E).__webglMultisampledFramebuffer:Array.isArray(Be)?B=Be[H]:B=Be,C.copy(E.viewport),D.copy(E.scissor),U=E.scissorTest}else C.copy(ye).multiplyScalar(V).floor(),D.copy(He).multiplyScalar(V).floor(),U=ot;if(H!==0&&(B=V0),ce.bindFramebuffer(P.FRAMEBUFFER,B)&&W&&ce.drawBuffers(E,B),ce.viewport(C),ce.scissor(D),ce.setScissorTest(U),ie){let ve=me.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+F,ve.__webglTexture,H)}else if(de){let ve=F;for(let Fe=0;Fe<E.textures.length;Fe++){let Be=me.get(E.textures[Fe]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Fe,Be.__webglTexture,H,ve)}}else if(E!==null&&H!==0){let ve=me.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ve.__webglTexture,H)}_=-1},this.readRenderTargetPixels=function(E,F,H,W,B,ie,de,be=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=me.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&de!==void 0&&(ve=ve[de]),ve){ce.bindFramebuffer(P.FRAMEBUFFER,ve);try{let Fe=E.textures[be],Be=Fe.format,Pe=Fe.type;if(!Se.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Se.textureTypeReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-W&&H>=0&&H<=E.height-B&&(E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+be),P.readPixels(F,H,W,B,Ce.convert(Be),Ce.convert(Pe),ie))}finally{let Fe=R!==null?me.get(R).__webglFramebuffer:null;ce.bindFramebuffer(P.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(E,F,H,W,B,ie,de,be=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=me.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&de!==void 0&&(ve=ve[de]),ve)if(F>=0&&F<=E.width-W&&H>=0&&H<=E.height-B){ce.bindFramebuffer(P.FRAMEBUFFER,ve);let Fe=E.textures[be],Be=Fe.format,Pe=Fe.type;if(!Se.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Se.textureTypeReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,tt),P.bufferData(P.PIXEL_PACK_BUFFER,ie.byteLength,P.STREAM_READ),E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+be),P.readPixels(F,H,W,B,Ce.convert(Be),Ce.convert(Pe),0);let mt=R!==null?me.get(R).__webglFramebuffer:null;ce.bindFramebuffer(P.FRAMEBUFFER,mt);let Nt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Vm(P,Nt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,tt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ie),P.deleteBuffer(tt),P.deleteSync(Nt),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,H=0){let W=Math.pow(2,-H),B=Math.floor(E.image.width*W),ie=Math.floor(E.image.height*W),de=F!==null?F.x:0,be=F!==null?F.y:0;ke.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,H,0,0,de,be,B,ie),ce.unbindTexture()};let H0=P.createFramebuffer(),G0=P.createFramebuffer();this.copyTextureToTexture=function(E,F,H=null,W=null,B=0,ie=null){ie===null&&(B!==0?(po("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=B,B=0):ie=0);let de,be,ve,Fe,Be,Pe,tt,mt,Nt,bt=E.isCompressedTexture?E.mipmaps[ie]:E.image;if(H!==null)de=H.max.x-H.min.x,be=H.max.y-H.min.y,ve=H.isBox3?H.max.z-H.min.z:1,Fe=H.min.x,Be=H.min.y,Pe=H.isBox3?H.min.z:0;else{let Yn=Math.pow(2,-B);de=Math.floor(bt.width*Yn),be=Math.floor(bt.height*Yn),E.isDataArrayTexture?ve=bt.depth:E.isData3DTexture?ve=Math.floor(bt.depth*Yn):ve=1,Fe=0,Be=0,Pe=0}W!==null?(tt=W.x,mt=W.y,Nt=W.z):(tt=0,mt=0,Nt=0);let gt=Ce.convert(F.format),Ne=Ce.convert(F.type),It;F.isData3DTexture?(ke.setTexture3D(F,0),It=P.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(ke.setTexture2DArray(F,0),It=P.TEXTURE_2D_ARRAY):(ke.setTexture2D(F,0),It=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,F.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,F.unpackAlignment);let at=P.getParameter(P.UNPACK_ROW_LENGTH),Pn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Or=P.getParameter(P.UNPACK_SKIP_PIXELS),Ln=P.getParameter(P.UNPACK_SKIP_ROWS),Zo=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,bt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,bt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Fe),P.pixelStorei(P.UNPACK_SKIP_ROWS,Be),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Pe);let Pt=E.isDataArrayTexture||E.isData3DTexture,qn=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){let Yn=me.get(E),fn=me.get(F),bn=me.get(Yn.__renderTarget),Kh=me.get(fn.__renderTarget);ce.bindFramebuffer(P.READ_FRAMEBUFFER,bn.__webglFramebuffer),ce.bindFramebuffer(P.DRAW_FRAMEBUFFER,Kh.__webglFramebuffer);for(let Xs=0;Xs<ve;Xs++)Pt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,me.get(E).__webglTexture,B,Pe+Xs),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,me.get(F).__webglTexture,ie,Nt+Xs)),P.blitFramebuffer(Fe,Be,de,be,tt,mt,de,be,P.DEPTH_BUFFER_BIT,P.NEAREST);ce.bindFramebuffer(P.READ_FRAMEBUFFER,null),ce.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(B!==0||E.isRenderTargetTexture||me.has(E)){let Yn=me.get(E),fn=me.get(F);ce.bindFramebuffer(P.READ_FRAMEBUFFER,H0),ce.bindFramebuffer(P.DRAW_FRAMEBUFFER,G0);for(let bn=0;bn<ve;bn++)Pt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Yn.__webglTexture,B,Pe+bn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Yn.__webglTexture,B),qn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,fn.__webglTexture,ie,Nt+bn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,fn.__webglTexture,ie),B!==0?P.blitFramebuffer(Fe,Be,de,be,tt,mt,de,be,P.COLOR_BUFFER_BIT,P.NEAREST):qn?P.copyTexSubImage3D(It,ie,tt,mt,Nt+bn,Fe,Be,de,be):P.copyTexSubImage2D(It,ie,tt,mt,Fe,Be,de,be);ce.bindFramebuffer(P.READ_FRAMEBUFFER,null),ce.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else qn?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(It,ie,tt,mt,Nt,de,be,ve,gt,Ne,bt.data):F.isCompressedArrayTexture?P.compressedTexSubImage3D(It,ie,tt,mt,Nt,de,be,ve,gt,bt.data):P.texSubImage3D(It,ie,tt,mt,Nt,de,be,ve,gt,Ne,bt):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ie,tt,mt,de,be,gt,Ne,bt.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ie,tt,mt,bt.width,bt.height,gt,bt.data):P.texSubImage2D(P.TEXTURE_2D,ie,tt,mt,de,be,gt,Ne,bt);P.pixelStorei(P.UNPACK_ROW_LENGTH,at),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Pn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Or),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ln),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Zo),ie===0&&F.generateMipmaps&&P.generateMipmap(It),ce.unbindTexture()},this.initRenderTarget=function(E){me.get(E).__webglFramebuffer===void 0&&ke.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ke.setTextureCube(E,0):E.isData3DTexture?ke.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ke.setTexture2DArray(E,0):ke.setTexture2D(E,0),ce.unbindTexture()},this.resetState=function(){S=0,A=0,R=null,ce.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var Dt=(...i)=>new L(...i);function Do(i=7){return()=>((i=Math.imul(1664525,i)+1013904223|0)>>>0)/4294967296}function No(i=1e3){let e=[],t=[],n=Do(1307);for(let r=0;r<9300;r++){let o=Dt().setFromSphericalCoords(i,Math.acos(n()*2-1),n()*6.283185);e.push(...o.toArray());let a=.008+Math.pow(n(),8)*.95,l=n()>.4;t.push(a*(l?.76:1),a*.89,a*(l?1:.72))}let s=new rt;return s.setAttribute("position",new ze(e,3)),s.setAttribute("color",new ze(t,3)),new $n(s,new Ls({sizeAttenuation:!1,size:1.25,vertexColors:!0,fog:!1}))}var ps;function Oi(){if(ps)return ps;let i=Do(3691),e=256,t=new Uint8Array(e*e*4);for(let n=0;n<t.length;n++)t[n]=i()*256;return ps=new mn(t,e,e,qt),ps.wrapS=ps.wrapT=Sn,ps.minFilter=ps.magFilter=Lt,ps.needsUpdate=!0,ps}var Uo=`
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
`,yg=`
varying vec3 pos,norm,localP;
void main(){
 pos=(modelMatrix*vec4(position,1.)).xyz;
 norm=normalize(mat3(modelMatrix)*normal);
 localP=normalize(position);
 gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}`;function Mg(i,e,t){let n=new Ke({vertexShader:yg,uniforms:{noiseTex:{value:Oi()},sun:{value:e.clone().normalize()},clock:{value:0}},fragmentShader:Uo+`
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
 }`}),s=new Ge(new Vt(i,192,112),n);if(!t){let r=new Ge(new Vt(i*1.022,192,112),new Ke({vertexShader:yg,side:Bt,transparent:!0,depthWrite:!1,blending:Qn,uniforms:n.uniforms,fragmentShader:`
  varying vec3 pos,norm;uniform vec3 sun;
  void main(){
   vec3 V=normalize(cameraPosition-pos),N=normalize(norm);
   float s=dot(N,V),alt=max(0.,1.022*sqrt(max(0.,1.-s*s))-1.);
   float light=.08+.92*smoothstep(-.22,.21,dot(normalize(N-V*s),normalize(sun)));
   vec3 c=mix(vec3(.34,.62,1.),vec3(.015,.15,.94),smoothstep(0.,.006,alt));
   gl_FragColor=vec4(c,light*exp(-alt*230.));
   #include <colorspace_fragment>
  }`}));s.add(r)}return s}var Tr=(i,e=Dt(.85,.46,.32))=>Mg(i,e,!1),bg=(i,e=Dt(.72,.49,.33))=>Mg(i,e,!0);function Sg(i,e,t,n){let s=e.getObjectByName("Arboretum"),r=new Ba,o=new Ot(1,1);r.setIndex(o.index),r.setAttribute("position",o.attributes.position),r.setAttribute("uv",o.attributes.uv);let a=s.geometry.attributes.position,l=s.geometry.attributes.color,c=[],u=[],h=Do(38626);for(let f=0;f<a.count;f++){if(h()<.24)continue;let m=.87+h()*3.22;c.push(a.getX(f),a.getY(f),a.getZ(f),m),u.push(l.getX(f),l.getY(f),l.getZ(f))}r.setAttribute("branch",new gi(new Float32Array(c),4)),r.setAttribute("tint",new gi(new Float32Array(u),3));let d=new Ge(r,new Ke({uniforms:{time:t,noiseTex:{value:Oi()},angle:n},vertexShader:`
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
   }`}));d.frustumCulled=!1,i.add(d);for(let f of["Aegean","Recess","Travertine","Alabaster","Porcelain"]){let m=e.getObjectByName(f);if(!m)continue;let v=m.material,g=f==="Recess"||f==="Aegean";v.onBeforeCompile=p=>{p.uniforms.noiseTex={value:Oi()},p.vertexShader=`varying vec3 site;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 site=position;`),p.fragmentShader=`uniform sampler2D noiseTex;varying vec3 site;
`+p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    float floorHeight=500.-length(vec2(site.y-500.,site.z));
    float bay=site.x+.95*500.*atan(-site.z,500.-site.y);
    float windows=texture2D(noiseTex,(floor(vec2(bay*.39,floorHeight*.301))+.5)/256.).x;
    float open=1.-smoothstep(.44,.48,abs(fract(bay*.4)-.5));
    diffuseColor.rgb*=.64+.34*texture2D(noiseTex,site.xz*.014+floorHeight*.021).g+.23*smoothstep(2.,16.,floorHeight);
    ${g?`
     diffuseColor.rgb*=.45+windows*.7;
     diffuseColor.rgb+=vec3(.075,.111,.13)*open;
     diffuseColor.rgb+=vec3(.07,.06,.045)*(1.-open);
     if(windows>.835)diffuseColor.rgb+=vec3(.51,.3,.092)*open;
    `:""}`)},v.customProgramCacheKey=()=>f}}var wr=class i extends Ge{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new ct;let n=this,s=t.color!==void 0?new pe(t.color):new pe(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new Kn,h=new L,d=new L,f=new L,m=new Ie,v=new L(0,0,-1),g=new $e,p=new L,x=new L,M=new $e,y=new Ie,w=this.camera,S=new nn(r,o,{samples:c,type:vn}),A=new Ke({name:l.name!==void 0?l.name:"unspecified",uniforms:ch.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});A.uniforms.tDiffuse.value=S.texture,A.uniforms.color.value=s,A.uniforms.textureMatrix.value=y,this.material=A,this.onBeforeRender=function(R,_,b){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(b.matrixWorld),m.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(m),p.subVectors(d,f),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(d),m.extractRotation(b.matrixWorld),v.set(0,0,-1),v.applyMatrix4(m),v.add(f),x.subVectors(d,v),x.reflect(h).negate(),x.add(d),w.position.copy(p),w.up.set(0,1,0),w.up.applyMatrix4(m),w.up.reflect(h),w.lookAt(x),w.far=b.far,w.updateMatrixWorld(),w.projectionMatrix.copy(b.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(w.projectionMatrix),y.multiply(w.matrixWorldInverse),y.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,d),u.applyMatrix4(w.matrixWorldInverse),g.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let D=w.projectionMatrix;M.x=(Math.sign(g.x)+D.elements[8])/D.elements[0],M.y=(Math.sign(g.y)+D.elements[9])/D.elements[5],M.z=-1,M.w=(1+D.elements[10])/D.elements[14],g.multiplyScalar(2/g.dot(M)),D.elements[2]=g.x,D.elements[6]=g.y,D.elements[10]=g.z+1-a,D.elements[14]=g.w,n.visible=!1;let U=R.getRenderTarget(),O=R.xr.enabled,G=R.shadowMap.autoUpdate;R.xr.enabled=!1,R.shadowMap.autoUpdate=!1,R.setRenderTarget(S),R.state.buffers.depth.setMask(!0),R.autoClear===!1&&R.clear(),R.render(_,w),R.xr.enabled=O,R.shadowMap.autoUpdate=G,R.setRenderTarget(U);let k=b.viewport;k!==void 0&&R.state.viewport(k),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),n.material.dispose()}}};wr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function wM(i){if(i.getAttribute("panelDepth"))return;let e=i.getAttribute("position"),t=i.index?.array,n=e.count,s=new Uint32Array(n);for(let c=0;c<n;c++)s[c]=c;function r(c){for(;s[c]!==c;)s[c]=s[s[c]],c=s[c];return c}if(t)for(let c=0;c<t.length;c+=3){let u=r(t[c]);s[r(t[c+1])]=u,s[r(t[c+2])]=u}else s.fill(0);let o=new Float32Array(n).fill(1/0),a=new Float32Array(n).fill(-1/0);for(let c=0;c<n;c++){let u=r(c),h=e.getY(c);o[u]=Math.min(o[u],h),a[u]=Math.max(a[u],h)}let l=new Float32Array(n*2);for(let c=0;c<n;c++){let u=s[c],h=e.getY(c);l[2*c]=(a[u]-h)*1e3,l[2*c+1]=(h-o[u])*1e3}i.setAttribute("panelDepth",new At(l,2))}var AM=`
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
 }`,EM=`
 // Flight direction is -Z. A faint buff along the streamlines softens
 // the forward edges of the carbon tiles, especially around the nose.
 vec2 path=vec2(finishP.x+.31*finishP.y,finishP.z);
 float fibre=finishNoise(path*vec2(7.3,1.2));
 float polish=finishNoise(path*vec2(.74,.28));
 float hot=.39+.61*(1.-smoothstep(-19.,4.,finishP.z));
 diffuseColor.rgb*=1.+hot*(.087*fibre+.079*polish);
 roughnessFactor+=hot*(.073*fibre+.054*polish);`,RM=`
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
 roughnessFactor+=bore*(.056*turn+.049*seam)+.033*heat;`,CM=`
 vec2 crossFlow=mat2(.829,.559,-.559,.829)*finishP.xz;
 float height=finishP.y;
 // The long central tube and the exterior frame are continuous meshes.
 // Each course sheds water downwards from the joint immediately above it.
 float pitch=RING_PERIOD;
 float first=FIRST_RING;
 float course=mod(first-height,pitch);
 float top=min(finishEdges.x,height>=first-pitch&&height<19998.?course:1.e5);
 top=max(0.,top);
 float seam=max(0.,min(finishEdges.y,top));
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
 roughnessFactor+=.103*run+.049*grain+.094*rim*rub;`,Tg=new WeakSet;function wg(i,e){let t=i.material;if(!t?.isMeshStandardMaterial)return;let n=t.name,s,r,o;if(e==="halcyon")if(/Carbon ceramic|Woven graphite/.test(n))s="ceramic",r=EM;else if(/Compressor ring|Milled titanium|Iridium|Pale alloy|\bJet\b/.test(n))s="engine",r=RM;else return;else if(e==="meridian"){let c=n.match(/^(Duplex|Alloy|Iron|Porcelain|Primer|Basalt|Cement)/)?.[1];if(!c)return;wM(i.geometry),o=c==="Iron"||c==="Primer"?"vec3(.14,.24,.31)":c==="Porcelain"?"vec3(.12,.13,.15)":"vec3(.19,.21,.23)";let u=c==="Porcelain";s="runoff"+o,r=CM.replace("RAIN_TINT",o).replace("RING_PERIOD",u?"120.":"90.").replace("FIRST_RING",u?"8120.":"8090.")}else return;if(Tg.has(t))return;Tg.add(t);let a=t.onBeforeCompile,l=t.customProgramCacheKey();t.customProgramCacheKey=()=>l+"-surface-"+s,t.onBeforeCompile=(c,u)=>{a.call(t,c,u);let h=o?`varying vec2 finishEdges;
`:"",d=o?`attribute vec2 panelDepth;
`:"",f=o?"finishP=position*1000.;finishEdges=panelDepth;":"finishP=position;";c.vertexShader=d+h+`varying vec3 finishP;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+f),c.fragmentShader=h+AM+`
`+c.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+r)}}function Ld(i,e){if(e===rd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Eo||e===qa){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Eo)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var ph=class extends Pi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new kd(t)}),this.register(function(t){return new zd(t)}),this.register(function(t){return new Kd(t)}),this.register(function(t){return new Jd(t)}),this.register(function(t){return new jd(t)}),this.register(function(t){return new Hd(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new Wd(t)}),this.register(function(t){return new Xd(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new qd(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new Zd(t)}),this.register(function(t){return new Yd(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new $d(t)}),this.register(function(t){return new Qd(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=hs.extractUrlBase(e);o=hs.resolveURL(c,this.path)}else o=hs.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Mo(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Ig){try{o[Qe.KHR_BINARY_GLTF]=new ef(e)}catch(h){s&&s(h);return}r=JSON.parse(o[Qe.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new cf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case Qe.KHR_MATERIALS_UNLIT:o[h]=new Od;break;case Qe.KHR_DRACO_MESH_COMPRESSION:o[h]=new tf(r,this.dracoLoader);break;case Qe.KHR_TEXTURE_TRANSFORM:o[h]=new nf;break;case Qe.KHR_MESH_QUANTIZATION:o[h]=new sf;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function IM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Fd=class{constructor(e){this.parser=e,this.name=Qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new pe(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],tn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ht(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Li(u),c.distance=h;break;case"spot":c=new pr(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Bi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Od=class{constructor(){this.name=Qe.KHR_MATERIALS_UNLIT}getMaterialType(){return zt}extendParams(e,t,n){let s=[];e.color=new pe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],tn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Xt))}return Promise.all(s)}},Bd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},kd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Le(a,a)}return Promise.all(r)}},zd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Vd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Hd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new pe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],tn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Xt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Gd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Wd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new pe().setRGB(a[0],a[1],a[2],tn),Promise.all(r)}},Xd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},qd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new pe().setRGB(a[0],a[1],a[2],tn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Xt)),Promise.all(r)}},Yd=class{constructor(e){this.parser=e,this.name=Qe.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Zd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Kd=class{constructor(e){this.parser=e,this.name=Qe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Jd=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},jd=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},$d=class{constructor(e){this.name=Qe.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},Qd=class{constructor(e){this.name=Qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==ti.TRIANGLES&&c.mode!==ti.TRIANGLE_STRIP&&c.mode!==ti.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let m of h){let v=new Ie,g=new L,p=new Tn,x=new L(1,1,1),M=new gn(m.geometry,m.material,d);for(let y=0;y<d;y++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,y),l.SCALE&&x.fromBufferAttribute(l.SCALE,y),M.setMatrixAt(y,v.compose(g,p,x));for(let y in l)if(y==="_COLOR_0"){let w=l[y];M.instanceColor=new gi(w.array,w.itemSize,w.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&m.geometry.setAttribute(y,l[y]);pt.prototype.copy.call(M,m),this.parser.assignFinalMaterial(M),f.push(M)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Ig="glTF",Za=12,Ag={JSON:1313821514,BIN:5130562},ef=class{constructor(e){this.name=Qe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Za),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ig)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Za,r=new DataView(e,Za),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Ag.JSON){let c=new Uint8Array(e,Za+o,a);this.content=n.decode(c)}else if(l===Ag.BIN){let c=Za+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},tf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=of[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=of[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=Fo[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let m in f.attributes){let v=f.attributes[m],g=l[m];g!==void 0&&(v.normalized=g)}h(f)},a,c,tn,d)})})}},nf=class{constructor(){this.name=Qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},sf=class{constructor(){this.name=Qe.KHR_MESH_QUANTIZATION}},mh=class extends os{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,m=e*c,v=m-c,g=-2*f+3*d,p=f-d,x=1-g,M=p-d+h;for(let y=0;y!==a;y++){let w=o[v+y+a],S=o[v+y+l]*u,A=o[m+y+a],R=o[m+y]*u;r[y]=x*w+M*S+g*A+p*R}return r}},PM=new Tn,rf=class extends mh{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return PM.fromArray(r).normalize().toArray(r),r}},ti={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Fo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Eg={9728:en,9729:Lt,9984:Al,9985:So,9986:vr,9987:Bn},Rg={33071:wi,33648:ho,10497:Sn},Dd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},of={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ds={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},LM={CUBICSPLINE:void 0,LINEAR:rr,STEP:sr},Nd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function DM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ei({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Un})),i.DefaultMaterial}function Ar(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Bi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function NM(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function UM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function FM(i){let e,t=i.extensions&&i.extensions[Qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ud(t.attributes):e=i.indices+":"+Ud(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Ud(i.targets[n]);return e}function Ud(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function af(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function OM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var BM=new Ie,cf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new IM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Fa(this.options.manager):this.textureLoader=new ka(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Mo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Ar(r,a,s),Bi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Qe.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(hs.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Dd[s.type],a=Fo[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new At(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Dd[s.type],c=Fo[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,v,g;if(f&&f!==h){let p=Math.floor(d/f),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,M=t.cache.get(x);M||(v=new c(a,p*f,s.count*f/u),M=new cr(v,f/u),t.cache.add(x,M)),g=new Ps(M,l,d%f/u,m)}else a===null?v=new c(s.count*l):v=new c(a,d,s.count*l),g=new At(v,l,m);if(s.sparse!==void 0){let p=Dd.SCALAR,x=Fo[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,w=new x(o[1],M,s.sparse.count*p),S=new c(o[2],y,s.sparse.count*l);a!==null&&(g=new At(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,R=w.length;A<R;A++){let _=w[A];if(g.setX(_,S[A*l]),l>=2&&g.setY(_,S[A*l+1]),l>=3&&g.setZ(_,S[A*l+2]),l>=4&&g.setW(_,S[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=Eg[d.magFilter]||Lt,u.minFilter=Eg[d.minFilter]||Bn,u.wrapS=Rg[d.wrapS]||Sn,u.wrapT=Rg[d.wrapT]||Sn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==en&&u.minFilter!==Lt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(v){let g=new Jt(v);g.needsUpdate=!0,d(g)}),t.load(hs.resolveURL(h,r.path),m,void 0,f)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),Bi(h,o),h.userData.mimeType=o.mimeType||OM(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Qe.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Qe.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[Qe.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ls,ln.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new yo,ln.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ei}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[Qe.KHR_MATERIALS_UNLIT]){let h=s[Qe.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new pe(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],tn),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,Xt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Et);let u=r.alphaMode||Nd.OPAQUE;if(u===Nd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Nd.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==zt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Le(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==zt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==zt){let h=r.emissiveFactor;a.emissive=new pe().setRGB(h[0],h[1],h[2],tn)}return r.emissiveTexture!==void 0&&o!==zt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Xt)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Bi(h,r),t.associations.set(h,{materials:e}),r.extensions&&Ar(s,h,r),h})}createUniqueName(e){let t=vt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Cg(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=FM(c),h=s[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[Qe.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Cg(new rt,c,t),s[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?DM(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,m=u.length;f<m;f++){let v=u[f],g=o[f],p,x=c[f];if(g.mode===ti.TRIANGLES||g.mode===ti.TRIANGLE_STRIP||g.mode===ti.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new wa(v,x):new Ge(v,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===ti.TRIANGLE_STRIP?p.geometry=Ld(p.geometry,qa):g.mode===ti.TRIANGLE_FAN&&(p.geometry=Ld(p.geometry,Eo));else if(g.mode===ti.LINES)p=new Ea(v,x);else if(g.mode===ti.LINE_STRIP)p=new lr(v,x);else if(g.mode===ti.LINE_LOOP)p=new Ra(v,x);else if(g.mode===ti.POINTS)p=new $n(v,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&UM(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Bi(p,r),g.extensions&&Ar(s,p,g),t.assignFinalMaterial(p),h.push(p)}for(let f=0,m=h.length;f<m;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Ar(s,h[0],r),h[0];let d=new Ft;r.extensions&&Ar(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=h.length;f<m;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new ct(hd.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ls(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Bi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let d=new Ie;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Aa(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],m=s.samplers[f.sampler],v=f.target,g=v.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,x=s.parameters!==void 0?s.parameters[m.output]:m.output;v.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",x)),c.push(m),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],m=h[2],v=h[3],g=h[4],p=[];for(let M=0,y=d.length;M<y;M++){let w=d[M],S=f[M],A=m[M],R=v[M],_=g[M];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let b=n._createAnimationTracks(w,S,A,R,_);if(b)for(let C=0;C<b.length;C++)p.push(b[C])}let x=new Ua(r,void 0,p);return Bi(x,s),x})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,BM)});for(let f=0,m=h.length;f<m;f++)u.add(h[f]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new xo:c.length>1?u=new Ft:c.length===1?u=c[0]:u=new pt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Bi(u,r),r.extensions&&Ar(n,u,r),r.matrix!==void 0){let h=new Ie;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Ft;n.name&&(r.name=s.createUniqueName(n.name)),Bi(r,n),n.extensions&&Ar(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof ln||d instanceof Jt)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];Ds[r.path]===Ds.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(Ds[r.path]){case Ds.weights:c=Ri;break;case Ds.rotation:c=Ci;break;case Ds.translation:case Ds.scale:c=Ii;break;default:switch(n.itemSize){case 1:c=Ri;break;case 2:case 3:default:c=Ii;break}break}let u=s.interpolation!==void 0?LM[s.interpolation]:rr,h=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let m=new c(l[d]+"."+Ds[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=af(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ci?rf:mh;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function kM(i,e,t){let n=e.attributes,s=new Fn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),a.normalized){let u=af(Fo[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new L,l=new L;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let v=af(Fo[d.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new wn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Cg(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=of[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return nt.workingColorSpace!==tn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${nt.workingColorSpace}" not supported.`),Bi(i,e),kM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?NM(i,e.targets,t):i})}var xi={};async function Pg(){let i=new ph;await Promise.all(Object.entries(packedMeshes).map(async([e,t])=>{let n=t,s=new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip")),{scene:r}=await i.parseAsync(await new Response(s).arrayBuffer(),"");r.updateMatrixWorld(),r.traverse(o=>{o.isMesh&&(o.castShadow=o.receiveShadow=!0,(e==="halcyon"||e==="meridian")&&wg(o,e))}),xi[e]=r,delete packedMeshes[e]}))}function Lg(i){let n=new Uint16Array(524288),s=new L,r=new L(1,.24,-.51).normalize();for(let c=0;c<512*256;c++){let u=(c%512+.5)*Math.PI*2/512-Math.PI,h=((Math.floor(c/512)+.5)/256-.5)*Math.PI;s.set(Math.cos(h)*Math.cos(u),Math.sin(h),Math.cos(h)*Math.sin(u));let d=Math.max(0,r.dot(s)),f=s.y,m=Math.exp(-Math.abs(f+.12)*12),v=f>0?.12*Math.exp(-f*2):.48*Math.exp(-f*f),g=42*d**520+2.8*d**24,p=.13*Math.sin(u*4+Math.sin(h*8))**8,x=[.04+.3*v+m+g+p,.065+.74*v+m+g*.84+p,.12+1.38*v+1.15*m+g*.67+p,1];for(let M=0;M<4;M++)n[4*c+M]=_a.toHalfFloat(x[M])}let o=new mn(n,512,256,qt,vn);o.mapping=bo,o.needsUpdate=!0;let a=new Po(i),l=a.fromEquirectangular(o);return a.dispose(),o.dispose(),l.texture}var{sin:Rn,cos:_i,PI:Oo,exp:zM}=Math,kn=Ks.r,Bo=2*Oo*kn,VM=Bo/8,lf=Dt(1,0,0),hf=[["Mirror Lake","A fleet of little sails crosses the drinking-water reservoir."],["The Forum","The public library opens onto a circular square. The tall buildings across the green are homes."],["The Nurseries","Under the glass roofs, gardeners keep a living collection of seeds from Earth."],["The Harvest","The growing terraces run across the slope. A single train gathers the harvest."],["The Grove","The cherry trees here began with one passenger\u2019s packet of seeds."],["Sunport","People arrive along the axis, then descend through the towers to the inhabited rim."],["The Highlands","Conifers hold the soil around the headwaters. Looking straight up, you can see the nurseries."],["The Upper City","The theatre opens to the sky. On the far side of the wheel, the grain is turning gold."]],Rr=Bo,Ka=(i,e,t)=>Dt(i,kn-(kn-t)*_i(e/kn),-(kn-t)*Rn(e/kn)),gh=i=>Dt(0,_i(i/kn),Rn(i/kn));function vh(i,e){return(i-e*VM+Bo*2.5)%Bo-Bo/2}var Er=(i,e,t)=>zM(-((vh(i,e)/t)**2)),Dg=Dt(-.85,.474,-.56).normalize();function HM(i,e,t){let n=new Ge(new Vt(1,32,18),new Ke({depthWrite:!1,side:Bt,uniforms:{time:e,sun:{value:Dg},angle:t,noiseTex:{value:Oi()}},vertexShader:"varying vec3 ray;void main(){ray=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*ray,1.);gl_Position=p.xyww;}",fragmentShader:Uo+`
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
   }`}));n.frustumCulled=!1,n.renderOrder=-200,i.add(n)}function GM(i){let e=[],t=new jn(3.46,2.91,11.6),n=new Ei({color:16775654}),s=new Ei({color:1258569,metalness:.48,roughness:.19}),r=new zt({color:new pe(3.6,2.1,1)}),o=new Vt(1,24,14),a=l=>Ka(106+10*_i(4*l/kn),l,35+5*_i(5*l/kn)+12*Er(l,6,190));for(let l=0;l<4;l++)for(let c=0;c<6;c++){let u=new Ft;for(let[h,d,f]of[[n,1,0],[s,.47,.15],[r,.051,-.62]]){let m=new Ge(t,h);m.position.y=f,m.scale.set(d===1?1:1.019,d,d===1?1:.96),u.add(m)}if(c===0||c===5){let h=new Ge(o,n);h.position.z=c?5.62:-5.62,h.scale.set(1.72,1.455,4.2),u.add(h)}i.add(u),e.push(h=>{let d=h*24+l*Bo/4-c*12.86;u.position.copy(a(d)),u.up.copy(gh(d)),u.lookAt(a(d-4))})}return l=>e.forEach(c=>c(l))}function WM(i){let e=new Ft,t=[],n=Do(984),s=new zt({color:16774873,side:Et}),r=new rt;r.setAttribute("position",new ze([0,0,-.27,1.23,.07,.16,.34,0,.12,.34,0,.12,0,0,.25,0,0,-.27],3));for(let o=0;o<35;o++){let a=new Ft,l=[];for(let d of[-1,1]){let f=new Ge(r,s);f.scale.x=d,a.add(f),l.push(f)}let c=n()*41,u=n()*64,h=n()*8;e.add(a),t.push(d=>{let f=u+d*8+45,m=38-1.1*d+2*c-40;a.position.copy(Ka(m,f,10+.39*c+4*Rn(d*.43+h))),a.rotation.set(f/kn,-.16,.19*_i(d*.39+h));for(let v of l)v.rotation.z=v.scale.x*(.23+.35*Rn(d*6.5+h*9)*Math.max(0,Rn(.8*d+h)))})}return i.add(e),o=>t.forEach(a=>a(o%68))}function XM(i,e,t){let n=new wr(new Ot,{textureWidth:768,textureHeight:432,multisample:0}),s=new Ie,r={value:new L};e.material=new Ke({uniforms:{noiseTex:{value:Oi()},time:t,projection:{value:s},reflection:{value:n.getRenderTarget().texture},light:r},vertexShader:`
 varying vec3 pt;void main(){pt=position;gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);}`,fragmentShader:Uo+`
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
 }`}),e.castShadow=!1;let o=0;return e.onBeforeRender=(a,l,c)=>{e.visible&&(e.visible=!1,n.onBeforeRender(a,l,c),s.copy(n.material.uniforms.textureMatrix.value).multiply(new Ie().copy(n.matrixWorld).invert()),e.visible=!0)},(a,l)=>{o=a+26;let c=Math.min(Math.abs(vh(a,0)),Math.abs(vh(a,5)),Math.abs(vh(a,7)));e.visible=!0,n.position.copy(Ka(0,o,0)),n.rotation.x=-Oo/2+o/kn,n.updateMatrixWorld(),r.value.copy(l)}}function Ng(){let i=new sn,e=new ct(63,1,.34,4800),t=xi.garden;i.add(t);let n={value:0},s={value:0};HM(i,n,s),Sg(i,t,n,s),i.fog=new is(8031904,.00143);let r=Tr(590,Dt(-1,.29,-.42)),o=No(2500);i.add(r,o);let a=new Ht(16768940,6.65);a.castShadow=!0,a.shadow.autoUpdate=!1,a.shadow.mapSize.set(2048,2048),Object.assign(a.shadow.camera,{left:-226,right:226,top:175,bottom:-180,near:1,far:860}),a.shadow.camera.updateProjectionMatrix(),a.shadow.normalBias=.08,a.shadow.bias=-122e-6;let l=new On(12509183,15504759,.74);i.add(a,a.target,l);let c=new Ht(16766876,.91);i.add(c,c.target);let u=GM(i),h=WM(i),d=XM(i,t.getObjectByName("Lagoon"),n);for(let v of["Living_soils","Arboretum","Grain"]){let g=t.getObjectByName(v);g&&(g.material.onBeforeCompile=p=>{p.uniforms.vegetation={value:Oi()},p.vertexShader=`varying vec3 acre;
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
   `)})}let f=Dt(),m=NaN;return{scene:i,camera:e,update(v,g,p,x,M){let y=x==="explore";n.value=v;let w=je(v/18),S=y?M.walk:-105+430*w,A=S/kn;s.value=A;let R=Rn(A*4+.6),_=y?59+24*R+10*Rn(A*7)-49*Er(S,0,130):89-64*Math.sin(w*Oo*.97)**2,b=y?M.lift:0,C=Math.max(13,39*Er(S,1.26,64),39*Er(S,2.56,64),39*Er(S,5.18,64),39*Er(S,7.62,64),15+10*Er(S,6,170)),D=Math.min(110,Math.max(C,_+b)),U=y?8*Rn(A*3)+M.slide:-8+17*_i(w*5.3),O=y?M.e:.035+.148*Rn(Oo*w*1.73)-.105*_i(w*Oo*2)+.05*p,G=y?M.a:-.4+.64*Rn(w*Oo*.53)+.09*g,k=Dt(-Rn(G)*_i(O),Rn(O),-_i(G)*_i(O)).applyAxisAngle(lf,A);e.position.copy(Ka(U,S,D)),e.up.copy(gh(S)),e.lookAt(k.add(e.position)),r.position.copy(Dt(1800,830,-2550).applyAxisAngle(lf,A+.06*Rn(.125*v))).add(e.position),r.rotation.y=.6+v*19e-5,o.position.copy(e.position),o.rotation.x=A+.121*Rn(.1*v),e.rotateZ(.094*_i(2.8*A));let Z=f.copy(Dg).applyAxisAngle(lf,A);l.position.copy(gh(S)),c.position.copy(gh(S)).add(Dt(-1,0,0)),(!Number.isFinite(m)||Math.abs(m-S)>1.2)&&(m=S,a.target.position.copy(Ka(0,S+60,19)),a.position.copy(a.target.position).addScaledVector(Z,412),a.shadow.needsUpdate=!0),d(S,Z),u(v),h(v)}}}function Ug(i,e,t){let n=new sn,s=new ls(-1,1,1,-1,0,1),r=Array.from({length:5},()=>new nn(1,1,{depthBuffer:!1,type:vn})),o=new Le;e.depthTexture=new hr(e.width,e.height,Ni);let a={zMap:{value:e.depthTexture},clipInfo:{value:new $e},ambient:{value:0},first:{value:e.texture},second:{value:t.texture},source:{value:null},stepSize:{value:o},exposure:{value:1},mixing:{value:0},isFirst:{value:0},clock:{value:0}};r.forEach((d,f)=>a["m"+f]={value:d.texture});let l=d=>new Ke({uniforms:a,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D first,second,source,m0,m1,m2,m3,m4;
   uniform vec2 stepSize;uniform float mixing,isFirst,clock,exposure;
   // Thin diagonal members occasionally produce invalid subpixel highlights on Apple GPUs.
   // Clear those samples before a bad pixel propagates through the halation pyramid.
   vec3 sane(vec3 rgb){
    if(any(isnan(rgb)) || any(isinf(rgb)))return vec3(0.);
    return max(vec3(0.),rgb);
   }
   vec3 plate(vec2 p){
    vec3 a=sane(texture2D(first,p).rgb);
    return mixing>0.?mix(a,sane(texture2D(second,p).rgb),mixing):a;
   }`+d}),c=l(`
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
   }`),u=l(`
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
  }`),h=new Ge(new Ot(2,2),c);return n.add(h),function(f,m,v=1){a.exposure.value=v;let g=e.opticalCamera;if(a.ambient.value=g?(e.contactStrength||0)*(1-f):0,g){let x=Math.tan(g.fov*Math.PI/360);a.clipInfo.value.set(g.near,g.far,x*g.aspect,x)}a.mixing.value=f,a.clock.value=m;let p=e;h.material=c;for(let x of r)x.setSize(Math.max(1,p.width>>1),Math.max(1,p.height>>1)),a.isFirst.value=+(p===e),a.source.value=p.texture,o.set(.91/p.width,.91/p.height),i.setRenderTarget(x),i.render(n,s),p=x;h.material=u,i.setRenderTarget(null),i.render(n,s)}}var Ja=new L;function ni(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Ja.copy(e),Ja[n]=0,Ja.normalize();let c=.5*o/(o+a),u=1-Ja.angleTo(i)/l;return Math.sign(Ja[t])===1?u*c:a/(o+a)+c+c*(1-u)}var ja=class i extends jn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new L,c=new L,u=new L(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=h.length/6,v=new L,g=.5/o;for(let p=0,x=0;p<h.length;p+=3,x+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*r,h[p+1]=u.y*Math.sign(l.y)+c.y*r,h[p+2]=u.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/m)){case 0:v.set(1,0,0),f[x+0]=ni(v,c,"z","y",r,n),f[x+1]=1-ni(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),f[x+0]=1-ni(v,c,"z","y",r,n),f[x+1]=1-ni(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),f[x+0]=1-ni(v,c,"x","z",r,e),f[x+1]=ni(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),f[x+0]=1-ni(v,c,"x","z",r,e),f[x+1]=1-ni(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),f[x+0]=1-ni(v,c,"x","y",r,e),f[x+1]=1-ni(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),f[x+0]=ni(v,c,"x","y",r,e),f[x+1]=1-ni(v,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var zn=Math.PI*2,df=i=>Math.max(0,Math.min(1,i)),uf=i=>{let e=df(i);return e*e*(3-2*e)};function ms(i,e,t,n=0,s=0,r=0){let o=new Ge(e,t);return o.position.set(n,s,r),i.add(o),o}function xh(i,e=0,t=0,n=0){let s=new Ft;return s.position.set(e,t,n),i.add(s),s}var xn=(i,e=3355443,t=42,n={})=>new rs({color:i,specular:e,shininess:t,...n}),ff=i=>new zt({color:i}),qM=(i,e,t=i,n=48)=>new ss(i,t,e,n).rotateX(Math.PI/2);function Fg(i){let e=new Map,t=new pt;function n(r,o,a,l,c,u=1,h=1,d=1,f=0,m=0,v=0){e.has(o)||e.set(o,new Map);let g=e.get(o);g.has(r)||g.set(r,[]),t.position.set(a,l,c),t.rotation.set(m,v,f,"ZXY"),t.scale.set(u,h,d),t.updateMatrix(),g.get(r).push(t.matrix.clone())}function s(){e.forEach((r,o)=>r.forEach((a,l)=>{let c=new gn(l,o,a.length);a.forEach((u,h)=>c.setMatrixAt(h,u)),i.add(c)})),e.clear()}return{add:n,flush:s}}function ko(i,e,t,n=!1,s=!1){let r=[],o=[],a=[];for(let c=0;c<=i;c++)for(let u=0;u<=(s?e-1:e);u++){if(r.push(...t(c/i,u/e)),a.push(c/i,u/e),c>=i||u>=e)continue;let h=c*(s?e:e+1)+u,d=s&&u===e-1?h-u:h+1,f=h+(s?e:e+1),m=f+d-h;o.push(...n?[h,d,f,f,d,m]:[h,f,d,f,m,d])}let l=new rt;return l.setAttribute("position",new ze(r,3)),l.setAttribute("uv",new ze(a,2)),l.setIndex(o),l.computeVertexNormals(),l}function YM(){return new Ke({transparent:!0,depthWrite:!1,blending:Qn,uniforms:{time:{value:0},power:{value:1}},vertexShader:`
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
      }`})}function Og(){let i=xi.halcyon,e=xh(i),t=YM(),n=ff(new pe(3.45,3.78,4.2));n.transparent=!0,n.depthWrite=!1;for(let s of[-1,1]){let r=xh(e,s*2.46,0,21);ms(r,new Ia(1.76,48),n,0,0,.01);for(let o of[1,.54]){let a=new ss(1.76*o,6.1*o,37*o,48,1,!0).rotateX(-Math.PI/2);ms(r,a,t,0,0,18.5*o)}}return i.userData.exhaust=e,i.userData.update=(s,r=1)=>{e.visible=r>.002,n.opacity=uf(r*1.27),t.uniforms.time.value=s,t.uniforms.power.value=r;for(let o of e.children)o.scale.z=(.02+.98*r)*(.993+.007*Math.sin(17*s))},i}var ZM=`
uniform float startU;
uniform float track;
varying vec2 st;
varying float dist;

attribute float radius;
float pitch(float u){
  u=clamp(u,0.,1.);
  return 1.570796327*u*u*(3.-2.*u);
}
vec2 tangent(float u,float base){
  float angle=pitch(u)-base;
  return vec2(cos(angle),sin(angle));
}
void main(){
  float d=position.z-track;
  float h=min(d,1000.*(1.-startU));
  float u=startU+h*.0005;
  float base=pitch(startU);
  float angle=pitch(startU+h*.001)-base;
  float x1=h*.0002692346551,x2=h*.000453089923;
  vec2 centre=.568888889*tangent(u,base)
    +.478628670*(tangent(u+x1,base)+tangent(u-x1,base))
    +.236926885*(tangent(u+x2,base)+tangent(u-x2,base));
  centre=centre*h*.5+(d-h)*vec2(cos(angle),sin(angle));
  float cz=centre.x,cy=centre.y;
  float a=position.x;
  vec3 p=vec3(cos(a)*radius,cy+sin(a)*radius*cos(angle),-cz+sin(a)*radius*sin(angle));
  st=vec2(a,position.z);
  dist=d;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`,KM=`
varying vec2 st;
varying float dist;
uniform float trackOffset;
uniform float rise;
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
  float warm=.37*smoothstep(.33,1.,startU)+.63*smoothstep(.1,1.,rise);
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
}`;function Bg(){let i=new sn,e=new ct(44,1,.08,2700);i.background=new pe(5,4.4,3.9);let t=112,n=[],s=[],r=[];for(let c=0;c<=220;c++)for(let u=0;u<=t;u++){let h=(c-2)*12;if(n.push(u/t*zn,0,h),s.push(34),c>0&&u>0){let d=c*(t+1)+u,f=d-1,m=d-t-1,v=m-1;r.push(v,m,f,f,m,d)}}let o=new rt;o.setAttribute("position",new ze(n,3)),o.setAttribute("radius",new ze(s,1)),o.setIndex(r);let a={startU:{value:0},rise:{value:0},track:{value:0},trackOffset:{value:0}},l=ms(i,o,new Ke({side:Et,uniforms:a,vertexShader:ZM,fragmentShader:KM}));return l.frustumCulled=!1,{scene:i,camera:e,update(c,u=0,h=0){let d=Ss(14+c),f=d.u,m=d.track-Vr,v=df((m-li)/Js);a.startU.value=f,a.rise.value=v,a.track.value=m%12,a.trackOffset.value=m-m%12;let g=Math.sin(Math.PI*f)**2,p=Math.sin(Math.PI*v)**2,x=g*Math.sin(4.61*f);e.fov=52+6*g-26*p,e.position.set(1.89*x+.25*u,1.28-3.37*g+h*.27,0),e.lookAt(.34*x+u*4,2.49+12.2*g+h*3.2,-103),e.rotateZ(.251*x-.064*p+u*.021)}}}function JM(){let i=xn(594199,4343892,108);return i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 ref=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
      float strip=abs(abs(ref.x)-ref.y*.48);
      float lamp=(1.-smoothstep(.011,.045,strip))*smoothstep(.02,.17,ref.y);
      float glass=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);
      outgoingLight+=vec3(.052,.093,.146)*max(0.,ref.y)+vec3(.042,.079,.117)*glass;
      outgoingLight+=vec3(2.65,2.1,1.7)*lamp*max(0.,ref.y);
      outgoingLight+=vec3(.48,.19,.07)*exp(-abs(ref.y)*18.);
      #include <opaque_fragment>
    `)},i}function jM(i){let e=xh(i),t=Fg(e),n=new ja(1,1,1,1,.163),s=new Vt(1,16,10),r=new Vt(1,32,18),o=xn(15328987,6448235,74),a=xn(16446169,6845824,54),l=xn(725273,2171434),c=xn(8881541,11444888,80),u=xn(1385526,526863,10),h=xn(14330734,14982751,57),d=xn(12106423,1513753,11),f=JM(),m=ff(16773065),v=qM(1,1,1,20);function g(_,...b){t.add(n,_,...b)}function p(_,b,C,D,U,O,G,k=0){t.add(s,_,b,C,D,U,O,G,0,k)}let x=(_,b)=>Math.sign(_)*Math.pow(Math.abs(_),b);function M(_,b,C,D=6){let U=ko(D,92,(O,G)=>{let k=_+(b-_)*O,Z=Math.cos(zn*G),V=uf((Z+.07)/.75),ne=x(Math.sin(zn*G),.57),le=x(Z,.52),ye=.86+.15*Math.sin(1.89*k),He=.09*(1-k)**3,ot=(.38+.079*V+.036*(1-Z*Z))*ye;return[ne*ot,-.141+(.4+.25*V-.052*ne**2)*k,(1.063-He)*le]},!1,!0);C.side=Et,t.add(U,C,0,0,0)}M(0,.725,o,8),M(.725,.755,h,1),M(.755,.95,u,3),M(.95,.967,m,1),M(.967,1,h,1);let y=ko(7,92,(_,b)=>{let C=Math.cos(zn*b),D=x(Math.sin(zn*b),.57),U=.38+.079*uf((C+.07)/.75)+.036*(1-C*C),O=Math.cos(.25*zn*_);return[.86*U*D*O,-.141-.066*Math.sin(.25*zn*_),.973*x(C,.52)*O]},!1,!0);t.add(y,o,0,0,0),g(o,0,-.051,0,.594,.181,1.818),g(u,0,.086,0,.686,.186,1.818),g(u,0,.184,.7,.53,.149,.39),g(u,0,.18,.879,.308,.286,.086);for(let _ of[-1,1]){g(u,.306*_,.135,.251,.072,.157,1.128),g(u,.299*_,.218,.686,.092,.228,.409),g(c,.335*_,.218,-.012,.05,.047,.44),t.add(v,h,.384*_,-.043,0,.117,.117,.052,0,0,Math.PI/2),t.add(v,l,.411*_,-.043,0,.088,.088,.025,0,0,Math.PI/2),t.add(v,c,.421*_,-.043,0,.079,.079,.014,0,0,Math.PI/2),p(d,.113*_,.281,-.22,.118,.125,.272,-.19),p(d,.113*_,.273,-.61,.095,.102,.254,.207),p(l,.113*_,.321,-.433,.109,.108,.117),g(h,.113*_,.342,-.68,.133,.012,.025),g(l,.113*_,.31,-.865,.18,.278,.177),g(o,.113*_,.312,-.946,.174,.268,.033),g(c,.113*_,.4,-.819,.15,.025,.056),p(d,.251*_,.3,.357,.086,.109,.182),p(d,.251*_,.3,.103,.079,.09,.154,-.11),p(a,.257*_,.29,.439,.097,.117,.106),g(u,.257*_,.394,.439,.09,.015,.074),g(h,.257*_,.404,.439,.051,.011,.025),g(c,.257*_,.296,-.014,.146,.147,.042),p(u,.265*_,.299,-.096,.074,.057,.103);for(let b=0;b<4;b++)g(l,.22*_+b*.029*_,.3,-.157,.025,.064,.089,0,.36);g(l,.103*_,.449,.293,.057,.033,.45,0,-.1,.229*_),g(c,.116*_,.479,.343,.064,.019,.064,0,-.1,.229*_),g(h,.116*_,.489,.347,.049,.011,.026,0,-.1,.229*_),g(l,.128*_,.399,.075,.276,.042,.059,0,0,_*.13),g(u,.121*_,.43,.51,.074,.092,.12),t.add(v,l,.158*_,.394,.703,.081,.081,.05,0,0,Math.PI/2),t.add(v,c,.177*_,.394,.703,.066,.066,.035,0,0,Math.PI/2),t.add(v,a,.19*_,.394,.703,.051,.051,.02,0,0,Math.PI/2),g(m,.201*_,.391,.703,.004,.02,.045)}g(d,0,.307,.281,.409,.244,.55),p(d,0,.298,.009,.219,.105,.134),g(l,0,.361,.535,.298,.172,.078),t.add(r,a,0,.391,.723,.184,.19,.2),t.add(new Vt(1,32,14,0,zn,0,1.484),l,0,.391,.723,.191,.199,.209,0,-.22),t.add(new Vt(1,32,14,0,zn,0,1.403),f,0,.391,.723,.194,.201,.211,0,-.22),g(l,0,.349,.916,.112,.048,.016),g(c,0,.351,.929,.096,.032,.01),t.add(v,c,0,.425,.074,.064,.064,.049,0,Math.PI/2),t.add(v,h,0,.457,.074,.043,.043,.026,0,Math.PI/2),g(l,0,.439,.261,.105,.029,.112),g(c,0,.457,.26,.072,.019,.079),g(m,0,.468,.27,.055,.005,.014),t.flush();let w=[];for(let _ of[...e.children]){let b=new gn(_.geometry,_.material,_.count*12);b.frustumCulled=!1,b.instanceMatrix.setUsage(ad);let C=Array.from({length:_.count},(D,U)=>{let O=new Ie;return _.getMatrixAt(U,O),O});e.remove(_),e.add(b),w.push({inst:b,poses:C})}let S=new Ie,A=new Ie,R=-10;return function(b){if(!(Math.abs(R-b)<15e-5)){R=b;for(let C=0;C<12;C++){S.makeRotationX(-b),S.setPosition((C%2?1:-1)*1.08,.568,5.725-2.29*Math.floor(C/2));for(let{inst:D,poses:U}of w)for(let O=0;O<U.length;O++)D.setMatrixAt(C*U.length+O,A.multiplyMatrices(S,U[O]))}for(let{inst:C}of w)C.instanceMatrix.needsUpdate=!0}}}function $M(i,e,t){let n={travel:e,sun:t},s=`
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
  `),l=r(`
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
  `),c=(x,M,y=1)=>[2.141*y*Math.cos(x),1.29+2.42*y*Math.sin(x),M];ms(i,ko(154,1,(x,M)=>c(x*zn,-8.11+16.9*M)),o),ms(i,ko(1,1,(x,M)=>[(x-.5)*4.4,-.354,-8.1+16.85*M]),a),ms(i,ko(1,1,(x,M)=>[(x-.5)*4.5,-.45+4.26*M,-8.02]),l);let u=xn(9140064,14860940,59),h=xn(15123333,15976855,88),d=xh(i,0,1.307,-8.018);ms(d,new dr(.818,.014,10,120),h),ms(d,new dr(.781,.022,10,120),u),ms(d,new dr(1.154,.008,10,120),h);let f=Fg(i);function m(x,M,y,w){let S=ko(140,10,(A,R)=>{let _=zn*A,b=R*zn,C=.84+.17*Math.sin(_);return c(_,x+C*Math.cos(b)*M,.969+y/2.2+C*Math.sin(b)*M*.6)});w.side=Et;for(let A=-3;A<=3;A++)f.add(S,w,0,0,A*2.29)}m(-.043,.095,.014,xn(11383990,8493474,37)),m(.017,.043,-.042,xn(3159356,12758164,67)),m(.035,.007,-.087,ff(new pe(.88,.556,.279))),m(.062,.026,-.033,xn(16380646,13803875,73));let v=xn(1516341,4473924,62),g=xn(14987371,9927506,75),p=new ja(1,1,1,2,.21);for(let x=0;x<6;x++)for(let M of[-1,1]){let y=5.725-x*2.29;f.add(p,v,1.08*M,-.12,y,.529,.51,.706),f.add(p,g,1.08*M,.093,y,.544,.022,.68),f.add(p,v,1.08*M,.259,y,.438,.416,.527)}f.flush()}function QM(i){let e=new Set;i.traverse(t=>{let n=t.material;if(!n?.isMeshPhongMaterial||e.has(n))return;e.add(n);let s=n.onBeforeCompile,r=n.customProgramCacheKey();n.customProgramCacheKey=()=>r+"-pearl",n.onBeforeCompile=(o,a)=>{s.call(n,o,a),o.fragmentShader=o.fragmentShader.replace("#include <opaque_fragment>",`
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
      `)}})}function eb(i){let e=10661,t=()=>(e=e*16807%2147483647)/2147483647,n=new rt,s={value:0},r=[];for(let a=0;a<318;a++)r.push((t()-.5)*3.33,t()*2.65+.297,11.8*t()-7.89);n.setAttribute("position",new ze(r,3));let o=new $n(n,new Ke({transparent:!0,depthWrite:!1,blending:Qn,uniforms:{time:s},vertexShader:`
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
      }`}));return i.add(o),s}function kg(){let i=new sn,e=new ct(53,1,.027,40);i.background=new pe(198169);let t={value:0},n={value:.58},s=eb(i);$M(i,t,n);let r=jM(i);QM(i),i.add(new On(11785215,2301488,.379));let o=new Ht(16768175,1.93);o.position.set(-1.3,.83,-1.99),i.add(o);let a=new Ht(13363711,.77);a.position.set(-2,2.9,1.51),i.add(a);let l=new Ht(16760420,1.22);l.position.set(1.32,.14,-.345),i.add(l);let c=new Li(16764288,12.38,9);c.position.set(.06,1.3,-7.38),i.add(c);let u=new Li(16772038,2.85,5.33);return i.add(u),{scene:i,camera:e,update(h,d=0,f=0){let m=df(h/14),v=Ss(h);r(Math.atan2(v.push,9.80665)),s.value=h,t.value=v.track/143,n.value=.43+.79*m,u.position.set(1.58*Math.cos(3.51*m),1.57,7-13*m),o.intensity=1.39+.87*m,l.intensity=.94+.47*Math.sin(2.53*t.value);let g=Math.sin(Math.PI*m)**2,p=Math.sin(zn*m),x=7.35-m*11.24;e.fov=46.32+8.4*g,e.position.set(.527*p+.088*d,1.737+.685*g-.427*m+f*.079,x),e.lookAt(-.966*p+.45*d,1.384-.94*g+f*.335,x-3.28),e.rotateZ(-.025*p+.011*d)}}}var Us=i=>(i=je(i),i*i*(3-2*i)),zg=6,_h=12,tb=12.1,nb=13.75,ib=14.5;function yh(i){let e=Ss(47+i),t=Math.PI,n=e.pitch;i<zg&&(n=Math.atan2(e.radial,e.airEast)-Math.PI/12*Us(i/5.9)),i>=_h&&(n=.279087044404635*Math.PI/180*(1-Us((i-_h)/(tb-_h))));let s=(m,v)=>Us((i-m)/.13)*(1-Us((i-v+.12)/.12)),r=s(zg,_h)*e.thrust/6.83647180049+s(nb,ib)*.55,o=e.altitude/1e3,a=e.distance/1e3,l=Us(i/6.7),c=Us((i-6.7)/8.7),u=2.16+.12*l-1.14*c,h=.035+.041*l+.153*c-.084*Math.sin(Math.PI*c),d=110-22*l-16*Us((i-7.95)/2.85)+45*Us((i-10.9)/4.4),f=[0,-.55-1.65*l+2.2*c,-3.1*c];return{roll:t,pitch:n,thrust:r,altitude:o,travel:a,az:u,el:h,d,focus:f}}var xw=Math.PI*2;function sb(i){let e={noiseTex:{value:Oi()},height:{value:10},travel:{value:0},sunAngle:{value:.21},time:{value:0}},t=new Ge(new Vt(1,32,16),new Ke({uniforms:e,side:Bt,depthWrite:!1,vertexShader:"varying vec3 ray;void main(){ray=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}",fragmentShader:Uo+`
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
  }`}));return t.frustumCulled=!1,t.renderOrder=-500,i.add(t),e}function Vg(){let i=new sn,e=new ct(48,1,.25,4e4),t=new Ht(16765843,4.7),n=new Ht(8634367,1.38);return t.position.set(-.9,.22,-1),n.position.set(.81,.17,.32),i.add(t,n,new On(12899583,10538751,1.05)),{scene:i,camera:e,u:sb(i)}}function Hg(){let{scene:i,camera:e,u:t}=Vg(),n=new Ft;for(let s of xi.meridian.children)n.add(s.clone());return n.scale.setScalar(1e3),n.position.y=-8e3,i.add(n),i.fog=new is(5402001,48e-6),{scene:i,camera:e,update(s,r,o){let a=Ss(31+s),l=s/16;t.sunAngle.value=.23,t.height.value=a.height/1e3,t.travel.value=0;let c=-.59+l*1.14,u=1660-1280*l+520*Math.exp(-l*13)+65*Math.sin(l*5.5);e.position.set(Math.sin(c)*u,a.height-8e3+215*Math.exp(-l*16),Math.cos(c)*u),e.lookAt(Math.sin(c+Math.PI-.52*Math.atan(.445*e.aspect)+r*.065)*u+e.position.x,e.position.y+u*(.19-l*.27+.064*o),Math.cos(c+Math.PI-.52*Math.atan(.445*e.aspect)+r*.065)*u+e.position.z),e.rotateZ(.14-.18*l)}}}function Gg(){let{scene:i,camera:e,u:t}=Vg(),n=Og();return i.add(n),e.fov=37,{scene:i,camera:e,orbit:{radius:22,center:Dt()},markers:()=>[Dt(0,0,-21),Dt(-3.16,2.66,-7.2),Dt(12.39,2.65,15.18),Dt(2.46,0,21)].map(s=>n.localToWorld(s)),update(s,r,o,a){let l=yh(s);n.rotation.set(l.pitch,0,l.roll,"YXZ"),n.userData.update(s,l.thrust),t.height.value=l.altitude,t.travel.value=900*Math.asinh(l.travel/1500),t.sunAngle.value=.86;let c=l.d*Math.max(1,.91/e.aspect);e.position.setFromSphericalCoords(c,Math.PI/2-l.el-.055*o,l.az+.093*r),e.lookAt(...l.focus)}}}function Wg(){let i=new sn,e=new ct(4.35,1,50,48e4),t=bg(1737.4,Dt(-.92,.18,.035));t.rotation.set(0,.73,.13),i.add(t,No(29e4));let n=Tr(6371,Dt(.32,.63,.49));return i.add(n),{scene:i,camera:e,update(s,r,o){let a=-.32+.014*s+.012*r;e.position.set(Math.sin(a)*1890,0,Math.cos(a)*1890);let l=Dt(Math.cos(a),0,-Math.sin(a)).multiplyScalar(.91926).addScaledVector(e.position.clone().normalize(),-.39365),c=e.position.clone().normalize().multiplyScalar(.91926).addScaledVector(Dt(Math.cos(a),0,-Math.sin(a)),.39365);e.up.copy(c),e.lookAt(e.position.clone().add(l).addScaledVector(c,.01+o*.004)),e.rotateZ(-.145),n.position.copy(e.position).addScaledVector(l,384400).addScaledVector(c,9510-1570*s),n.rotation.y=.5+.002*s}}}var{sin:Mt,cos:Qa,abs:yi,PI:Sh,exp:Xg,max:Vn,min:Vo,hypot:pf,floor:ki}=Math,yt=i=>i<=0?0:i>=1?1:i*i*(3-2*i);function Th(i){return()=>(i=i*16807%2147483647)/2147483647}var rb=Th(7001),qg=Uint8Array.from({length:256*256},()=>256*rb()),ii=new mn(qg,256,256,xr);ii.wrapS=ii.wrapT=Sn;ii.magFilter=ii.minFilter=Lt;ii.needsUpdate=!0;var Mh=(i,e)=>qg[(i&255)+((e&255)<<8)]/255;function St(i,e){let t=ki(i),n=ki(e),s=yt(i-t),r=yt(e-n);return(1-s)*((1-r)*Mh(t,n)+r*Mh(t,n+1))+s*((1-r)*Mh(t+1,n)+r*Mh(t+1,n+1))}function bh(i,e,t=7){let n=0,s=.5;for(let r=0;r<t;r++){let o=1-yi(St(i,e)*2-1);n+=o*o*s,s*=.48;let a=i*1.61+e*1.33+10;e=e*1.61-i*1.33,i=a}return n}function ob(i,e){let t=pf(i,e);if(t<.43)return 8;let n=bh(i*.085+7,e*.082-14),s=Vo(t*.34,1),r=2.35+4.95*n,o=8-Vn(t-.42,0)*.57+(n-.52)*3.9*s+1.1*s*bh(i*.34,e*.34,3)-.49*s;return 8+yt((t-.43)/.41)*(Vo(7.99,Vn(r,o))-8)}function ec(i){return .48*Mt(.73*i)+.18*Mt(i*1.5+1)+.22*Mt(i*.24)}function ab(i,e){return Vn(0,yi(i-ec(e))-.12-.087*St(i*9,e*2)-.018*Mt(16*e))}var Fs=-4.04,zo=[[.346,.635],[.233,.399],[.163,.321],[.099,.139],[.044,0]];function Cr(i,e){return .54*i+.014*Mt(54*i+e)+.009*Mt(121*i-2*e)+.006*Mt(207*i+3*e)+.013*(St(i*194,e*16)-.5)}function $a(i,e){return e===4?0:.013*Mt(i*72-3*e)+.009*(St(i*102,e*13)-.5)+.005*Qa(i*179+e)}function mf(i){return .118*Mt(5*(i-.346))**2-.175*yt((i-.65)/.46)}function cb(i,e){let t=e-Fs;if(i<-.128||i>4.84||t>1.89||t<-4.2)return 0;let n=.026+.37*yt((yi(t)-.09)/.49),s=.46*St(i*3.2,e*4.7)+.38*St(i*8,e*9.1)+.16*St(i*17,e*24),r=.115*(St(e*12,i*3)-.5)+.052*(St(e*49,i*5)-.5),o=.364+.53*t+.79*t*t+n*(s-.5)+r,a=yt((i-o+.163)/.179)*yt((1.55-yi(t))/.94)*yt((1.89-i)/.89),l=yt((i-.42-.78*(t+.33)**2+1*s)/1.55)*yt((i-.61)/.34)*yt((4.6-i)/2.48),c=yt((i-.7+.7*s)/1.31)*yt((3.4-yi(t+1.48))/1.7)*yt((4.75-i)/1.98),u=Vn(.66*a*(.926+.168*St(6*i,3*e)+r),(.47+s*.41)*l,(.43+s*.47+.365*St(i*2.8,e*1.95))*c),h=yi(t-mf(Vn(.346,i))),d=(1-yt((h-.114)/.235))*(1-yt((i-.98)/.27));if(!d)return u;let f=0,m=.022*(St(i*26,e*43)-.46)+.012*(St(i*53,e*97)-.5);for(let v=0;v<4;v++){let[g,p]=zo[v],x=g+Cr(t,v)+.038*(St(t*19,v*2)-.48);f=Vn(f,(p-.012+m+$a(t,v))*yt((i-x+.033)/.034))}return i>.32&&(f+=yt((i-.32)/.18)*(.079*(i-.346)+yt((h-.03)/.053)*(.058+s*.095))),u+(f-u)*d}function lb(i,e){let t=Vo(ab(i,e),Vn(0,pf(i-.066,e-Fs)-.179)),n=.61*bh(i*.63+17,e*.59-10,6)+.39*St(i*.84,e*.91),s=(1-Xg(-t*3))*(.014+.115*n)+Vn(0,t-.33)*(.046+.28*n),r=.18+(1.16+3.25*bh(i*.22-24,e*.22+17))*yt((yi(e)-8)/14),o=.94+1.27*St(i*.23,e*.33),a=cb(i,e);return Vn(Vo(s,o),a)+r*yt((-e-10)/11)-.005}var hb=`
 varying vec3 vP, vN;
 void main(){
  vP=(modelMatrix*vec4(position,1.)).xyz;
  vN=normalize(normal);
  gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
 }
`,Os=`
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
`,wh=`
 gl_FragColor=vec4(sRGBTransferEOTF(vec4(max(col,.0),1.)).rgb,1.);
 #include <colorspace_fragment>
`,ub=Os+`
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
  `+wh+"}",db=Os+`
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
  `+wh+"}";function Yg(i){let e=new sn,t=new ct(i?53:46,1,.013,460),n={value:0},s=u=>new Ke({uniforms:{uNoise:{value:ii},uT:n},defines:i?{VALLEY:1}:{},vertexShader:hb,fragmentShader:u,side:Et}),r=new Ge(new Vt(310,48,24),s(ub));e.add(r);let o=i?404:392,a=new Ot(2,2,o,o),l=a.attributes.position;for(let u=0;u<l.count;u++){let h=l.getX(u),d=-l.getY(u),f=i?h*(3+34*h**6):h*(15+90*h**4),m=i?d*(7+20*d**4):d*(15+90*d**4);l.setXYZ(u,f,i?lb(f,m):1.38+(ob(f,m)+2.55*yt((pf(f,m)-16)/26)-1.38)*yt((Vn(yi(f),yi(m))-7.65)/3.5),m)}a.computeVertexNormals();let c=s(db);return e.add(new Ge(a,c)),{scene:e,camera:t,shader:s,uT:n,ground:c,geom:a}}function fb(i,e,t,n){let s=new rt;s.setAttribute("position",new ze(e,3)),s.setAttribute("color",new ze(t,3));let r=new $n(s,new Ke({uniforms:{size:{value:n}},transparent:!0,depthWrite:!1,blending:Qn,vertexColors:!0,vertexShader:`varying vec3 vC; uniform float size;
   void main(){vC=color;vec4 q=modelViewMatrix*vec4(position,1.);
    gl_PointSize=clamp(size/-q.z,3.,size*.37);
    gl_Position=projectionMatrix*q;}`,fragmentShader:`varying vec3 vC; void main(){vec2 j=(gl_PointCoord-.5);float r=dot(j,j);
   gl_FragColor=vec4(vC*(.34*exp(-26.*r)+1.7*exp(-250.*r)),1.);
   #include <colorspace_fragment>
  }`}));return i.add(r),r}function pb(i,e){let t={value:1};for(let n=0;n<2;n++){let s=new Ot(2,2,201,201),r=s.attributes.position;for(let l=0;l<r.count;l++){let c=r.getX(l),u=-r.getY(l),h=c*(24+127*c**4),d=u*(24+127*u**4),f=.54*St(.27*h,.35*d)+.27*St(.61*h,.67*d)+.19*St(1.43*h,1.24*d);r.setXYZ(l,h,(n?7.49:6.39)+(f-.48)*(n?.87:1.42),d)}s.computeVertexNormals();let o=e(Os+`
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
   }`);o.uniforms.ceiling=t,n&&(o.defines.HIGH=1),o.transparent=!0,o.depthWrite=!1,o.forceSinglePass=!0;let a=new Ge(s,o);a.renderOrder=n+1,i.add(a)}return t}function mb(i,e){let t=new Ke({uniforms:{uNoise:{value:ii},uT:e},depthWrite:!1,transparent:!0,vertexShader:`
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
   }`}),n=new gn(new Ot(1,1),t,112);for(let s=0;s<112;s++){let r=s%4,o=ki(s/4);n.setMatrixAt(s,new Ie().makeScale((o+.21*r+.5)/28,1,1).setPosition(-.395+.0414*(r%2),8.037,.17-.087*ki(r/2)))}return n.renderOrder=3,i.add(n),n}function Zg(){let{scene:i,camera:e,uT:t,shader:n}=Yg(!1),s=xi.meridian,r=[];s.traverse(h=>{h.isMesh&&h.name.startsWith("08")&&r.push(h),!(!h.isMesh||!h.name.startsWith("Aiguille"))&&(h.material.onBeforeCompile=d=>{d.uniforms.granite={value:ii},d.vertexShader=`varying vec3 bedrock;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
bedrock=position;`),d.fragmentShader=`varying vec3 bedrock;uniform sampler2D granite;
`+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
     normal=normalize(normal+vec3((grit-.5)*.48,(crag-.5)*.24,(chips-.5)*.21));`)})});let o=pb(i,n),a=mb(i,t),l=fb(i,[-.004975,18,0],[2.8,1.67,.62],860);l.renderOrder=4;let c=new Ht(16768937,5.65);return c.position.set(12,11.9,-6.9),c.target.position.set(0,8,0),c.castShadow=!0,c.shadow.mapSize.set(2048,2048),Object.assign(c.shadow.camera,{left:-1.16,right:1.16,top:1.18,bottom:-1.05,near:7,far:19}),c.shadow.camera.updateProjectionMatrix(),c.shadow.bias=-58e-6,c.shadow.normalBias=59e-5,c.shadow.autoUpdate=!1,c.shadow.needsUpdate=!0,i.add(s,c,c.target,new On(12047871,9806518,1.07)),i.fog=new is(9874109,.011),{scene:i,camera:e,markers:()=>[new L(-.004975,18,0),new L(0,13,0),new L(.6,8.02,.6),new L(-.302,11.55,.302)],orbit:{radius:10,center:new L(0,12.64,0)},update(h,d,f,m){t.value=m==="explore"?performance.now()*.001:h,o.value=m==="explore"?.29:1,l.visible=m!=="explore",l.material.uniforms.size.value=m==="cover"?815:608;let v=m==="film",g=v?Vo(1,h/17):.5;for(let R of r)R.position.z=v?.0068*h:0;let p=v?.49-1.17*g+.026*d:.36+.099*Mt(h*.075)+.086*d,x=v?1.31*Xg(2.88*(.23*g+2.07*g**3-1.3*g**5)):24+.37*Qa(h*.125);v&&x<2.5&&(c.shadow.needsUpdate=!0),a.visible=x<5||m==="explore";let M=v?8+x*(.126+.25*Mt(Sh*g)+.147*g):10.91+.32*Mt(h*.106),y=Qa(p),w=-Mt(p);e.position.set(x*Mt(p),M,x*Qa(p));let S=m==="cover"?(.16+.083*(1-yt((e.aspect-.5)/.63)))*e.aspect*x:0,A=v?1-yt(g/.44):0;e.lookAt(.403*A-S*y,v?7.872+.215*yt(g/.55)+x*(.128+.089*g)+f*.045:11.14+f*.23,.431*A-S*w)}}}function gb(i,e){let t={uniforms:{tDiffuse:{value:null},textureMatrix:{value:null},color:{value:null}},vertexShader:`
   varying vec3 vP,vN;
   varying vec4 point;
   uniform mat4 textureMatrix;
   void main(){
    point=textureMatrix*vec4(position,1.);
    vP=(modelMatrix*vec4(position,1.)).xyz;
    vN=vec3(0.,1.,0.);
    gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
   }`,fragmentShader:`#define VALLEY 1
`+Os+`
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
   }`},n=new wr(new Ot(14,40),{textureWidth:704,textureHeight:396,multisample:0,shader:t});Object.assign(n.material.uniforms,{uT:e,uNoise:{value:ii}}),n.rotation.x=-Sh/2,i.add(n)}function vb(i,e,t,n){let s=n.attributes.position,r=n.parameters.widthSegments,o=r+1;function a(p,x){let M=0,y=r,w=0,S=r;for(;y-M>1;){let U=M+y>>1;s.getX(U)<p?M=U:y=U}for(;S-w>1;){let U=w+S>>1;s.getZ(U*o)<x?w=U:S=U}let A=M+w*o,R=(p-s.getX(A))/(s.getX(A+1)-s.getX(A)),_=(x-s.getZ(A))/(s.getZ(A+o)-s.getZ(A)),b=s.getY(A+1),C=s.getY(A+o),D=R+_<1?(1-R-_)*s.getY(A)+R*b+_*C:(R+_-1)*s.getY(A+o+1)+(1-_)*b+(1-R)*C;return n.attributes.normal.getY(A)<.32?0:D}let l=new Uint8Array(1024*2048),c=new mn(l,1024,2048,xr);c.magFilter=c.minFilter=Lt,c.needsUpdate=!0,t.uniforms.uShade={value:c};let u=Th(9183),h=new Ot(1,1).translate(0,.5,0),d=new Ke({side:Et,uniforms:{uT:e,uNoise:{value:ii}},vertexShader:`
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
    `+wh+"}"}),f=new gn(h,d,84e3),m=new Ie,v=new pe,g=0;for(let p=0;p<104e3&&g<84e3;p++){let x=4.3-16.5*u(),M=ec(x)+(.12+3.13*u()**1.53)*(u()<.5?-1:1),y=a(M,x);if(y<.002||y>1.32+u()*.31||St(M*7,x*9)<.105||yi(x-Fs-mf(Vn(.346,M)))<.14&&M<1.25&&M>-.038||x<-2.25&&x>-8.4&&M>.03&&M<3.41&&y>.14&&y<.59&&u()<.38)continue;let w=St(M*1.72,x*2.89)+u()*.48+y*.32>.95,S=(.024+.047*u())*(w?1.2:1),A=S*(w?.53+u()*.52:.81+u()*.54);m.makeScale(A,S,+w).setPosition(M,y-.009,x),f.setMatrixAt(g,m);let R=M*128+512,_=(x+12.5)*(2048/18),b=ki(390*S),C=Vn(1,ki(A*44));for(let O=0;O<b;O++){let G=ki(_+O)*1024+ki(R+.24*O);for(let k=-C;k<=C;k++){let Z=225*(1-O/b)*(1-yi(k)/(C+1));Z>l[G+k]&&(l[G+k]=Z)}}let D=.07+.92*St(M*2.23,x*2.27),U=(.52+u()*.68)*(.57+St(M*1.64,x*1.22))*(w?.83:1)*(.63+.45*St(M*.84,x*.47));v.setRGB(.045+D*.244,.234+D*.218,.228-D*.064).multiplyScalar(U),f.setColorAt(g,v),g++}f.count=g,i.add(f)}function xb(i,e){let t=Th(5519),n=[],s=[],r=[],o=[];function a(x,M,y){let w=n.length/3;for(let S=0;S<=M;S++)for(let A=0;A<=x;A++){let R=A/x,_=S/M,[b,C,D,U,O,G]=y(R,_);n.push(b,C,D),s.push(R,_),r.push(U,O,G);let k=w+S*(x+1)+A;A<x&&S<M&&o.push(k,k+1,k+x+1,k+1,k+x+2,k+x+1)}}a(36,75,(x,M)=>{let y=(x-.5)*(.106+.023*Mt(15*M)),w=.346+(1-M)*.74+Cr(y,0)*M;return[w,.637+.079*(w-.346)+.004*Mt(28*M)+$a(y,0)*M**6,Fs+y+mf(w),M*57,-1,1]});for(let x=0;x<4;x++){let[M,y]=zo[x],[w,S]=zo[x+1],A=Math.sqrt(2*(y-S)/.00981),R=[0,-.022,.004,.017,.026];for(let _=0;_<15;_++){let b=_<5?1:_<9?.69:.38,C=_<5?(_-2)*.022:(t()-.5)*.141,D=(.017+t()*.018)*b*(1+.053*x),U=.01*(t()-.5),O=.026*(t()-.5),G=(.009+t()*.016)*(1.52-b);a(10,31,(k,Z)=>{let V=C+(k-.5)*D*(1+.46*Z),ne=R[x]+V,le=R[x+1]+V*(x===3?1.22:.91)+O*.47,ye=ne+(le-ne)*Z+.004*Mt(k*5+12*Z+_)*Z*Z,He=M+Cr(ne,x)+U,ot=w+Cr(le,x+1)+U,ut=He+(ot-He)*Z-G*Mt(Z*Sh)-.004*Mt(7*k+3*_+Z*11)*Z,it=y+.011+$a(ne,x),K=it-(it-S+.012-$a(le,x+1))*Z*Z+.003*Mt(ye*147+x*3);return[ut,K,Fs+ye,A*Z+_*11.3+x*3.6,b,_+x*9]})}}let l=new rt;for(let[x,M,y]of[["position",n,3],["uv",s,2],["flow",r,3]])l.setAttribute(x,new ze(M,y));l.setIndex(o);let c=new Ke({uniforms:{uT:e,uNoise:{value:ii}},side:Et,transparent:!0,forceSinglePass:!0,depthWrite:!1,vertexShader:`
   attribute vec3 flow;
   varying vec3 vP,vN,f;
   varying vec2 st;
   void main(){
    st=uv;f=flow;vP=position;vN=normal;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:Os+`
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
   }`}),u=new Ge(l,c);u.renderOrder=1,i.add(u);let h=new gn(new Ot(1,1),new Ke({uniforms:{uT:e,uNoise:{value:ii}},transparent:!0,depthWrite:!1,vertexShader:`
   varying vec3 vP,vN;
   varying vec2 st;
   varying float drift;
   void main(){
    st=uv-.5;vP=instanceMatrix[3].xyz;vN=normal;
    drift=dot(vP,vec3(133.,102.,57.));
    vec4 p=viewMatrix*vec4(vP,1.);
    p.xy+=vec2(instanceMatrix[0].x,instanceMatrix[1].y)*st;
    gl_Position=projectionMatrix*p;
   }`,fragmentShader:Os+`
   varying vec2 st;
   varying float drift;
   void main(){
    vec2 a=st*vec2(6.,5.)+drift-vec2(.29,.97)*uT;
    float boil=fbm(a+fbm(a*1.71-uT*.18));
    float mist=smoothstep(.22,.74,boil)*(1.-smoothstep(.052,.49,length(st)+.19*(boil-.44)));
    vec3 c=mix(vec3(.29,.408,.459),vec3(.92,.883,.81),boil+.24*st.y);
    gl_FragColor=vec4(c,mist*.45);
    #include <colorspace_fragment>
   }`}),72),d=new Ie;for(let x=0;x<72;x++){let M=1+ki(x/18),[y,w]=zo[M],S=(t()-.49)*.137,A=(.043+.111*t())*(M===4?1.57:1);d.makeScale(A,A*(.67+t()*.61),1),d.setPosition(y+Cr(S,M)-.013-t()*.037,w+.009+A*(t()-.47)*.29,Fs+S+.034),h.setMatrixAt(x,d)}h.frustumCulled=!1,h.renderOrder=3,i.add(h);let f=new rt,m=[],v=[];for(let x=0;x<3600;x++){let M=x%4+1,[y,w]=zo[M],S=(t()-.5)*.115,A=(M===4?1.24:.84)*(.23+.77*t()**2);m.push(y+Cr(S,M)-.012,w+$a(S,M)+.008,Fs+S+.017),v.push(-.026*t()*A,(.014+.022*t())*A,.041*(t()-.42)*A,t())}f.setAttribute("position",new ze(m,3)),f.setAttribute("velocity",new ze(v,4));let g=new $n(f,new Ke({uniforms:{uT:e},transparent:!0,depthWrite:!1,vertexShader:`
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
   }`}));g.renderOrder=4,i.add(g);let p=new gn(new La(1),new Ke({vertexShader:`
   varying vec3 vP,vN;
   void main(){
    vP=(instanceMatrix*vec4(position,1.)).xyz;
    vN=normalize(mat3(instanceMatrix)*normal);
    gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
   }`,fragmentShader:Os+`
   void main(){
    float mineral=fbm(vec2((vP.x+vP.z)*53.,vP.y*166.));
    vec3 col=vec3(.068,.128,.151)+vec3(.27,.23,.19)*mineral*(.6+.62*vN.y);
    col+=.07*max(.0,-vN.z);
    `+wh+"}"}),132);for(let x=0;x<132;x++){let M=1+ki(x/33),[y,w]=zo[M],S=(.029+.078*t())*(t()>.55?1:-1),A=.006+.025*t();d.makeRotationY(t()*6.28).scale(new L(A*1.34,A*.86,A*.82)),d.setPosition(y+Cr(S,M)+t()*.046+(M<4?.013:0),w-.012+.01*Mt(x*1.22),Fs+S+.006),p.setMatrixAt(x,d)}i.add(p)}function _b(i,e){for(let t=0;t<3;t++){let n=e(Os+`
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
   }`);n.transparent=!0,n.depthWrite=!1,n.forceSinglePass=!0;let s=new Ot(12,18,96,164).rotateX(-Sh/2),r=s.attributes.position;for(let a=0;a<r.count;a++)r.setY(a,.042*(St(r.getX(a)*2.4+t*11,r.getZ(a)*2.6)-.5));let o=new Ge(s,n);o.position.set(0,.018+t*.031,-4.5),o.renderOrder=t+2,i.add(o)}}function yb(i){let e=Th(4598),t=new Ge(new rt,new zt({color:2635319,side:Et})),n=Array.from({length:9},()=>[e(),e(),e()]),s=new ze(new Float32Array(n.length*54),3);return t.geometry.setAttribute("position",s),t.frustumCulled=!1,i.add(t),(r,o,a)=>{for(let l=0;l<n.length;l++){let[c,u,h]=n[l],d=ec(o-1.36)*.65+Mt(r*.24-1.16)*1.83+c*.36-.24,f=a+.067+u*.14+.022*Mt(.88*r+6*h),m=o-.94-h*.56,v=.004+.011*Mt(8*r+h*12)*Vn(0,Mt(r*1.34+h*4));for(let g=0;g<2;g++){let p=l*18+g*9,x=g?1:-1;s.setXYZ(p,d-.007,f,m),s.setXYZ(p+1,d+.007,f,m),s.setXYZ(p+2,d+.004,f+v*.61,m+x*.009),s.setXYZ(p+3,d-.007,f,m),s.setXYZ(p+4,d+.004,f+v*.61,m+x*.009),s.setXYZ(p+5,d-.004,f+v*.56,m+x*.009),s.setXYZ(p+6,d-.004,f+v*.56,m+x*.009),s.setXYZ(p+7,d+.004,f+v*.61,m+x*.009),s.setXYZ(p+8,d-.013,f+v-.004,m+x*.024)}}s.needsUpdate=!0}}function Kg(){let{scene:i,camera:e,shader:t,uT:n,ground:s,geom:r}=Yg(!0);gb(i,n),vb(i,n,s,r),xb(i,n),_b(i,t);let o=yb(i);return{scene:i,camera:e,update(a,l,c,u){n.value=a;let h=u==="film",d=h?Vo(1,a/13):.5+.49*Mt(a*.083),f=3.82-6.34*d,m=.214+.64*d*d+.083*d+.03*c;e.position.set(.79*ec(f)+.045*l,m,f),e.lookAt(.71*ec(f-1.85)+.05*l,m*.73-.046,f-2.51),e.rotateZ(.034*Qa(d*6.9+.2)),o(a,f,m)}}}var Eh=2*Math.PI,Hn=Math.sin,vs=Math.cos,Mb=Math.sqrt,gs=Math.abs,et=(i=0,e=0,t=0)=>new L(i,e,t),Tt=12831696,_n=16776695,Ve=5464948,un=1843756,$t=14264682,si=15846017,vf=16775129,Jg=16751426,gf=(i,e,t)=>i+(e-i)*t;function Rh(i){return Math.max(0,Math.min(1,i))}function jt(i){let e=Rh(i);return e*e*(3-2*e)}function xf(i){return()=>(i=i*16807%2147483647)/2147483647}function yn(i,e=0,t=0,n=0){let s=new Ft;return i.add(s),s.position.set(e,t,n),s}function jg(){let i=new Map,e=new pt,t=et(0,1,0),n=[new rs({specular:3552566,shininess:30}),new zt,new rs({specular:11172153,shininess:50})],s=[new jn,new ss(1,1,1,24),new Vt(1,12,8),new ss(1,1,1,8),new Da(1,0)],r=new pe(.001,.002,.004);function o(d,f,m,v,g,p,x,M,y,w,S=0){let A=d.id+":"+f+":"+S;i.has(A)||i.set(A,{parent:d,kind:f,paint:S,data:[]}),e.position.set(m,v,g),e.scale.set(p,x,M),w?.isQuaternion?e.quaternion.copy(w):Array.isArray(w)?e.rotation.set(...w):e.rotation.set(0,0,w||0),e.updateMatrix(),i.get(A).data.push([e.matrix.clone(),new pe(y).add(r)])}let a=(d,...f)=>o(d,0,...f),l=(d,f,m,v,g,p,x,M,y)=>o(d,1,f,m,v,g,p,g,x,M,y),c=(d,...f)=>o(d,2,...f);function u(d,f,m,v,g,p=v){let x=et(...m).sub(et(...f)),M=et(...f).addScaledVector(x,.5);a(d,...M.toArray(),v,x.length(),p,g,new Tn().setFromUnitVectors(t,x.normalize()))}function h(){for(let{parent:d,kind:f,paint:m,data:v}of i.values()){let g=new gn(s[f],n[m],v.length);v.forEach(([p,x],M)=>{g.setMatrixAt(M,p),g.setColorAt(M,x)}),g.castShadow=m!==1,g.receiveShadow=m!==1,d.add(g)}i.clear()}return{box:a,pipe:l,beam:u,orb:c,part:o,finish:h}}function $g(i,e){let t=new sn,n=new ct(i,16/9,.3,e);t.background=new pe(66052);let s=new Ht(16773595,3.1);t.add(s,s.target,new On(9479637,9403244,.4));let r=No(e*.75);return t.add(r),{scene:t,camera:n,sun:s,sky:r}}function bb(i){let e=xf(724),t=Float32Array.from({length:65536},()=>e()*2-1);function n(u,h){let d=Math.floor(u),f=Math.floor(h),m=d+256*f&65535,v=jt(u-d),g=jt(h-f);return gf(gf(t[m],t[m+1&65535],v),gf(t[m+256&65535],t[m+257&65535],v),g)}function s(u,h){let d=gs(u),f=jt((d-5)/62),m=Math.max(0,d-70)*(1-.91*jt((d-1180)/635)),v=1-.9*jt((d-210)/940),g=gs(n(u*.0013,h*.0013))*.42+gs(n(u*.004,h*.004))*.29+v*(gs(n(u*.01,h*.01))*.15+gs(n(u*.023,h*.023))*.08+gs(n(u*.048,h*.048))*.06),p=m*(.21+.16*n(u*7e-4,h*7e-4))*(1.24-g)+f*(5+v*(9*n(u*.014,h*.019)+4*n(u*.038,h*.037)+1.3*n(u*.115,h*.11))),x=(.1+.5*f)*n(u*.42,h*.38);return(p+x)*(1-.95*jt((100-h)/55)*jt((h+230)/76)*jt((85-u)/50)*jt((u+70)/50))}let r=new Uint8Array(512*512*4);for(let u=0;u<512*512;u++){let h=u%512,d=Math.floor(u/512),f=184+52*n(h*.11,d*.11)+70*(e()-.5),m=Math.min(255,f);r.set([m,e()*255,e()*255,e()*255],u*4)}let o=new mn(r,512,512,qt);o.wrapS=o.wrapT=Sn,o.generateMipmaps=!0,o.magFilter=Lt,o.minFilter=Bn,o.anisotropy=2,o.needsUpdate=!0;let a=new rs({vertexColors:!0,map:o,bumpMap:o,bumpScale:.55,specular:855052,shininess:4});a.onBeforeCompile=u=>{let h=qe.shadowmap_pars_fragment.replace("return mix( 1.0, shadow, shadowIntensity );",`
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
  `)};let l=118,c=148;for(let u=-1;u<21;u++){let h=new Ot(1,1,c,l),d=h.attributes.position,f=h.attributes.uv,m=new Float32Array(d.count*3),v=[];for(let p=0;p<26;p++){let x=5+70*e()**3;v.push([(e()>.5?1:-1)*(x+15+230*e()**2),-u*1e3-900*e()-50,x])}for(let p=0;p<d.count;p++){let x=d.getX(p)*2,M=.5+d.getY(p),y=24*x+1810*x**3,w=-1e3*u-(u===0?235*M+765*M**3:1e3*M),S=s(y,w)-jt((-w-14435)/2750)*390-Math.max(0,-18e3-w)*.29,A=0;if(gs(y)<450)for(let[C,D,U]of v){if(gs(y-C)>1.22*U||gs(w-D)>1.22*U)continue;let O=Mb((y-C)**2+(w-D)**2)/U;S+=jt(Math.min(M,1-M)*14)*U*(.058*Math.exp(-((O-1)**2)*85)-.22*(1-jt((O-.3)/.66))),A-=.055*(1-jt(O/.99))}d.setXYZ(p,y,S,w),f.setXY(p,y/18,w/18);let R=s(y-6,w+2.4)-s(y,w),_=.14*n(y*.04,w*.04)+.08*n(y*.18,w*.18)+.1*n(y*.008,w*.008),b=Math.max(.045,.405+_+A)*(1-.61*jt((R-1)/3));m.set([b*.94,b*.945,b],p*3)}h.setAttribute("color",new At(m,3)),h.computeVertexNormals();let g=new Ge(h,a);g.receiveShadow=!0,i.add(g)}return s}function Sb(i,e,t){let{box:n,pipe:s,orb:r,beam:o}=i,a=yn(e);for(let h=0;h<11;h++){let d=23+t()*17,f=14-h*14,m=5+t()*10,v=2.2+t()*1.6;s(a,d,m*.5,f,v,m,h%3?_n:Ve),r(a,d,m,f,v,v*.64,v,Tt);for(let g=0;g<6;g++)s(a,d,m*(.16+g*.16),f,v+.09,.12,g===4?si:un);for(let g=0;g<2;g++)s(a,d-v-.15,m*.55,f+g*.42,.12,m*1.09,Ve);for(let g=0;g<5;g++){let p=g*.34;n(a,d-v*vs(p),m*.5,f+v*Hn(p),.12,m,.1,Tt)}h%2&&n(a,d-v-.45,m-.45,f,.3,.25,.25,vf,0,1)}for(let h=0;h<4;h++)n(a,17+h*.46,2,-60,.33,.37,160,h%2?_n:$t);for(let h=0;h<14;h++){let d=-11*h;n(a,17.6,1,d,2.75,2.2,.26,Ve),n(a,13,1.42,d,2.8,2.7,6.3,t()>.5?Tt:Ve);for(let f=0;f<12;f++)n(a,11.54,1.65,d-2.7+f*.48,.11,1.9,.14,un);n(a,11.48,.68,d,.15,.19,4.8,si)}for(let h=0;h<16;h++){let d=55+h%2*19,f=-30-22*Math.floor(h/2),m=4+9*t();n(a,d,m*.5,f,16,m,18,Ve);for(let v=0;v<5;v++)n(a,d-8,m*.5,f-7+v*3.5,.42,m-1,3.4,Tt),n(a,d-8.31,m*.7,f-7+v*3.5,.3,.41,2.97,v%3?un:vf,0,v%3?0:1),n(a,d-7+3*v,m+.5,f,1+t(),1,13,t()>.5?Ve:Tt);if(h%4===0){let v=m+15;for(let g of[-.69,.69])n(a,d+g,v/2,f,.12,v,.17,Tt);for(let g=0;g<16;g++)o(a,[d-.69,v-g*1.4,f],[d+.69,v-(g+1)*1.4,f],.09,Ve);n(a,d,v,f,1.5,.3,.3,Jg,0,1)}}for(let h=0;h<30;h++){let d=-19-h%3*20,f=9-Math.floor(h/3)*15,m=3.1;n(a,d,m*.5,f,.55,m,.55,Ve);let v=yn(a,d,m,f);v.rotation.z=.68,n(v,0,0,0,12,.14,10,Tt);for(let g=0;g<6;g++)for(let p=0;p<5;p++)n(v,-5+g*2,0,-4+p*2,1.95,.24,1.96,1520218);for(let g=0;g<6;g++)n(v,-5+g*2,-.13,0,.025,.03,10,si);n(v,0,-.15,0,12,.15,.17,_n);for(let g of[-1,1])o(v,[0,-1.22,0],[g*4.2,-.14,0],.1,Ve)}let l=yn(e,9,2,-15);s(a,9,1,-15,2.8,2,Ve);for(let h=0;h<3;h++)s(a,9,1.85-.34*h,-15,2.85,.16,h===1?si:un);s(l,0,.25,0,1.6,.5,Tt);let c=yn(l,0,1,0),u=yn(c,0,6,0);for(let[h,d]of[[c,6],[u,4.7]]){for(let f of[-1,1])n(h,0,d*.5,f*.46,.48,d,.28,14649906),n(h,-.29,d*.5,f*.46,.11,d*.87,.24,un),s(h,.51,d*.46,f*.51,.1,d*.75,Tt),s(h,.51,d*.26,f*.51,.17,d*.45,Ve);for(let f of[-1,1])s(h,0,0,f*.7,.29,.14,si,[Math.PI/2,0,0]);s(h,0,0,0,.6,1.34,Ve,[Math.PI/2,0,0])}n(u,0,4.8,0,1,.6,1.5,un);for(let h=0;h<3;h++)n(u,0,5.16,h*.5-.5,.85,.7,.28,Tt);return h=>{l.rotation.y=.13+.32*Hn(h*.38),c.rotation.z=.13+.12*Hn(h*.57),u.rotation.z=1.65+.31*vs(h*.57)}}function Qg(i,e){let{box:t}=i,n=yn(e),s=new pe(6.2,1.38,.16),r=new pe(1.8,3.65,5.1);t(n,0,0,0,2.62,1.75,6.22,Ve),t(n,0,.07,0,2.26,1.83,6,_n),t(n,0,-1,0,2.95,.27,6.3,un);for(let o of[-1,1]){t(n,1.32*o,0,0,.09,1.59,5.9,Tt),t(n,1.39*o,.12,0,.09,1.22,5.8,Ve),t(n,1.46*o,.1,0,.082,1.04,5.61,_n),t(n,1.49*o,-.025,0,.041,.08,5.62,$t),t(n,1.31*o,.797,0,.092,.496,6.06,_n,o*.78),t(n,1.52*o,.1,0,.025,.19,5.68,Ve);for(let a=0;a<5;a++)t(n,1.54*o,.1,a-2,.038,.076,.94,a===0||a===4?s:si,0,1),t(n,1.49*o,.1,a-2,.028,1.05,.032,Ve);for(let a of[-1,1])t(n,1.38*o,0,a*2.86,.31,1.54,.15,$t);t(n,1.41*o,-.57,0,.16,.18,5.8,si),t(n,0,.04,3.13*o,2.46,1.66,.12,Tt),t(n,0,.04,3.21*o,2.18,1.43,.08,2437183);for(let a of[-1,1]){t(n,a*1.27,-.01,3.05*o,.26,2.17,.27,$t);for(let l of[-1,1])t(n,a*1.26,.84*l,3.14*o,.34,.27,.16,Ve),t(n,a*1.26,.84*l,3.24*o,.22,.07,.07,l>0?r:s,0,1)}t(n,0,-.36,3.255*o,2.18,.14,.03,$t);for(let[a,l,c,u,h]of[[.635,.08,3.26,_n,0],[.51,.055,3.33,$t,2],[.445,.047,3.381,Ve,0],[.393,.025,3.411,s,1],[.32,.024,3.438,2502201,0]])i.part(n,3,0,.13,c*o,a,l,a,u,[Math.PI/2,Math.PI/8,0],h);for(let a=0;a<8;a++){let l=a*Eh/8;t(n,.55*vs(l),.13+.55*Hn(l),3.339*o,.057,.042,.034,Ve,l)}t(n,0,.13,3.461*o,.336,.083,.04,$t);for(let a of[-1,1])t(n,a*.205,.13,3.46*o,.067,.202,.051,_n);for(let a of[-1,1]){t(n,a*.79,-.57,3.295*o,.38,.2,.092,Ve),t(n,a*.83,-.57,3.36*o,.21,.12,.055,un),t(n,a*.88,.22,3.335*o,.044,1.03,.04,Ve),t(n,a*.728,.11,3.296*o,.052,.86,.048,s,0,1);for(let l=0;l<3;l++)t(n,a*.88,.1+.25*(l-1),3.363*o,.112,.054,.046,$t);for(let l=0;l<6;l++)t(n,(l*.113+.32)*a,-.36,3.295*o,.058,.135,.033,un,-.42)}}for(let o=0;o<4;o++)t(n,0,1.015,-2.28+1.52*o,2.25,.074,1.48,_n);t(n,0,1.044,0,.61,.059,5.9,Ve);for(let o of[-1,1])t(n,o*.96,1.045,0,.11,.069,6.03,$t),t(n,o*.21,1.08,0,.05,.047,5.95,s,0,1);for(let o=0;o<21;o++)t(n,0,1.087,o*.27-2.7,.31,.041,.1,Tt);return n}function e0(){let{scene:i,camera:e,sun:t,sky:n}=$g(43,7e4),s=xf(971),r=jg(),{box:o,beam:a,pipe:l,part:c}=r,u=bb(i),h=et(-2.55,1,.96),d=Tr(690,h);i.add(d),t.intensity=4.3,t.color.setHex(16774370),t.castShadow=!0,t.shadow.mapSize.set(2048,2048),Object.assign(t.shadow.camera,{left:-118,right:191,top:70,bottom:-74,near:1,far:390}),t.shadow.camera.updateProjectionMatrix(),t.shadow.bias=-17e-5,t.shadow.normalBias=.024;let f=Sb(r,i,s),m=yn(i),v=qi.length;o(m,0,.23,3,8.2,.73,9.5,Ve),o(m,0,1.27,2.5,6.1,1.9,4.8,un);for(let S of[-1,1]){o(m,S*3.27,1.04,2.2,.64,1.97,6.6,_n),o(m,S*3.27,1.99,2.2,.69,.13,6.65,$t),o(m,S*2.16,2.61,4.025,1.2,1.41,.16,_n),o(m,S*2.16,2.61,4.14,.96,1.15,.12,Ve);for(let A=0;A<6;A++)o(m,S*2.16,2.21+A*.16,4.23,.78,.07,.1,A===0?si:un);for(let A=0;A<10;A++)o(m,S*(.21+A*.29),1.2,4.96,.145,1.29,.24,Ve);o(m,1.95*S,2.82,-v/2,.82,.84,v+8,Ve),o(m,1.93*S,3.27,-v/2,.72,.08,v+8,Tt),o(m,1.92*S,3.32,-v/2,.29,.06,v+8,$t),o(m,1.1*S,2.42,-v/2,.65,.1,v+8,Ve),o(m,2.51*S,2.72,-v/2,.29,.92,v+8,_n),o(m,2.55*S,3.18,-v/2,.4,.09,v+8,si),o(m,2.57*S,2.44,-v/2,.27,.06,v+8,$t);for(let A=0;A<34;A++){let R=-360-A*417,_=S*35,b=u(_,R)+2;o(m,_,b-12,R,6.2,25,31,un),o(m,_,b+.82,R,7.6,.9,31,Tt);for(let C=0;C<5;C++){let D=R-12+C*6;o(m,_,b+3.3,D,5.4,4,5.87,C%3?_n:Ve),o(m,_-S*2.76,b+3.3,D,.23,2.55,4.69,un),o(m,_-S*2.78,b+1.68,D,.24,.45,5.87,$t),o(m,_,b+5.56,D,4.25,.51,3.43,Ve)}o(m,_,b+7.5,R+14,.46,13,.46,Ve),o(m,_,b+14,R+14,.67,.85,.67,Jg,0,1);for(let C=0;C<3;C++)a(m,[_-S*2,b+.67,R+12+C*.5],[S*5,0,R+12+C*.5],.3,Ve)}}for(let S=0;S>=-v;S-=12){o(m,0,2.3,S,5.25,.42,1,Ve),o(m,0,2.12,S,4.76,.44,.85,Tt);for(let A of[-1,1])o(m,1.82*A,.55,S,.64,3.4,.72,Ve),o(m,2*A,.18,S,1.52,.75,1.88,Tt)}let g=yn(i);for(let S=-30;S<145;S++){let A=-S*2;o(g,0,2.26,A,4.6,.26,.29,Tt);for(let R of[-1,1]){o(g,2.31*R,2.81,A,.26,.89,1.85,Tt),o(g,2.48*R,2.81,A,.13,.63,1.59,un),o(g,1.58*R,2.84,A,.14,.66,1.94,$t);for(let _=0;_<6;_++)o(g,2.55*R,2.81,A-.65+_*.26,.1,.48,.22,$t);o(g,1.18*R,2.44,A,.42,.16,1.84,$t),o(g,1.22*R,2.55,A,.21,.08,1.86,Tt),S%6===0&&(a(g,[1.84*R,1.94,A],[1.84*R,.3,A-3],.15,Ve),a(g,[1.84*R,.3,A-3],[1.84*R,2,A-6],.15,Ve),o(g,2.45*R,3.32,A,.31,.12,.37,vf,0,1))}}for(let S=0;S<3400;S++){let A=(6+s()**2*166)*(s()>.5?1:-1),R=10-(S<1600?s()*300:s()*v),_=s()**5*.95+.07;c(i,4,A,u(A,R)+.05,R,_,_*(.31+s()*.56),_*1.35,s()>.52?8486521:9539209,[.22,s()*Eh,s()*.32])}let p=Qg(r,i);r.finish();let x=new Ta(new vo({transparent:!0,blending:Qn,depthWrite:!1})),M=new Uint8Array(4096*4);for(let S=0;S<4096;S++){let A=(S%64-31.5)/32,R=(Math.floor(S/64)-31.5)/32,_=A*A+R*R,b=Math.min(1,4*Math.exp(-120*_)+.42*Math.exp(-9*_));M.set([255,255,255,255*b],S*4)}x.material.map=new mn(M,64,64),x.material.map.magFilter=Lt,x.material.map.needsUpdate=!0,x.material.color.setRGB(4.1,1.28,.22),x.position.set(0,1.2,3.4),p.add(x);let y=new ur([et(-6.5,7,14),et(-3.2,5.52,12.7),et(2,6.8,17),et(19,25,63),et(77,104,210),et(123,174,373),et(105,129,261),et(19,30,67),et(-1.3,7.62,15),et(-4.3,6.55,12.6),et(-12,4.6,32)]);function w(S,A,R,_){let b=Math.max(0,S-1.5-qi.time),C=-nu(S).d-qi.v*b;p.position.set(0,3.76-.81*b*b,C);let D=Rh(S/15),U=y.getPoint(D),O=Rh((1.25-e.aspect)*1.3),G=1+Math.max(0,1.16-e.aspect)*.92,k=jt((U.y-8)/88);x.material.opacity=k,x.scale.setScalar(.044*U.length());let Z=U.y-.81*b*b+R,V=U.x+1.4*A;e.position.set(V,Z,C+U.z*G),e.lookAt(.23*V*(1-O)+A*.8,3.9+.105*(Z-5)+R-.81*b*b,C-U.z*(.42+k*.22)*(1-.55*O)),e.rotateZ(.03+.114*k+.034*Hn(.53*S)),t.target.position.set(0,0,C-65),t.position.copy(t.target.position).addScaledVector(h,50),g.position.z=Math.max(-v+288,Math.min(-58,-Math.floor(-C/12)*12)),d.position.copy(e.position).add(et(-4550,4180,-39200)),n.position.copy(e.position),f(S)}return{scene:i,camera:e,update:w}}var Ah=7438737;function Tb(i,e,t){let{box:n,pipe:s,beam:r,orb:o}=i,a=[Math.PI/2,0,0],l=yn(e,535,-1190,651);l.rotation.set(.64,.26,-.51);for(let d=0;d<7;d++){let f=84-d*51;s(l,0,0,f,29,51,Ve,a),s(l,0,0,f,30,38,d%2?si:_n,a,d%2?2:0);for(let m=0;m<7;m++)s(l,0,0,f-22+m*7,31,.95,m%4?Ah:un,a);for(let m=0;m<18;m++){let v=Eh*m/18;n(l,31.5*vs(v),31.5*Hn(v),f,2.45,2.5,52,m%2?Tt:Ve,v),n(l,33*vs(v),33*Hn(v),f-11+t()*18,4.35,5.6,t()*8+4,m%3?Ah:si,v)}for(let m of[-1,1]){let v=yn(l,0,0,f);v.rotation.z=.26+.08*Hn(d),n(v,0,m*131,0,4,201,41,Tt);for(let g=0;g<14;g++){let p=m*(40+g*13.62);n(v,0,p,0,5.15,13.1,37,d%2?5053717:3089192),n(v,-2.8,p,0,.8,.72,38,d%2?10043172:Ve),g<6&&n(v,-2.97,p+4,0,.8,.46,36,10042898,0,1)}for(let g of[-1,1])n(v,0,m*132,20*g,5.5,209,1.6,Ve);for(let g=0;g<3;g++){let p=22+g*7.5;n(l,p,-28*m,f,6.3,6.3,50,Ve)}}}for(let d=0;d<7;d++){let f=Eh*d/7;s(l,19*vs(f),19*Hn(f),112,7.6,16,Ve,a),o(l,19*vs(f),19*Hn(f),120,7.3,7.3,7,Tt),s(l,19*vs(f),19*Hn(f),118,7.8,1.5,$t,a)}let c=yn(l,-81,-44,-115);for(let d of[-1,1]){n(c,0,d*7,0,120,2,3,_n);for(let f=0;f<14;f++)r(c,[-60+9*f,-7,0],[-51+9*f,7,0],1.2,Ah),r(c,[-60+9*f,7,0],[-51+9*f,-7,0],1.2,Ah)}let u=yn(c,-54,0,0);s(u,0,0,0,7.2,15,un,a),s(u,0,0,8,5.5,2,Tt,a);let h=yn(u,0,43,0);s(h,0,0,0,6,13,Ve,a),s(h,0,0,7.4,4,2,si,a);for(let d of[u,h]){for(let f=-1;f<=1;f++)n(d,0,21,f*4,6,42,2,13400867),s(d,-3,20,f*4,1,36,Ve);for(let f=0;f<9;f++)n(d,0,7+f*3.4,0,6.5,.74,10,Ve)}n(h,0,44,0,9,11,14,Tt);for(let d of[-1,1])n(h,0,53,5*d,8,12,2,Ve);return d=>{u.rotation.z=.46+.42*Hn(.28*d),h.rotation.z=1.43-.35*vs(.24*d)}}function t0(){let{scene:i,camera:e,sun:t,sky:n}=$g(39,7e4);e.near=1.35,e.updateProjectionMatrix();let s=jg(),r=xf(8334),o=yn(i),a={center:et(),radius:Ks.r},l=xi.habitat;o.add(l);let c=l.getObjectByName("Rotor")||l;l.traverse(M=>{if(!M.isMesh)return;let y=M.material;y.name.includes("Atmosphere")&&(M.castShadow=M.receiveShadow=!1,y.depthWrite=!1,y.side=Un,y.transparent=!0,y.opacity=.092),y.name.includes("reserve")&&(y.emissiveIntensity=.45,y.map.anisotropy=4),y.name==="Lagoon"&&(y.emissiveIntensity=.75)});let u=Tb(s,i,r),h=Tr(11120,et(.94,.06,.88));h.position.set(13200,17e3,-21400),i.add(h);let d=new Ht(10405887,1.22);d.position.set(-3,.8,-1.2),i.add(d),t.color.setHex(16772558),t.intensity=4.12,t.position.set(1670,104,1620),t.castShadow=!0,t.shadow.mapSize.set(2048,2048),Object.assign(t.shadow.camera,{left:-566,right:566,top:566,bottom:-566,near:1450,far:3100}),t.shadow.camera.updateProjectionMatrix(),t.shadow.bias=-17e-5,t.shadow.normalBias=.23;let f=new Li(16772294,28e4,650,2);i.add(f);let m=new pr(16772555,48e4,975,1.09,.33);m.position.set(277,-66,218),m.target.position.set(0,440,0),m.castShadow=!0,m.shadow.mapSize.set(1536,1536),Object.assign(m.shadow.camera,{near:220,far:975}),m.shadow.camera.updateProjectionMatrix(),m.shadow.bias=-16e-5,m.shadow.normalBias=.16,i.add(m,m.target);let v=[];for(let M=0;M<3;M++){let y=yn(o);for(let w=0;w<5;w++){let S=Qg(s,y);S.position.z=-6.6*w}s.pipe(y,0,0,6,1.93,6,$t,[Math.PI/2,0,0]),s.pipe(y,0,0,9,1.5,1.8,Ve,[Math.PI/2,0,0]);for(let w of[-1,1])s.box(y,w*7,0,6.5,12,.17,5,2306897);v.push(y)}s.finish();let g=new ur([et(-505,-2280,1650),et(-318,-1810,1120),et(160,-1290,840),et(431,-778,632),et(282,-330,430),et(191,-42,205),et(222,241,71)]),p=new ur([et(80,-43,-38),et(-5,-51,-53),et(-12,-76,-50),et(-48,-32,-63),et(-58,154,-42),et(-118,333,12),et(-183,437,51)]);function x(M,y,w,S){c.rotation.z=kr(M).angle,u(M);let A=S==="explore"?0:Rh(M/17),R=1+Math.max(0,1.16-e.aspect)*.8;e.position.copy(g.getPoint(A)).multiplyScalar(1+(R-1)*(1-jt((A-.3)/.42)));let _=1-.82*jt(A);e.position.x+=y*48*_,e.position.z+=w*36*_,e.up.set(0,0,1),e.lookAt(p.getPoint(A)),e.rotateZ(.22-.46*jt((A-.12)/.76)),n.position.copy(e.position),h.rotation.y=7292e-8*M;for(let b=0;b<v.length;b++){let C=v[b];C.position.set((b-1)*46,21*Hn(b*3.8),395+b*204-M*(8.4+b*1.2)),C.rotation.z=1.23*b+.03*M,b===0&&(C.position.set(-426+27*M,-1340+36*M,947-20*M),C.rotation.set(.76,-.16,.24))}}return{scene:i,camera:e,update:x,orbit:a,markers:()=>[o.localToWorld(et(0,0,76)),c.localToWorld(et(-500,0,0)),c.localToWorld(et(0,328,0)),o.localToWorld(et(209,-59,-81))]}}var Gt=[[0,"cabin","Twelve seats","Halcyon  /  Passenger cabin","There are twelve of us aboard. I can hear the man in front of me breathing. Somewhere inside the mountain, the coils switch on."],[14,"tunnel","Through the mountain","Meridian  /  Evacuated bore","The tunnel turns us skyward."],[31,"coast","The coast","Meridian  /  Vertical ascent","My hands lift off my lap."],[47,"bank","The turn","Halcyon  /  18 km","We meet the air. A little pressure under the wings turns us towards the horizon. Only then do the engines light."],[62,"meridian","A timetable to orbit","Meridian  /  Earth terminal","We\u2019re in orbit. Down there, another crew is loading the next departure. The most remarkable thing about this mountain is that it keeps a timetable."],[79,"lunar","The Moon supplies the bricks","Lunar surface  /  14 km of track","See those rails? Fourteen kilometres of open track. The machines here dig aluminium out of the rock and send it up to the shipyards."],[94,"city","Between two worlds","Cis-lunar space  /  Orbital works","The first factory made parts for the second. Now they\u2019re building a city for ten thousand people. Nine tenths of its mass came from the Moon."],[111,"home","A port becomes a home","Habitat  /  The inhabited ring","My daughter came here on one of the early flights. She brought a packet of seeds. Today, for the first time, I sat in the shade of one of her trees."],[129,"river","The Earth breathes","Earth  /  The watershed","Back home, there\u2019s a valley where they would have mined the metal for these walls. Look what\u2019s growing there instead."],[142,"earthset","Our Pale Blue Dot","Earthset  /  Lunar horizon","It takes generations to build a cathedral. Sometimes, you have to go a long way to see what you\u2019ve built."]];var Ab={meridian:[["Exit \xB7 18 km","The passenger ship meets the air at 780 m/s. The dynamic pressure is 37.1 kPa. Fast freight leaves at 3,000 m/s and sees 549 kPa."],["Vacuum tube \xB7 68 m","Earth turns under each flight. The slower passenger ship drifts 7.82 m west by the time it reaches the top. Freight drifts 2.13 m. At latitude 28.5\xB0 the tube curves gently between them, ending 4.97 m west of vertical."],["Summit \xB7 8 km","The coils end here. The last ten kilometres of the climb are in free fall. Four main columns carry the frame into the rock. Their centres form a square 1.2 km across at the base."],["Open lattice","The freestanding frame narrows to 120 m across at the crown. Inside it, sections of liner about 30 m long need room to expand while the joints hold a vacuum. The model groups small bays for visibility."]],bank:[["Nose \xB7 1 m radius","At 3 km/s the freight nose would see an estimated 1.73 MW/m\xB2 at exit and 8.63 MJ/m\xB2 over the climb in the simple heating model."],["Passenger deck","Twelve seats in six pairs. The black visor marks the top of the cabin. The visor faces downrange at exit and stays on the inside of the turn until it faces Earth."],["Wing \xB7 490 m\xB2","The lifting area includes the fuselage. The 16 m root chord belongs to the section estimate in C3. The artist chose a 24.88 m span including the edge lights."],["Hydrolox \xB7 452.3 s","The passenger flight assumes up to 6.84 MN in vacuum. The engines throttle back to limit thrust acceleration to 5 g. After a sixteen-minute coast they restart for 2.7 seconds. The two nozzles are illustrative."]],city:[["Transfer hub","Inbound containers approach along the spin axis. The non-rotating dock isolates orbital traffic from the turning rim."],["Deck \xB7 500 m","A 44.87 s revolution gives a nominal 1 g. The chosen radius, 320 m axial width and layout are illustrative."],["Spokes","Eight trussed connections rotate with the inhabited ring. The detailed load paths and radiation shielding remain open."],["Solar collectors","A fixed solar wing feeds the station. The adjacent foundry rejects heat through separate radiator panels."]]},_f=[],tc=-1;function n0(i){let e=document.getElementById("anchors"),t=document.getElementById("detail");e.replaceChildren(),t.hidden=!0,tc=-1,_f=Ab[i].map(([n,s],r)=>{let o=document.createElement("button");return o.className="tag",o.textContent="0"+(r+1),o.title=n,o.setAttribute("aria-label",n),o.onclick=()=>{tc=tc===r?-1:r,_f.forEach((a,l)=>a.setAttribute("aria-pressed",l===tc)),t.hidden=tc<0,t.innerHTML="<small>"+n+"</small><p>"+s+"</p>"},e.append(o),o})}function i0(i,e){let t=[];for(let n=0;n<i.length;n++){let s=i[n].project(e),r=_f[n],o=(s.x+1)*.5*innerWidth,a=(1-s.y)*.5*innerHeight;r.hidden=o<15||a<15||o>innerWidth-15||a>innerHeight-15||s.z>=1||s.z<-1||t.some(([l,c])=>Math.hypot(l-o,c-a)<31),r.hidden||(t.push([o,a]),r.style.transform="translate("+Math.round(o-14)+"px,"+Math.round(a-14)+"px)")}}var Eb={cabin:kg,tunnel:Bg,coast:Hg,bank:Gg,meridian:Zg,lunar:e0,city:t0,home:Ng,river:Kg,earthset:Wg},Rt={a:.9,e:.4,z:1,walk:14,lift:0,slide:0},Ho=Gt.map(([i,e],t)=>({start:i,key:e,end:Gt[t+1]?.[0]??153})),Rb=i=>Math.max(0,Ho.findLastIndex(e=>e.start<=i));function s0(i,e=!1){let t=new dh({canvas:i,powerPreference:"high-performance",antialias:!1,alpha:!1});t.shadowMap.enabled=!0,t.shadowMap.type=za;let n=()=>new nn(1,1,{type:vn,samples:2}),s=n(),r=n(),o=Lg(t),a=Ug(t,s,r),l={},c,u,h=1,d=0,f=0,m=0,v=0,g=w=>l[w]??=Eb[w]();function p(w,S,A,R,_,b){let{scene:C,camera:D,update:U,markers:O,orbit:G}=g(w.key);if(["meridian","home","bank","city"].includes(w.key)&&(C.environment=o,C.environmentIntensity={meridian:.34,home:.58,bank:.85,city:.41}[w.key]),D.aspect=c/u,U(S,A,R,_==="paused"?"film":_,Rt),_==="explore"&&G){let k=w.key==="meridian"&&Rt.summit,Z=k?new L(0,8.114,0):G.center,V=w.key==="meridian"&&!k,ne=k?1.78:G.radius*(w.key==="bank"?3.18:V?2.55:3.62);D.position.setFromSphericalCoords(ne*Rt.z*Math.max(1,(V?.32:.86)/D.aspect),Math.PI/2-Rt.e,Rt.a).add(Z),D.up.set(0,1,0),D.lookAt(Z),w.key==="city"&&D.rotateZ(-.19)}D.updateProjectionMatrix(),b.opticalCamera=D,b.contactStrength={meridian:1,lunar:.76,city:.73,coast:.75,bank:.53}[w.key]||0,t.setRenderTarget(b),t.render(C,D),_==="explore"&&O&&i0(O(),D)}function x(){let w=Math.floor(innerWidth*Math.min(1.65,devicePixelRatio,2048/innerWidth)*h);(w!==c||Math.round(w*innerHeight/innerWidth)!==u)&&(c=w,u=Math.max(1,Math.round(c*innerHeight/innerWidth)),t.setSize(c,u,!1),s.setSize(c,u),r.setSize(c,u))}x();let M=new nn(32,18,{type:vn,samples:2});for(let w of Ho)p(w,.2,0,0,"film",M);t.setRenderTarget(null),M.dispose();function y(w,S,A,R,_,b=0,C=!1){let D=_-d;d=_,!e&&D>0&&D<.135&&R!=="paused"&&v>6&&(f=D>.041?f+1:Math.max(0,f-1),m=D<.023?m+1:Math.max(0,m-1),(f>=8||m>=100)&&(h=je(h+(f>=8?-.12:.06),.54,1),f=m=0)),x();let U=Rb(w),O=Ho[U],G=R==="cover"?Ho[4]:O;p(G,R==="cover"?_:R==="explore"&&(U===6||U===7)?b:w-O.start,S,A,R,s);let k=0,Z=C&&U===3?.29:.86;if(R==="film"&&O.end-w<Z&&(!e||U!==9)){let V=O.end-w;k=1-V/Z;let ne=U===9?Ho[4]:Ho[U+1];p(ne,U===9?_:0,S+V*.18,A+V*.06,U===9?"cover":"film",r)}a(k*k*(3-2*k),R==="paused"?w:_,e?Math.min(1,_/1.3,(153-_)/1.26):1),v++}return{paint:y}}var ht=i=>document.getElementById(i),Mf=Rr/8,Cb=-88,r0=document.body.classList,Go=Cb,Ph=!0,Ih=0,bf=-1,nc=0,ic=0,Ch=0,Mi=0,Bs,Lh=!1,yf=0,Ir=new Set;function Dh(){if(!Bs){let i=scoreClips[0];Bs=new Audio(URL.createObjectURL(new Blob([i],{type:"audio/mpeg"}))),Bs.loop=!0,Bs.volume=0}Lh&&!document.hidden&&ht("sound").getAttribute("aria-pressed")==="true"?Bs.play().catch(()=>{}):Bs.pause()}function Sf(i){Ph=i,ht("glide").textContent=i?"Pause flight":"Resume flight",ht("glide").setAttribute("aria-pressed",i)}function Tf(i){Go=i*Mf+dp[i],nc=ic=Ch=Mi=0,ht("flyover").classList.remove("gone"),ht("world").animate([{opacity:.65},{opacity:1}],{duration:650,easing:"ease-out"})}hf.forEach(([i],e)=>{let t=document.createElement("button");t.innerHTML="<i></i><span>"+i+"</span>",t.title=t.ariaLabel=i,t.onclick=()=>Tf(e),ht("stops").appendChild(t)});ht("glide").onclick=()=>Sf(!Ph);ht("climb").onclick=()=>{Mi=je(Mi+28,-76,76)};ht("dive").onclick=()=>{Mi=je(Mi-28,-76,76)};ht("orient").onclick=()=>{nc=ic=Mi=0};ht("ambience").onclick=()=>{ht("sound").click(),ht("ambience").textContent=ht("sound").innerText.trim(),Dh()};ht("wide").onclick=()=>ht("full").click();document.fullscreenEnabled||(ht("wide").hidden=!0);function o0(){Lh=!0,r0.add("visiting"),ht("flyover").hidden=!1,ht("flyover").classList.remove("gone"),ht("ambience").textContent=ht("sound").innerText.trim(),Tf(0),Sf(!0),Ih=performance.now(),bf=-1,Dh()}function a0(){Lh=!1,Ir.clear(),ht("flyover").hidden=!0,r0.remove("visiting"),Dh()}function c0(i,e){nc-=i*.005,ic=je(ic+e*.005,-1.56,1.31)}function l0(i){Mi=je(Mi-i*.068,-76,76)}function h0(i){let e=i.key.toLowerCase();e==="f"&&ht("wide").click(),e==="m"&&ht("ambience").click(),e===" "&&(i.preventDefault(),i.repeat||Sf(!Ph)),e==="r"&&ht("orient").click(),/^[1-8]$/.test(e)&&Tf(+e-1),Ir.add(e)}addEventListener("keyup",i=>Ir.delete(i.key.toLowerCase()));addEventListener("blur",()=>Ir.clear());document.addEventListener("visibilitychange",()=>{Lh&&(Ih=performance.now(),Dh())});function u0(i,e,t){let n=Math.min(.16,Math.max(0,(i-Ih)/1e3));Ih=i;let s=(a,l)=>+Ir.has(a)-Ir.has(l),r=s("w","s")+s("arrowup","arrowdown");Go+=n*(r?r*47:Ph?Rr/153:0),Math.abs(Go)>2*Rr&&(Go%=Rr),nc+=n*(s("a","d")+s("arrowleft","arrowright"))*1.09,Mi=je(Mi+n*29*s("e","q"),-76,76),Ch+=(Mi-Ch)*(1-Math.exp(-n*3)),Object.assign(Rt,fp(Go,nc,ic,Ch));let o=Math.floor((Go+Rr*4+.53*Mf)%Rr/Mf);if(o!==bf){bf=o;let[a,l]=hf[o];ht("place").textContent=a,ht("story").textContent=l,ht("number").textContent="0"+(o+1)+"    /    08",[...ht("stops").children].forEach((c,u)=>c.setAttribute("aria-current",o===u))}yf+=n*(.42-yf),Bs&&(Bs.volume=je(yf)),ht("flyover").classList.toggle("gone",e>4700&&!t&&!Ir.size&&!document.querySelector("#flyover button:hover"))}var ri=typeof scoreClips<"u",wf,Af=[],Pr,sc,Ef=0,d0=!0;function f0(i){d0=i,Pr&&Pr.gain.setTargetAtTime(i?.91:0,Pr.context.currentTime,.017)}function Nh(i,e){let t=Gt[i][0]+([1.4,2.375,8,2,3][i]??1.4);return e?Gr(t):t}function Rf(){Ef++;for(let i of Af)i.stop(),i.disconnect();Af=[]}function p0(i,e,t,n,s){if(!ri)return;Rf();let r=Ef;return wf||(Pr=i.createGain(),Pr.gain.value=d0?.91:0,Pr.connect(e),sc=i.createGain(),sc.connect(t),wf=Promise.all(scoreClips.map(o=>i.decodeAudioData(o.slice().buffer)))),wf.then(([o,...a])=>{if(r!==Ef)return;let l=n===null?0:Math.max(0,(performance.now()-n)/1e3),c=i.currentTime;function u(m,v,g,p=null){if(l>=v+m.duration)return;let x=i.createBufferSource();if(x.buffer=m,p){let M=i.createGain();M.connect(g),x.connect(M),f(M.gain,p)}else x.connect(g);x.start(c+Math.max(0,v-l),Math.max(0,l-v)),Af.push(x)}let h=s?Gr(61.5)-61.5:0,d=[[0,.43],[91+h,.43],[93+h,.7],[95+h,.44],[148+h,.44],[152+h,.75],[153+h,0]];function f(m,v){m.cancelScheduledValues(c);let g=v[0][1];for(let p=1;p<v.length;p++){let[x,M]=v[p-1],[y,w]=v[p];x<=l&&y>l&&(g=M+(w-M)*(l-x)/(y-x))}m.setValueAtTime(g,c);for(let[p,x]of v)p>l&&m.linearRampToValueAtTime(x,c+p-l)}if(f(sc.gain,d),!h)u(o,0,sc);else{let m=Math.ceil(h/(o.duration-5)),v=h/m,g=o.duration-v;for(let p=0;p<=m;p++){let x=p*v,M=x+o.duration;u(o,x,sc,[[x,p?0:1],[x+g,1],[M-g,1],[M,p===m?1:0]])}}a.forEach((m,v)=>u(m,Nh(v,s),Pr))})}var Kw=Math.PI*2,Pf=i=>Math.max(0,Math.min(1,i));function bi(i){let e=Pf(i);return e*e*(3-2*e)}var Cn=(i,e,t,n,s)=>bi((i-e)/n)*bi((t-i)/s),m0=i=>440*2**((i-69)/12),dn,oc,zi,g0,Uh=!1,v0=!1,If=-1,Cf=0,rc=[[0,35,47,54,57,62,66,69,74,76],[7,31,43,50,57,59,66,74,71,69],[14,38,50,57,62,64,69,66,69,74],[20,35,47,54,57,62,66,76,74,71],[25,33,45,52,59,62,69,69,71,76],[31,38,50,57,62,66,69,78,76,74],[47,40,47,55,59,62,67,71,74,76],[53,31,43,50,57,59,62,67,69,74],[57,33,45,52,57,62,64,71,76,81],[61.5,38,50,57,61,64,66,78,76,74],[68,37,45,52,57,61,64,69,73,76],[74,35,47,54,57,62,66,74,71,66],[79,28,47,52,55,59,62,67,71,74],[84,31,43,50,57,59,66,69,74,78],[89,33,45,52,57,62,64,76,81,78],[94,38,50,57,62,66,69,69,74,76],[99,37,45,52,57,61,64,78,76,73],[104,35,47,54,57,62,69,74,81,83],[111,31,43,50,55,59,66,83,81,78],[117,38,50,54,57,62,64,74,69,66],[123,40,47,52,55,59,66,71,74,76],[129,31,43,50,57,59,66,78,74,71],[135,33,45,52,57,61,64,69,73,76],[142,38,50,57,62,64,66,69,74,76],[153,38,50,57,62,64,66,74,69,62]];function Ib(i){let e=i,t=1273,n=()=>(t=t*16807%2147483647)/2147483647;function s($,De){return $.connect(De),$}function r($,De=0){let P=s(e.createGain(),$);return P.gain.value=De,P}function o($,De){let P=s(e.createStereoPanner(),$);return P.pan.value=De,P}function a($,De,P,Re){let xe=s(e.createBiquadFilter(),$);return xe.type=De,xe.frequency.value=P,xe.Q.value=Re,xe}function l($,De,P="sine",Re=0){let xe=s(e.createOscillator(),$);return typeof P=="string"?xe.type=P:xe.setPeriodicWave(P),xe.frequency.value=De,xe.detune.value=Re,xe.start(),xe}function c(...$){let De=new Float32Array($.length+1),P=new Float32Array($.length+1);return P.set($,1),e.createPeriodicWave(De,P)}function u($,De=0){let P=e.createBuffer(2,Math.round(e.sampleRate*$),e.sampleRate);for(let Re=0;Re<2;Re++){let xe=P.getChannelData(Re);for(let Se=0;Se<xe.length;Se++){let ce=Se/e.sampleRate;xe[Se]=(2*n()-1)*(De?Math.exp(-ce*De)*bi(ce/.027):1)}}return P}let h=u(3.23);function d($,De){let P=s(e.createBufferSource(),$);return P.buffer=h,P.loop=!0,P.playbackRate.value=De,P.start(),P}oc=r(e.destination,v0?0:1),zi=r(oc);let f=s(e.createWaveShaper(),zi);f.curve=Float32Array.from({length:4097},($,De)=>.84*Math.tanh((De/2048-1)*1.36));let m=a(ri?r(f,.56):f,"highpass",24,.7),v=s(e.createConvolver(),a(r(m,.39),"lowpass",4600,.54));v.buffer=u(3.15,2.12);let g=a(m,"lowpass",5200,.45);ri?g.disconnect():g.connect(v);let p=a(g,"lowpass",1600,.56),x=c(1,.51,.24,.065,.041,.028,.013,.008),M=c(1,.43,.265,.17,.098,.061,.053,.029,.028,.016,.013,.009),y=c(1,.29,.115,.08,.046,.03,.017),w=c(1,.17,.12,.27,.02,.07),S=[];for(let $=0;$<2;$++){let De=r(p),P=[];for(let Re=0;Re<6;Re++){let xe=r(De,[.156,.103,.085,.078,.058,.047][Re]),Se=[];for(let ce=0;ce<3;ce++){let Je=o(r(xe,ce===1?.47:.34),(ce-1)*(Re<2?.31:.83)),me=l(Je,110,Re<2?x:M,(ce-1)*5.5+n()-.5);l(r(me.detune,Re<2?1.4:3.1),.21+.65*n()),Re>=3&&l(r(me.detune,1.65),4.62+n()*.67),Se.push(me)}P.push(Se)}S.push({parts:P,level:De,note:-1})}let A=[];for(let $=0;$<6;$++){let De=r(o(g,($%3-1)*.36)),P=l(De,440,y,-1.7),Re=l(r(De,.29),880,w,3.1);A.push({amp:De,toneA:P,toneB:Re,note:-1})}let R=r(m),_=l(r(R,.092),49,x),b=l(r(R,.068),51),C=l(r(R,.028),98,M),D=r(m);d(a(D,"lowpass",233,.76),.76);let U=r(m);d(a(U,"bandpass",420,2.8),1.18);let O=r(m),G=a(O,"lowpass",790,.57);d(G,.84);let k=r(m),Z=a(k,"lowpass",198,.79);d(Z,.55),d(a(r(k,.24),"bandpass",385,.65),.92);let V=l(r(k,.065),44,x),ne=r(m);d(a(ne,"bandpass",735,.52),.73),d(a(r(ne,.22),"bandpass",4700,.83),1.17);let le=r(o(m,-.6)),ye=r(o(m,.48)),He=l(le,2200),ot=l(ye,2750),ut=r(g),it=l(ut,164,y),K=-2,J=0;function re($,De,P=.035){let Re=e.currentTime;$.cancelScheduledValues(Re),$.setTargetAtTime(De,Re,P)}function Ue($,De){$.frequency.setValueAtTime(m0(De),e.currentTime)}function Ee($,De,P,Re,xe,Se){let ce=rc[$],Je=S[De];Je.note!==$&&(Je.parts.forEach((st,I)=>st.forEach(T=>Ue(T,ce[1+I]))),Je.note=$);let me=.94+.06*Math.cos(.72*e.currentTime);re(Je.level.gain,P*xe*me,.075);let ke=Re-ce[0],Ct=(rc[$+1]?.[0]??159)-ce[0];for(let st=0;st<3;st++){let I=A[De*3+st],T=ce[st+7];I.note!==T&&(Ue(I.toneA,T),Ue(I.toneB,T+12),I.note=T);let z=Se?(e.currentTime+De*.88)%8.25-st*2.27-.45:ke-.48-Ct*(st===0?0:st===1?.27:.48),q=bi(z/.083)*Math.exp(-Math.max(0,z)*.86);re(I.amp.gain,q*P*(Re>110?.091:.052),.024)}}return($,De,P=!1)=>{let Re=e.currentTime;for(($<K||$>K+.65)&&(J=0,K>=0&&(zi.gain.cancelScheduledValues(Re),zi.gain.setValueAtTime(0,Re))),K=$;J+1<rc.length&&$>=rc[J+1][0];)J++;let xe=$-rc[J][0],Se=bi(xe/1.85),ce=P?Cn($,53,59,.1,.002)+Cn($,60.75,61.5,.045,.045):Cn($,53,61.5,.29,.16),Je=Cn($,0,31,5,.76),me=Cn($,84,119,17,12),ke=De<.3,Ct=.75+.29*Je+.22*ce+.59*me,st=ke?.83+.17*Math.sin(.46*Re):1;if(re(p.frequency,930+Je*1150+650*ce+1550*me+210*Math.cos(.6*Re),.14),Ee(J,J%2,J?Math.sin(Se*Math.PI/2):1,$,Ct*st,ke),J)Ee(J-1,1-J%2,Math.cos(Se*Math.PI/2),$,Ct*st,ke);else{re(S[1].level.gain,0);for(let ee=3;ee<6;ee++)re(A[ee].amp.gain,0)}let I=Pf($/30.5),T=Cn($,14,31,7,4),z=47+31*I+8*T;re(R.gain,Je*(.48+.59*I)),re(_.frequency,z),re(b.frequency,z+1.75+I*2.35),re(C.frequency,2*z+I*103),re(D.gain,Je*(.33+.27*T)),re(U.gain,Je*(.19+.14*Math.sin(4*$+.05*$*$))),re(O.gain,Cn($,47,58,.42,6)*.53),re(G.frequency,410+bi(($-47)/5)*1290),re(k.gain,ce*(.8+bi(($-53)/8)*.44)),re(Z.frequency,133+147*bi(($-53)/8)+20*Math.sin(Re*8.4)),re(V.frequency,35+17*bi(($-53)/8)+.8*Math.cos(Re*9.2));let q=$-79,Q=Math.floor(q/.625);re(it.frequency,m0([52,59,66,59,62,66,71,74][Q&7]),.012),re(ut.gain,Cn($,79,98,2,4)*.051*Math.exp(-5*(q-Q*.625)),.025);let X=Cn($,111,142,2.5,1.7);re(ne.gain,X*(.075+.097*bi(($-126)/5))*(.83+.17*Math.sin(Re*.93)));let Me=($+1.77)%6.33,oe=($-.72)%5.96;re(le.gain,X*.011*(Cn(Me,0,.34,.043,.2)+Cn(Me,.37,.67,.044,.16)),.019),re(He.frequency,1820+385*bi(Me/.22)+130*Math.sin(Me*32),.016),re(ye.gain,X*.006*Cn(oe,.72,1.4,.14,.29),.022),re(ot.frequency,2320+460*Math.sin(oe*11)+110*Math.cos(oe*46),.015);let Te=$>=31&&$<47,Ae=Cn($,0,153,1.7,4.1)*(1-Cn($,30.18,47.92,.72,.92));Te?(zi.gain.cancelScheduledValues(Re),zi.gain.setValueAtTime(0,Re)):re(zi.gain,Ae,.024)}}var x0=!1;function Fh(i,e,t=e,n=!1){if(x0=n,Uh=i,!i){if(ri&&Rf(),dn){let s=dn.currentTime;zi.gain.cancelScheduledValues(s),zi.gain.setTargetAtTime(0,s,.014),clearTimeout(Cf),Cf=setTimeout(()=>{!Uh&&dn.state==="running"&&dn.suspend().catch(()=>{})},220)}return}if(clearTimeout(Cf),!dn){if(!globalThis.AudioContext)return;dn=new AudioContext,g0=Ib(dn)}(dn.state==="suspended"||dn.state==="interrupted")&&dn.resume().catch(()=>{}),If=-1,ri&&p0(dn,oc,zi,t,n),Number.isFinite(e)&&Lf((performance.now()-e)/1e3,!0,1)}function _0(i){if(v0=i,dn){let e=dn.currentTime;oc.gain.cancelScheduledValues(e),oc.gain.setTargetAtTime(i?0:1,e,.021)}}function Lf(i,e,t=1){if(dn){if(!e){Uh&&Fh(!1);return}Uh||Fh(!0),!(dn.currentTime-If<.013)&&(If=dn.currentTime,g0(Pf(i/153)*153,t,x0))}}var y0=[[1.4,3.43,"There are twelve of us aboard."],[3.87,6.86,`I can hear the man
in front of me breathing.`],[7.24,11.58,`Somewhere inside the mountain,
the coils switch on.`],[16.54,18.76,"The tunnel turns us skyward."],[39,41.96,"My hands lift off my lap."],[49.14,50.64,"We meet the air."],[51.09,55.49,`A little pressure under the wings
turns us towards the horizon.`],[56.03,58.88,"Only then do the engines light."],[65.11,66.43,"We\u2019re in orbit."],[67.04,70.97,`Down there, another crew
is loading the next departure.`],[71.52,74.19,`The most remarkable thing
about this mountain`],[74.3,76.43,"is that it keeps a timetable."],[80.48,82.23,"See those rails?"],[82.67,85.46,"Fourteen kilometres of open track."],[85.84,89.39,`The machines here
dig aluminium out of the rock`],[89.58,92.14,"and send it up to the shipyards."],[95.4,98.6,`The first factory
made parts for the second.`],[98.84,102.32,`Now they\u2019re building a city
for ten thousand people.`],[102.63,106.4,`Nine tenths of its mass
came from the Moon.`],[112.4,116.25,`My daughter came here
on one of the early flights.`],[116.5,118.65,"She brought a packet of seeds."],[119.05,121.36,"Today, for the first time,"],[121.59,124.71,`I sat in the shade
of one of her trees.`],[130.4,132.58,"Back home, there\u2019s a valley"],[132.68,135.89,`where they would have mined
the metal for these walls.`],[136.08,138.62,"Look what\u2019s growing there instead."],[143.4,147.04,`It takes generations
to build a cathedral.`],[147.62,152.53,`Sometimes, you have to go a long way
to see what you\u2019ve built.`]];var M0=["Bore","Bank","Burn","Freight","Moon","Cities","Limits","Source"],Mn={ride:0,along:500,n:1,alt:18,wing:0,nose:1,seconds:2.5,segment:0,progress:50,dry:48.5,eff:70,price:3,interval:1,amort:500,capex:20,track:20,year:4,pax:.5,availability:90,local:1,housing:22.5,section:"E"},Wt=i=>"<p>"+i+"</p>",xs=(i,e)=>"<small>"+i+"</small><h3>"+e+"</h3>",Dr=i=>'<div class="tiles">'+i.map(([e,t])=>"<div><label>"+e+"</label><b>"+t+"</b></div>").join("")+"</div>",Hi=i=>"<dl>"+i.map(([e,t])=>"<dt>"+e+"</dt><dd>"+t+"</dd>").join("")+"</dl>",Nr=(...i)=>'<nav class="refs">'+i.map(e=>'<button data-ref="'+e+'">Appendix '+e+" \u2197</button>").join("")+"</nav>",S0=(i,e)=>'<figure><svg viewBox="0 0 440 198">'+i+"</svg><figcaption>"+e+"</figcaption></figure>",b0=(i,e,t,n,s="#597483",r="")=>'<line stroke="'+s+'" x1="'+i+'" x2="'+t+'" y1="'+e+'" y2="'+n+'" '+r+"/>",Lr=(i,e,t,n="#bed1dd",s="start")=>'<text fill="'+n+'" x="'+i+'" y="'+e+'" text-anchor="'+s+'">'+t+"</text>",T0=(i,e,t=2)=>'<path d="'+i+'" stroke="'+e+'" stroke-width="'+t+'" fill="none"/>',ac="#ffd396",cc="#7ed9ec",Oh="#fff9ec",oi=(i,e,t)=>'<label class="select">'+e+'<select data-param="'+i+'">'+t.map(([n,s])=>"<option "+(Mn[i]==n?"selected":"")+' value="'+n+'">'+s+"</option>").join("")+"</select></label>",Vi=(i,e,t,n,s,r)=>'<label class="slider">'+e+'<output data-value="'+i+'">'+Mn[i]+"</output>"+r+'<input type="range" data-param="'+i+'" min="'+t+'" max="'+n+'" step="'+s+'" value="'+Mn[i]+'"></label>';function Bh(i,e,t,n,s){let r="";for(let o=0;o<5;o++)r+=b0(14,13+o*39,426,13+o*39,"#304557");for(let[o,a]of i){let l="";for(let c=0;c<=120;c++)l+=(c?" L":"M")+(14+412*c/120)+" "+(169-156*je(o(c/120)));r+=T0(l,a,2.3)}return e!==null&&(r+=b0(14+e*412,5,14+e*412,171,Oh,'stroke-dasharray="3,3"')),S0(r+Lr(14,189,t)+Lr(426,189,n,"#bed1dd","end"),s)}function Lb(){let{ride:i,along:e}=Mn,t=sp(),n=e/li,s=xc[i][1],r=i?490:Ti,o=Math.sqrt(s*s+2*9.80665*1e4),a=2*Vr/r,l=li/r,c=2*Js/(r+o),u=2e4/(o+s),h=Math.hypot(1,r/9.80665/(a-(i?.5:2))),d=1+(o-r)/9.80665/(c-(i?.2:.8)),f=y=>yc(y,r),m=i?58.402:t.peak,v=74,g=163,p="M 18 163 H 74",x="";for(let y=0;y<=100;y++){if(y){let w=Ms((y-.5)/100);v+=2.06*Math.cos(w),g-=2.06*Math.sin(w),p+=" L"+v+" "+g}y===Math.round(100*n)&&(x='<circle cx="'+v+'" cy="'+g+'" r="5" fill="'+Oh+'"/>')}let M=T0(p+" V 12",ac,2.5)+x+Lr(18,186,"From the hall")+Lr(214,22,"To the shaft")+Lr(265,90,Y(e,0)+" m into bend",Oh)+Lr(265,112,Y(Ms(n)*180/Math.PI,1)+"\xB0 above level",ac)+Lr(265,134,Y(f(n),2)+" g",cc);return S0(M,"The kilometre where the track turns vertical. The white dot follows the ship at "+r+" m/s. The straight sections continue beyond the drawing.")+Dr([["Departure altitude",Y(t.entrance,1)+" m"],["Tightest radius",Y(t.r,1)+" m"],["Bend rise",Y(t.rise,1)+" m"],["Bend run",Y(t.run,1)+" m"]])+Bh([[y=>f(y)/d,cc]],n,"Into the bend \xB7 1 g","Vertical \xB7 1 g","The coils turn the ship and support its weight. The load peaks at "+Y(m,2)+" g just before the midpoint. The strongest push comes later.")+xs("From the valley","Most of the push is vertical")+Hi([["2 km horizontal",Y(a,2)+" s \xB7 "+Y(h,2)+" g"],["1 km bend",Y(l,2)+" s \xB7 "+Y(m,2)+" g"],["7.2 km vertical",Y(c,2)+" s \xB7 "+Y(d,2)+" g"],["Coils end at 8 km",Y(a+l+c,2)+" s \xB7 "+Y(o,2)+" m/s"],["Free flight in vacuum",Y(u,2)+" s"],["Release at 18 km",Y(a+l+c+u,2)+" s \xB7 "+Y(s,0)+" m/s"]])+Wt("The first three rows give the duration and peak load on each section. Acceleration rises and falls smoothly on the straights. The powered track fits within the available height. The shaft still needs a geological survey.")+xs("The unpowered climb","Room to move")+Dr([["Clear bore","68 m"],["Summit width","1,200 m"],["Crown width","120 m"],["Frame and liner","11.84 Mt"]])+Wt("The Earth turns beneath both flights. At latitude 28.5\xB0 the passenger ship finishes 5.69 m farther west than fast freight. In still air the centre of the tube follows the midpoint between the two paths.")+Wt("Give each ship a 30 m envelope and another 1.5 m on every side. A minute of wind peaking at 20 m/s and a 10 \xB0C difference across the frame leave 8.38 m to spare. With twice the wind speed the trial falls short by 5.90 m. The model leaves safe limits for flight unresolved.")+Nr("E","F","F2")}function Db(){let{n:i,alt:e,wing:t,nose:n,seconds:s}=Mn,r=t?_c(i,e,3e3,.3,2,n):_c(i,e,2e3,.5,1.5,n),o=Math.exp(-s/r.tau);return Dr([["Dynamic pressure",Y(r.q/1e3,1)+" kPa"],["Initial lift",Y(r.lateral/9.80665,2)+" g"],["Full lift impulse",Y(r.side,0)+" m/s"],["Lift and drag",Y(r.combined,2)+" g"]])+Bh([[a=>Math.exp(-30*a/r.tau),cc],[a=>Math.exp(-15*a/r.tau),ac],[a=>1-Math.exp(-30*a/r.tau),Oh]],s/30,"Exit \xB7 100% load","30 seconds","Blue shows force, gold shows nose heating and white shows accumulated lift impulse. Each curve uses its own peak as 100%.")+Hi([["Lift impulse so far",Y(r.gain(s))+" m/s"],["Instantaneous q",Y(r.q*o/1e3)+" kPa"],["Nose heat flux now",Y(r.heat*Math.sqrt(o)/1e6,3)+" MW/m\xB2"],["Integrated heat to infinity",Y(r.heatTotal/1e6,2)+" MJ/m\xB2"],["Exit lift / drag",Y(r.F/1e6)+" / "+Y(r.D/1e6)+" MN"],["Wing root \xB7 4 m lever",Y(r.F*2/1e6)+" MN\xB7m"],["Ideal section stress",Y(r.stress/1e6)+" MPa"],["Separate peak in launcher",r.limit+" g"]])+Wt("At "+e+" km the model uses "+Y(r.rho,3)+" kg/m\xB3. Dynamic pressure is \xBD\u03C1v\xB2. The lift impulse follows F\u2080\u03C4(1 \u2212 exp(\u2212t/\u03C4))/m with \u03C4 = 7,500/v = "+Y(r.tau,2)+" s. Nose heating uses Sutton\u2013Graves at the selected radius.")+Wt("This first estimate holds speed and direction fixed. In the flight calculation the wing turns with the ship and drag slows the climb. At passenger ignition, eleven seconds after release at 18 km, Halcyon is moving east at 82 m/s relative to the air and still climbing at 610 m/s.")+Wt("The controls change only the estimate of aerodynamic loads and heating. The masses and engine duty below belong to the reference flight from 18 km. Changing the route or the wing would require a new trajectory.")+Hi([["Departure mass",Y(r.mass,i?1:3)+" t"],["Lifting area",Y(r.S,1)+" m\xB2"],["Propellant loaded",Y(r.prop,3)+" t"],["Engine duty",Y(r.dv/1e3,3)+" km/s"],["Mass in orbit",Y(r.arrival,i?2:3)+" t"],[i?"Cargo":"Passenger manifest",Y(r.payload,i?1:3)+" t"]])+Nr("A","C2","C3","D")}function Nb(){let{segment:i,progress:e}=Mn,t=e/100,n=[0,on,on+Hr][i],s=[on,Hr,ta][i],r=u=>u===1&&i===2?bs:n+u*s,o=r(t),a=Mc(o),l=Wr(bs),c=u=>u.mass-Ut.dry-Ut.payload;return Dr([["Since ignition",Y(o,2)+" s"],["Vehicle mass",Y(a.mass,3)+" t"],["Thrust acceleration",Y(a.accel,2)+" g"],["Engine \u0394v",Y(a.delta/1e3,3)+" km/s"]])+Bh([[u=>Wr(r(u)).mass/Ut.mass,cc],[u=>Wr(r(u)).accel/5,ac]],t,["Ignition","Main cutoff","Restart"][i],Y(s,2)+" s","Blue shows mass as a fraction of departure mass. Gold shows thrust acceleration relative to 5 g. Each phase has its own time scale.")+Hi([["Phase",a.phase],["Altitude",Y(a.altitude/1e3,2)+" km"],["Climb",Y(Math.abs(a.radial)<.05?0:a.radial,1)+" m/s"],["Inertial speed along horizon",Y(a.tangent/1e3,3)+" km/s"],["Vacuum specific impulse","452.3 s"],["Mass flow",Y(a.flow*1e3,0)+" kg/s"],["Thrust",Y(a.thrust,3)+" MN"],["Propellant left",Y(c(a),3)+" t"],["Circular speed at 200 km",Y(Qf,3)+" km/s"]])+xs("The passenger flight","Waiting for the last 79 m/s")+Wt("Eleven seconds after release the engines light at 25.6 km. They give up to 6.84 MN. After "+Y(on,1)+" seconds the ship is 120 km up and climbing at 145 m/s. It already has almost all the sideways speed it needs.")+Wt("The engines stay silent for "+Y(Hr,0)+" seconds. Near the top of the arc, a "+Y(ta,1)+" second restart at 3 g adds the final 79 m/s. The flight assumes precise throttling and a reliable restart.")+Hi([["Departure",Y(Ut.mass,3)+" t"],["Dry ship",Y(Ut.dry,3)+" t"],["Twelve travellers and supplies",Y(Ut.payload,3)+" t"],["Propellant loaded",Y(Ut.prop,3)+" t"],["Propellant in orbit",Y(c(l),3)+" t"],["Reserve",Y(Ut.reserve,3)+" t"],["Beyond reserve",Y((c(l)-Ut.reserve)*1e3,0)+" kg"]])+Wt("A single uninterrupted burn would leave just 0.85 t of propellant in orbit. The two-burn margin is small enough that winds, engine start or a heavier ship could consume it. The planar model stops at insertion.")+Nr("B","C","D","Q")}function Ub(){let{dry:i,price:e,interval:t,amort:n,capex:s,eff:r}=Mn,o=lp(void 0,i/481.1,r/100),a=481.1*o.fraction,l=a*8760/t;return Dr([["Dry fraction",Y(i/481.1*100,2)+"%"],["Mass ratio",Y(o.R,3)],["Paying load",o.viable?Y(a,1)+" t":"None"],["Cargo per year",o.viable?Y(l,0)+" t":"None"]])+(o.viable?Hi([["Launch per kg delivered",Y(o.gross,2)+" kg"],["Propellant per kg delivered",Y(o.prop,2)+" kg"],["H\u2082 / O\u2082",Y(o.hydrogen,2)+" / "+Y(o.oxygen,2)+" kg"],["Launcher draw",Y(o.launch)+" kWh/kg"],["Propellant production",Y(o.fuel)+" kWh/kg"],["Total electricity",Y(o.total)+" kWh/kg"],["Energy alone","$"+Y(o.total*e/100,2)+"/kg"]]):'<p class="warning">No deliverable payload. The ship alone consumes the 96.1 t available for ship and cargo. A cost per kilogram requires a positive payload.</p>')+Wt("Departure mass stays at 481.1 t. The tanks hold 385 t, including 4.85 t set aside for arrival. Each extra tonne of ship displaces a tonne of freight. The reference flight delivers 47.6 t.")+Wt("Release is vertical at 3 km/s and 18 km altitude. The freight flight assumes 5.85 MN, 465 s specific impulse and an engine duty of 7.120 km/s. The electricity estimate uses 5.5 parts oxygen per part hydrogen and the higher processing inputs from M.")+xs("From a pulse to a port","What each flight costs")+Hi([["Work including climb","2.249 TJ"],["Powered track","14.29 s"],["Launcher at "+r+"%",Y(2.248954/3.6*100/r,3)+" GWh"],["Mean during push",Y(2.248954/14.292073*1e3*100/r,1)+" GW"]])+(o.viable?Hi([["Facility over 30 years","$"+Y(s*1e9/(l*1e3*30),2)+"/kg"],["$500M ship \xB7 "+Y(n,0)+" flights","$"+Y(5e5/(n*a),2)+"/kg"]])+Wt("The timetable assumes a full load on every departure. Capital figures exclude financing, labour, inspections and maintenance. The essay budgets $100\u2013300/kg for the first generation."):"")+Nr("G","K","M","Q")}function Fb(){let{track:i,eff:e,price:t}=Mn,n=qi.v,s=n*n/2,r=s/36e5*100/e;return Dr([["Open rail",Y(s/(i*9.80665)/1e3,2)+" km"],["To escape speed",Y(n/(i*9.80665),2)+" s"],["Electricity",Y(r,3)+" kWh/kg"],["Cost of throw",Y(r*t,2)+" \xA2/kg"]])+Bh([[o=>o*o,ac],[o=>o,cc]],null,"Start","2.38 km/s","Blue is the fraction of release velocity. Gold is the fraction of track traversed under constant acceleration.")+Wt("The animation uses the 20 g case. Surface gravity on the Moon is 1.62 m/s\xB2, but the acceleration in the table is measured in Earth gravities. The rail is open to vacuum. The price stops at escape and excludes capture.")+xs("Apollo sample mix","The greater power bill")+Hi([["Bound oxygen / silicon","45% / 21%"],["Aluminium / calcium","11% / 11%"],["Iron / magnesium","6% / 5%"],["Other elements","1%"],["Launch \xB7 500 Mt/yr at 70%","63.9 GW"],["Processing \xB7 30\u2013100 kWh/kg","1.7\u20135.7 TW"]])+Wt("This is one regolith mix. The heavy processing case is speculative. A 2.6 s round trip to Earth suits supervision. Machines still have to close their own control loops.")+Nr("H","J","P")}function Ob(){let{year:i,pax:e,availability:t,housing:n,local:s}=Mn,r=iu(i,e,t/100,n,s),o=8760*t/100,a=r.places*1e6/12,l=r.goods*1e6/47.6,c=Math.ceil(a/o),u=Math.ceil(l/o);return Dr([["New places a year",Y(r.places,2)+" M"],["Industrial goods",Y(r.goods,2)+" Mt/yr"],["Passenger launchers",Y(c,0)],["Freight launchers",Y(u,0)]])+Wt("Suppose every new resident came from Earth. Each passenger departure carries twelve people. A freight flight delivers 47.6 t. At one departure per available hour the two services together would need "+Y(c+u,0)+" launchers.")+Hi([["Lunar exports",r.L+" Mt/yr"],["Parts per resident",Y(r.parts,3)+" t"],["Assumed Earth freight capacity",r.capacity+" Mt/yr"],["Capacity / goods needed",Y(r.capacity/r.goods,2)+"\xD7"],["Freight flights per year",Y(Math.ceil(l),0)],["Passenger flights per year",Y(Math.ceil(a),0)],["Cumulative housing since 2070",Y(r.built,1)+" M"],["Lunar launch only",Y(r.moon,1)+" GW"],["Earth goods \xB7 116 kWh/kg",Y(r.average,1)+" GW"],["PV at 34% to 21.4%",Y(r.average/.34,0)+"\u2013"+Y(r.average/.214,0)+" GW"]])+Wt("The solar estimate covers goods alone. On the learning curve, imports per resident fall towards 0.25 t as workshops mature. Housing assumes all the parts arrive and uses straight lines between lunar export milestones.")+xs("A larger ferry","What if one flight carried 100 t?")+Wt("In this separate illustration each passenger takes "+Y(e,1)+" t of capacity including their share of the cabin and supplies. Pooling passengers and goods gives "+Y(r.demand,2)+" Mt a year and "+r.launchers+" hourly launchers. A ship that size has yet to be designed.")+xs("Two construction cases","A ring for ten thousand")+Wt("The opening city weighs 150,000 t, of which 135,000 t comes from the Moon. Appendix L separately uses 225,000 t of lunar material per city. At 500 m radius, a "+Y(kr(0).period,2)+" s rotation gives 1 g at the deck. The radius, 320 m width, 130 m vault and eight districts are visual assumptions. Their structure, water inventory and mass have not been sized against this budget.")+Wt("With the heavier design, 500 Mt/yr held from 2150 to 2200 yields total housing for "+Y(iu(5).built/1e3,2)+" billion, short of the 3.3 billion illustration. A place to live and a fare to reach it are separate constraints.")+Nr("L","O","P")}function Bb(){return[["The bore","The turn fits below the summit because the ship enters it slowly. The builders would still have to sink a 7.2 km shaft and align the coils in hot, stressed rock.","E"],["The pylon","This trial dispenses with external stays. The frame has to resist buckling, and the supports must let the liner expand without losing vacuum. Loads on real joints and foundations remain open.","F"],["The flight","The passenger flight reaches 6.88 g in the shaft. The climb to orbit assumes an engine restart, leaving about 470 kg beyond reserve. Human tolerance, a reusable heat shield and a three-dimensional trajectory through real winds remain open.","C3"],["The fare","The author\u2019s 2040 test compares sustained prices with $200/kg and $50/kg. Cheap competing launch could remove the economic case for fixed works until volumes grow.","K"],["The atmosphere","The 2035 ozone test concerns a tenfold increase in hydrocarbon activity. Upper-stage water, re-entry metals, land, water supply and orbital debris remain costs. A recovering river is a possible outcome.","N"],["The foundry","A four-cent throw leaves out processing. Early oxygen prototypes near 400 kWh/kg would need at least an order of magnitude improvement in the author\u2019s scenario.","P"],["The rendering","The cameras, geography, surface detail, vehicle attitude and family story are illustrative. The Halcyon concept is approximately 42 \xD7 24.88 \xD7 8 m, with a 16 m root chord, 1 m nose radius and the shared 490 m\xB2 planform. The cabin holds twelve cradles in six pairs. The 68 m bore allows for wind and two separate flight paths. The frame groups small bays for clarity. Earthset uses a moving viewpoint and compressed time.","R"]].map(([i,e,t])=>xs("Design review",i)+Wt(e)+Nr(t)).join("")}function kb(i){let e=oi("wing","Wing",[[0,"490 m\xB2 \xB7 C\u1D38 0.5 \xB7 L/D 1.5"],[1,"327 m\xB2 \xB7 C\u1D38 0.3 \xB7 L/D 2 \xB7 trial"]]),t=Vi("eff","Efficiency",60,70,1,"%")+Vi("price","Power price",1,10,.5,"\xA2/kWh");return[oi("ride","Flight",[[0,"Passenger"],[1,"Fast freight"]])+Vi("along","Into bend",0,1e3,10," m"),oi("n","Load",xc.map(([n,s],r)=>[r,n+" \xB7 "+s+" m/s"]))+e+Vi("alt","Exit altitude",15,30,.5," km")+Vi("nose","Nose radius",.5,2,.1," m")+Vi("seconds","After exit",0,30,.1," s"),oi("segment","Phase",[[0,"Main burn"],[1,"Coast"],[2,"Restart"]])+Vi("progress","Through phase",0,100,1,"%"),Vi("dry","Dry mass",35,100,.5," t")+t+oi("interval","Departures",[[1,"Hourly"],[6,"Every six hours"],[24,"Daily"]])+oi("amort","Vehicle uses",[50,100,500,2e3].map(n=>[n,n]))+oi("capex","Facility",[[20,"$20 billion"],[50,"$50 billion"]]),oi("track","Acceleration",[10,20,30,50].map(n=>[n,n+" g"]))+t,oi("year","Year",[1,2,3,4].map(n=>[n,Ys[n][0]]))+oi("housing","Lunar mass",[[22.5,"22.5 t/person \xB7 L"],[13.5,"13.5 t/person \xB7 first city"]])+oi("local","Earth imports",[[1,"Learning curve"],[0,"Hold at 1.5 t/person"]])+Vi("availability","Availability",50,100,1,"%")+Vi("pax","Large ferry \xB7 per person",.2,2,.1," t"),"",oi("section","Appendix",appendixText.map(n=>[n.id,n.id+" \xB7 "+n.title]))][i]}var zb={...Mn};function w0(i,e){let t=["Inside the mountain","The exit pulse","Two burns to orbit","Payload and power","The lunar mass driver","How fast can a city fill?","What could stop the Bridge?","Technical appendix"];function n(s,r){let o=()=>i.querySelector("#results");function a(){o().innerHTML=s===7?appendixText.find(l=>l.id===Mn.section).html:[Lb,Db,Nb,Ub,Fb,Ob,Bb][s]()}i.innerHTML='<nav class="tabs">'+M0.map((l,c)=>'<button data-tab="'+c+'" aria-pressed="'+(s===c)+'">'+l+"</button>").join("")+"</nav>"+xs("Bridge to Infinity \xB7 "+M0[s],t[s])+'<div id="inputs">'+kb(s)+"</div>"+(s<6?'<button id="reset">Reset assumptions \u21BA</button>':"")+'<div id="results" class="'+(s===7?"manuscript":"")+'"></div>',a(),i.closest("dialog").scrollTop=0,r&&i.querySelector("#ref-"+r)?.scrollIntoView({block:"center"}),i.oninput=l=>{let c=l.target.dataset.param;if(!c)return;Mn[c]=c==="section"?l.target.value:+l.target.value;let u=i.querySelector('[data-value="'+c+'"]');u&&(u.textContent=Mn[c]),a()},i.onclick=l=>{let c=l.target.closest("button,a");c&&(c.dataset.tab&&n(+c.dataset.tab),c.id==="reset"&&(Object.assign(Mn,zb),n(s)),c.dataset.ref&&(l.preventDefault(),Mn.section=c.dataset.ref,n(7,c.dataset.num)))}}n(e)}var ge=i=>document.getElementById(i),ci=document.body.classList,Fr=ge("world"),_s=()=>performance.now(),hc=i=>[Math.floor(i/60),Math.floor(i%60)].map(e=>String(e).padStart(2,"0")).join(":"),kf=i=>Gt[i+1]?.[0]??153,Gs=i=>Gt.findLastIndex(e=>e[0]<=i),Xn=!0,rn=!1,Gn=!1,wt=0,Uf=0,Ff=0,Of=-1,zh=!1,ks=!1,Xo=!0,Qt=null,R0=0,C0=0,Df=0,Nf=0,Vs=!1,zs=ri,lc=!1,qo,xt=4,I0=0,Bf="",A0="",Vh=!0,Gi=ge("panel"),Wn=ge("seek"),ai=(i,e)=>{ge(i).textContent!==e&&(ge(i).textContent=e)},Hh=window.speechSynthesis;function P0(){let i=Hh?.getVoices().filter(e=>e.localService&&/^en\b/.test(e.lang))||[];return i.find(e=>/premium|enhanced|Samantha|Daniel/i.test(e.name))||i[0]}function L0(){ri?(ge("voice").title="Original narration (V)",ge("voice").setAttribute("aria-label","Original narration"),ge("voice").setAttribute("aria-pressed",zs)):ge("voice").hidden=!P0()}Hh?.addEventListener("voiceschanged",L0);L0();function Gh(){zs&&!ri&&Hh?.cancel(),Bf=""}function Vb(i){let e=Hs(wt)-Nh(i,Vs)+Nh(i,!1),n=y0.find(([s,r])=>Gt[i][0]<=s&&s<kf(i)&&s<=e&&e<r)?.[2].replaceAll(`
`," ")??"";if(!ri&&zs&&rn&&!ks&&i!==2&&n&&n!==Bf){let s=new SpeechSynthesisUtterance(n);s.voice=P0(),s.rate=1.05,s.volume=.9,Hh.speak(s),Bf=n}ci.toggle("subtitles",!!n&&Xo),ai("caption",Xo?n:"")}var Hb=Gt.map(([i],e)=>{let t=document.createElement("div");return t.style.flex=kf(e)-i,ge("bars").append(t),t});function ys(){Ff=_s(),ci.remove("quiet")}var Hs=i=>Vs?Gr(i):i,E0=i=>Vs?cp(i):i;function In(i,e=wt){qo&&(ys(),Xn=!1,ci.remove("cover"),rn=i,wt=je(e,0,153),Uf=_s()-Hs(wt)*1e3,ge("play").innerHTML='<svg viewBox="0 0 24 24"><path fill="currentColor" d="'+(i?"M6 4h4v16H6zM14 4h4v16h-4z":"M6 4l13 8-13 8z")+'"/></svg>',Gh(),Fh(i,_s()-wt*1e3,Uf,Vs))}function Wh(i=!1){In(!1,0),Xn=!0,ci.add("cover"),ci.remove("subtitles"),Of=-1,ai("caption",""),ge("begin").querySelector("span").textContent=i?"Play again":"Begin journey"}function Ur(i){if(i>=10){Wh(!0);return}In(!0,Gt[Math.max(0,i)][0])}ge("begin").onclick=()=>Ur(0);ge("brand").onclick=()=>Wh();ge("play").onclick=()=>In(!rn,wt>=153?0:wt);ge("prev").onclick=()=>Ur(Gs(wt)-1);ge("next").onclick=()=>Ur(Gs(wt)+1);ge("sound").onclick=()=>{ks=!ks,_0(ks),Gh(),ge("sound").setAttribute("aria-pressed",!ks),ge("sound").querySelector("span").textContent=ks?"Sound off":"Sound on",ks&&!Xo&&ge("cc").click()};ge("cc").onclick=()=>{Xo=!Xo,ge("cc").setAttribute("aria-pressed",Xo)};ge("voice").onclick=()=>{Gh(),zs=!zs,ri&&f0(zs),zs&&ks&&ge("sound").click(),ge("voice").setAttribute("aria-pressed",zs)};ge("gauge").onclick=()=>{lc=!lc,ci.toggle("nosensors",!lc),ge("gauge").setAttribute("aria-pressed",lc)};ge("speed").onclick=()=>{Vs=!Vs,ai("speed",Vs?"Flight time":"Cinema time"),Gb(),Xn||In(rn)};function Gb(){ge("begin").querySelector("small").textContent=hc(Hs(153))}ge("full").onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()};document.fullscreenEnabled||(ge("full").hidden=!0);function Xh(i=!0){Gi.close(),ge("list").onclick=null,ge("list").oninput=null,i&&zh&&!Vh&&In(!0),ys()}function D0(i){Vh=Xn,zh=rn,rn&&In(!1),ai("heading",i?"Chapters":"Engineering");let e=ge("list");Gi.classList.toggle("tech",!i),i?(e.innerHTML=Gt.map(([t,n,s],r)=>'<button data-id="'+r+'"><small>'+String(r+1).padStart(2,"0")+"</small>"+s+"<time>"+hc(Hs(t))+"</time></button>").join(""),e.querySelectorAll("[data-id]").forEach(t=>t.onclick=()=>{Xh(!1),Ur(+t.dataset.id)})):w0(e,Xn?0:[0,0,0,1,3,4,5,5,5,6][Gs(wt)]),Gi.showModal(),Gi.scrollTop=0}ge("chapters").onclick=()=>D0(!0);ge("notes").onclick=()=>D0(!1);ge("close").onclick=()=>Xh();Gi.oncancel=i=>{i.preventDefault(),Xh()};Gi.onclick=i=>{i.clientX<Gi.getBoundingClientRect().left&&Xh()};var Wi=ge("turnFrame"),Wo=ge("turnPlay"),kh=null;function qh(i){let e=je(Math.round(i),0,359),t=yh(e/24);Wi.value=e;let s="Pitch "+(r=>(180*r/Math.PI).toFixed(1)+"\xB0")(t.pitch)+"  \xB7  "+t.altitude.toFixed(1)+" km  \xB7  "+(e+1)+"/360";ai("angles",s),Wi.setAttribute("aria-valuetext",s)}function uc(i){i&&+Wi.value==359&&qh(0),kh=i?_s()-+Wi.value*1e3/24:null,Wo.title=i?"Pause the turn":+Wi.value==359?"Replay the turn":"Play the turn",Wo.setAttribute("aria-label",Wo.title),Wo.querySelector("path").setAttribute("d",i?"M6 4h4v16H6zM14 4h4v16h-4z":"M6 4l13 8-13 8z")}Wi.oninput=()=>{qh(+Wi.value),uc(!1)};Wo.onclick=()=>uc(kh===null);function N0(i=!1){if(qo&&(zh=rn,Vh=Xn,xt=i===!0?7:Xn?4:Gs(wt),!![3,4,6,7].includes(xt))){if(rn&&In(!1),Gn=!0,ci.add("inlab"),ge("lab").hidden=!1,I0=_s()/1e3,ys(),ge("turnControls").hidden=xt!==3,ge("summitView").hidden=xt!==4,Rt.summit=!1,ai("summitView","Inspect summit"),xt===3&&(qh((wt-Gt[3][0])*24),uc(!1)),xt===7){o0();return}n0(Gt[xt][1]),ai("labTitle",{3:"Halcyon",4:"Meridian",6:"Between two worlds"}[xt]),ai("hintLab","Drag to orbit \xB7 Select a number to inspect"),Object.assign(Rt,{a:xt===4?.25:xt===3?2.15:.78,e:xt===4?.1:xt===3?.055:.43,z:xt===4?.76:xt===3?1.21:1})}}ge("summitView").onclick=()=>{Rt.summit=!Rt.summit,ai("summitView",Rt.summit?"Full tower":"Inspect summit"),Object.assign(Rt,Rt.summit?{a:.57,e:.19,z:1}:{a:.25,e:.1,z:.76})};ge("ringEntry").onclick=()=>N0(!0);ge("land").onclick=Yh;ge("inspect").onclick=ge("pin").onclick=N0;function Yh(){xt===7&&a0(),xt===3&&uc(!1),Gn=!1,ci.remove("inlab"),ge("lab").hidden=!0,zh&&!Vh&&In(!0),ys()}ge("back").onclick=Yh;function zf(i){Rt.z=je(Rt.z*i,Rt.summit?.63:.44,1.75)}ge("minus").onclick=()=>zf(1.18);ge("plus").onclick=()=>zf(.85);addEventListener("wheel",i=>{Gn&&(ys(),xt===7?l0(i.deltaY):zf(Math.exp(i.deltaY*.001)))});var Yo=!1,U0;Wn.onpointerdown=()=>{Yo=!0,U0=rn,In(!1)};Wn.oninput=()=>In(Yo?!1:rn,+Wn.value);Wn.onchange=Wn.onpointerup=Wn.onpointercancel=()=>{Yo&&(Yo=!1,In(U0,+Wn.value))};Wn.onpointermove=i=>{let e=je(i.offsetX/Wn.clientWidth),t=ge("hint");t.textContent=hc(Hs(e*153))+" \xB7 "+Gt[Gs(e*153)][2],t.style.display="block",t.style.left=je(i.offsetX-t.offsetWidth/2,0,Wn.clientWidth-t.offsetWidth)+"px"};Wn.onpointerleave=()=>ge("hint").style.display="none";addEventListener("pointermove",i=>{if(ys(),Qt&&Gn){if(xt===7){c0(i.clientX-Qt.x,i.clientY-Qt.y),Qt.x=i.clientX,Qt.y=i.clientY;return}Rt.a-=(i.clientX-Qt.x)*.008,Rt.e=je(Rt.e+(i.clientY-Qt.y)*.008,xt===4?Rt.summit?.036:-.04:-1.53,1.53),Qt.x=i.clientX,Qt.y=i.clientY}else!Gn&&!Gi.open&&(R0=1-i.clientX/innerWidth*2,C0=1-i.clientY/innerHeight*2)});Fr.onpointerdown=i=>{Qt={x:i.clientX,y:i.clientY,hidden:ci.contains("quiet")},Fr.setPointerCapture(i.pointerId),ys()};Fr.onpointerup=i=>{Qt&&!Qt.hidden&&!Xn&&!Gn&&Math.abs(i.clientX-Qt.x)+Math.abs(i.clientY-Qt.y)<6&&ge("play").click(),Qt=null};Fr.onpointercancel=()=>Qt=null;addEventListener("keydown",i=>{if(!qo||Gi.open||i.metaKey||i.altKey||i.ctrlKey)return;if(ys(),Gn){if(i.key==="Escape"){Yh();return}if(xt===7){h0(i);return}if(xt===3&&i.target===Wi&&i.key.startsWith("Arrow"))return;if(xt===3&&i.code==="Space"&&i.target.tagName!=="BUTTON"){i.preventDefault(),Wo.click();return}i.key==="ArrowLeft"&&(Rt.a-=.2),i.key==="ArrowRight"&&(Rt.a+=.2);return}if(i.target===Wn&&i.key.startsWith("Arrow"))return;i.code==="Space"&&(i.preventDefault(),Xn?Ur(0):ge("play").click()),i.key==="ArrowRight"&&Ur(Xn?0:Gs(wt)+1),i.key==="ArrowLeft"&&Ur(Xn?0:Gs(wt)-1),i.key==="Escape"&&Wh();let e={f:"full",m:"sound",c:"cc",v:"voice",t:"gauge",r:"speed",i:"notes",j:"chapters"}[i.key.toLowerCase()];e&&!ge(e).hidden&&ge(e).click()});document.onvisibilitychange=()=>{document.hidden&&rn&&In(!1)};function F0(i){rn&&(wt=Math.max(0,E0((_s()-Uf)/1e3))),wt>=153&&rn&&Wh(!0);let e=Gs(wt),[t,n,s,r]=Gt[e];if(!Xn&&!Gn){if(Of!==e&&(e===2&&Gh(),Of=e,ai("title",s),ai("where",String(e+1).padStart(2,"0")+"   /   "+r),ci.toggle("showStation",[3,4,6,7].includes(e)),ge("inspect").querySelector("span").textContent=e===7?"Explore the ring":"Orbit view",ys()),rn&&!Yo&&!Qt&&_s()-Ff>3500&&!document.querySelector("button:hover")&&ci.add("quiet"),Yo||(Wn.value=wt),ai("clock",hc(Hs(wt))+" / "+hc(Hs(153))),Hb.forEach((l,c)=>l.style.setProperty("--p",je((wt-Gt[c][0])/(kf(c)-Gt[c][0])))),Vb(e),lc){let l=hp(e,wt).map(([c,u])=>"<div><label>"+c+"</label><strong>"+u+"</strong></div>").join("");l!==A0&&(ge("telemetry").innerHTML=A0=l)}rn&&Lf(wt,!0,(E0(Hs(wt)+.01)-wt)*100)}Df+=(R0-Df)*.065,Nf+=(C0-Nf)*.065,Gn&&xt===7&&u0(i,_s()-Ff,Qt);let o=i/1e3-I0;if(Gn&&xt===3&&kh!==null){let l=Math.floor((_s()-kh)*.024);l!==+Wi.value&&qh(l),l>=359&&uc(!1)}let a=xt===7?111:xt===6?94+o%17:xt===3?Gt[3][0]+Wi.value/24:65;Gi.open||qo.paint(Gn?a:wt,Df,Nf,Gn?"explore":Xn?"cover":rn?"film":"paused",i/1e3,o,Vs),requestAnimationFrame(F0)}function O0(){Gn&&Yh(),rn&&In(!1),ge("failure").hidden=!1,ge("begin").disabled=!0,ge("ringEntry").disabled=!0,ge("pin").hidden=!0,ge("chapters").disabled=!0}Fr.addEventListener("webglcontextlost",i=>{i.preventDefault(),O0()});Fr.addEventListener("webglcontextrestored",()=>location.reload());async function Wb(){try{await Pg(),qo=s0(Fr),qo.paint(0,0,0,"cover",0),ge("begin").disabled=!1,ge("ringEntry").disabled=!1,Xb("Begin journey");let i={halcyon:3,meridian:4,waterfall:8}[location.hash.slice(1)];Number.isInteger(i)&&In(!1,Gt[i][0]),ci.add("ready"),requestAnimationFrame(F0)}catch(i){console.error(i),O0()}}function Xb(i){ge("begin").querySelector("span").textContent=i}Wb();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
