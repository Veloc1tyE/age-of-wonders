const appendixText=[{"id":"A","title":"How Much Air Is Left?","html":"<p>Density tells us how much air the wing meets. Pressure tells us the weight of the whole column still overhead. Both come from the <em>U.S. Standard Atmosphere</em>.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"18\">[18]</a></sup></p>\n<table>\n<thead>\n<tr>\n<th>Altitude (km)</th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ρ</mi></mrow><annotation encoding=\"application/x-tex\">\\rho</annotation></semantics></math></span> (kg/m³)</th>\n<th>% of sea-level density</th>\n<th>Cumulative mass above (%)</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>0 (sea level)</td>\n<td>1.225</td>\n<td>100%</td>\n<td>100%</td>\n</tr>\n<tr>\n<td>10</td>\n<td>0.414</td>\n<td>33.8%</td>\n<td>~26%</td>\n</tr>\n<tr>\n<td><strong>18</strong></td>\n<td><strong>0.122</strong></td>\n<td><strong>10.0%</strong></td>\n<td><strong>~7.5%</strong></td>\n</tr>\n<tr>\n<td>20</td>\n<td>0.089</td>\n<td>7.3%</td>\n<td>~5.5%</td>\n</tr>\n<tr>\n<td>25</td>\n<td>0.039</td>\n<td>3.2%</td>\n<td>~2.5%</td>\n</tr>\n<tr>\n<td>30</td>\n<td>0.018</td>\n<td>1.5%</td>\n<td>~1.2%</td>\n</tr>\n</tbody></table>\n<p>About 92.5% of the mass of the atmosphere lies below 18 km and 97.5% below 25 km. A simple approximation is <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>P</mi><mo stretchy=\"false\">(</mo><mi>h</mi><mo stretchy=\"false\">)</mo><mo>=</mo><msub><mi>P</mi><mn>0</mn></msub><mtext> </mtext><msup><mi>e</mi><mrow><mo>−</mo><mi>h</mi><mi mathvariant=\"normal\">/</mi><mi>H</mi></mrow></msup></mrow><annotation encoding=\"application/x-tex\">P(h) = P_0 \\, e^{-h/H}</annotation></semantics></math></span>, where <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>P</mi><mn>0</mn></msub></mrow><annotation encoding=\"application/x-tex\">P_0</annotation></semantics></math></span> is sea-level pressure and <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>H</mi></mrow><annotation encoding=\"application/x-tex\">H</annotation></semantics></math></span> the scale height. The table uses the standard atmosphere, since <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>H</mi></mrow><annotation encoding=\"application/x-tex\">H</annotation></semantics></math></span> varies with temperature.</p>\n<p>What the vehicle feels also depends on its speed <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">v</annotation></semantics></math></span>. In air of density <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ρ</mi></mrow><annotation encoding=\"application/x-tex\">\\rho</annotation></semantics></math></span>, the dynamic pressure is <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>q</mi><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mi>ρ</mi><msup><mi>v</mi><mn>2</mn></msup></mrow><annotation encoding=\"application/x-tex\">q = \\tfrac{1}{2}\\rho v^2</annotation></semantics></math></span>.</p>\n<table>\n<thead>\n<tr>\n<th>Exit altitude</th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ρ</mi></mrow><annotation encoding=\"application/x-tex\">\\rho</annotation></semantics></math></span> (kg/m³)</th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">v</annotation></semantics></math></span> = 2.5 km/s</th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">v</annotation></semantics></math></span> = 3.0 km/s</th>\n</tr>\n</thead>\n<tbody><tr>\n<td><strong>18 km</strong></td>\n<td><strong>0.122</strong></td>\n<td><strong>381 kPa</strong></td>\n<td><strong>549 kPa</strong></td>\n</tr>\n<tr>\n<td>20 km</td>\n<td>0.089</td>\n<td>278 kPa</td>\n<td>401 kPa</td>\n</tr>\n<tr>\n<td>25 km</td>\n<td>0.039</td>\n<td>122 kPa</td>\n<td>176 kPa</td>\n</tr>\n<tr>\n<td>30 km</td>\n<td>0.018</td>\n<td>56 kPa</td>\n<td>81 kPa</td>\n</tr>\n</tbody></table>\n<p>At 18 km, the passenger flight at 780 m/s meets about 37 kPa, below the 40 kPa limit used in the calculation. Fast cargo meets 549 kPa. The same air that gives the wing purchase also loads it. C2 estimates the turn and C3 the price the structure pays.</p>"},{"id":"B","title":"Where the Speed Goes","html":"<p>Consider a flight to a circular orbit 200 km above Earth. The values below are an illustrative budget. The actual losses depend on the flight path.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"1\">[1]</a></sup> I use 9.2 km/s as the round comparison case throughout.</p>\n<table>\n<thead>\n<tr>\n<th>Component</th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">\\Delta v</annotation></semantics></math></span> (km/s)</th>\n<th>Notes</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Ideal surface-to-orbit</td>\n<td>8.03</td>\n<td>7.97 onto an ellipse grazing Earth, then 0.06 to circularise</td>\n</tr>\n<tr>\n<td>Earth rotation credit</td>\n<td>−0.41</td>\n<td>At 28.5° latitude (Cape Canaveral class)</td>\n</tr>\n<tr>\n<td>Gravity loss</td>\n<td>+1.10</td>\n<td>Propellant spent fighting gravity during ascent</td>\n</tr>\n<tr>\n<td>Drag loss</td>\n<td>+0.50</td>\n<td>Propellant spent overcoming aerodynamic drag</td>\n</tr>\n<tr>\n<td>Steering loss</td>\n<td>+0.10</td>\n<td>Trajectory shaping and guidance corrections</td>\n</tr>\n<tr>\n<td><strong>Total rocket <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">\\Delta v</annotation></semantics></math></span></strong></td>\n<td><strong>9.32</strong></td>\n<td></td>\n</tr>\n</tbody></table>\n<p>Earth&#39;s gravitational parameter <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>μ</mi></mrow><annotation encoding=\"application/x-tex\">\\mu</annotation></semantics></math></span> and radius <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>R</mi><mi>E</mi></msub></mrow><annotation encoding=\"application/x-tex\">R_E</annotation></semantics></math></span> give the circular speed at altitude <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>h</mi></mrow><annotation encoding=\"application/x-tex\">h</annotation></semantics></math></span>, <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>v</mi><mrow><mi>c</mi><mi>i</mi><mi>r</mi><mi>c</mi></mrow></msub><mo>=</mo><msqrt><mrow><mi>μ</mi><mi mathvariant=\"normal\">/</mi><mo stretchy=\"false\">(</mo><msub><mi>R</mi><mi>E</mi></msub><mo>+</mo><mi>h</mi><mo stretchy=\"false\">)</mo></mrow></msqrt><mo>≈</mo><mn>7.79</mn></mrow><annotation encoding=\"application/x-tex\">v_{circ} = \\sqrt{\\mu / (R_E + h)} \\approx 7.79</annotation></semantics></math></span> km/s at 200 km.</p>\n<p><strong>What Meridian takes on.</strong> The engine supplies 7.12 km/s on the cargo flight and 7.74 km/s on the passenger flight with a restart (<a href=\"#\" data-ref=\"C\">Appendix C</a>). Counting the lift impulse alone gives too much credit to the wing.</p>\n<p>I followed the vehicle in a vertical plane running east. At latitude <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mn>28.5</mn><mo>∘</mo></msup></mrow><annotation encoding=\"application/x-tex\">28.5^\\circ</annotation></semantics></math></span> the rotating atmosphere at 18 km already moves east at 409 m/s. Both vehicles start with that speed in the inertial frame and zero horizontal speed relative to the air. They leave the tube vertically. The wing begins to turn the climb after release. I neglected the small westward velocity from the drift in <a href=\"#\" data-ref=\"F\">F</a>, about 1.3 m/s at the top.</p>\n<p>I integrated gravity, lift, drag and thrust as the vehicle lost mass, varying the direction and duration of thrust to reach the same circular orbit. I count the engine duty as vacuum exhaust speed times the logarithm of the mass ratio. Back pressure reduces the thrust delivered in air.</p>\n<table>\n<thead>\n<tr>\n<th>Flight from 18 km</th>\n<th>Engine duty</th>\n<th>Difference from 9.2 km/s</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Passengers, one continuous burn</td>\n<td>7.993 km/s</td>\n<td>1.207 km/s</td>\n</tr>\n<tr>\n<td><strong>Passengers, coast and restart</strong></td>\n<td><strong>7.744 km/s</strong></td>\n<td><strong>1.456 km/s</strong></td>\n</tr>\n<tr>\n<td><strong>Hardened freight, late ignition</strong></td>\n<td><strong>7.120 km/s</strong></td>\n<td><strong>2.080 km/s</strong></td>\n</tr>\n</tbody></table>\n<p>The difference includes the entire path to orbit. Subtracting the vertical launch speed or the wing&#39;s impulse again would spend the same advantage twice.</p>\n<p>The passenger engines supply up to 6.84 MN in vacuum at a specific impulse of 452.3 s. For this comparison I used the combined thrust of three RS-25 engines at their published vacuum specific impulse.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"44\">[44]</a></sup> I assume the ability to throttle to keep thrust acceleration at or below 5 g and to restart for a short 3 g burn. The freight calculation pairs 5.85 MN with 465 s and a 6 g thrust limit. The thrust comes from spending 385 t of propellant in 300 seconds at full flow. The specific impulse is an ambitious upper-stage value.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"6\">[6]</a></sup> Neither combination specifies a complete engine installation.</p>\n<p>I used a fourth-order Runge–Kutta integration and checked the resulting paths with a second integrator in Cartesian coordinates. Both solve the same simplified physics. A three-dimensional flight through measured winds, with a real engine start, a moving centre of mass and tested aerodynamic coefficients, could spend the small passenger margin in <a href=\"#\" data-ref=\"Q\">Q</a>.</p>\n<p>How much does height alone change the circular speed? Even at 18 km the difference is small. With distances in kilometres,</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><msub><mi>v</mi><mrow><mi>a</mi><mi>l</mi><mi>t</mi></mrow></msub><mo>=</mo><msub><mi>v</mi><mrow><mi>c</mi><mi>i</mi><mi>r</mi><mi>c</mi></mrow></msub><mo stretchy=\"false\">(</mo><mn>0</mn><mo stretchy=\"false\">)</mo><mo>−</mo><msub><mi>v</mi><mrow><mi>c</mi><mi>i</mi><mi>r</mi><mi>c</mi></mrow></msub><mo stretchy=\"false\">(</mo><mn>18</mn><mtext> km</mtext><mo stretchy=\"false\">)</mo><mo>=</mo><msqrt><mfrac><mi>μ</mi><msub><mi>R</mi><mi>E</mi></msub></mfrac></msqrt><mo>−</mo><msqrt><mfrac><mi>μ</mi><mrow><msub><mi>R</mi><mi>E</mi></msub><mo>+</mo><mn>18</mn></mrow></mfrac></msqrt><mo>≈</mo><mn>11</mn><mtext> m/s</mtext></mrow><annotation encoding=\"application/x-tex\">\\Delta v_{alt} = v_{circ}(0) - v_{circ}(18\\text{ km}) = \\sqrt{\\frac{\\mu}{R_E}} - \\sqrt{\\frac{\\mu}{R_E + 18}} \\approx 11 \\text{ m/s}</annotation></semantics></math></span></p>"},{"id":"C","title":"Ballistic Arc and Burn Window","html":"<p>If the engine never lit, how long would the stage have above the exit? Ignore air and treat gravity as constant for a first estimate. The intended flight starts turning almost at once.</p>\n<p>Starting at altitude <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>h</mi><mn>0</mn></msub></mrow><annotation encoding=\"application/x-tex\">h_0</annotation></semantics></math></span> with vertical speed <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>v</mi><mn>0</mn></msub></mrow><annotation encoding=\"application/x-tex\">v_0</annotation></semantics></math></span>, the vehicle gains an additional height</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><mi>h</mi><mo>=</mo><mfrac><msubsup><mi>v</mi><mn>0</mn><mn>2</mn></msubsup><mrow><mn>2</mn><mi>g</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\Delta h = \\frac{v_0^2}{2g}</annotation></semantics></math></span></p>\n<p>where <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mo>≈</mo><mn>9.8</mn></mrow><annotation encoding=\"application/x-tex\">g \\approx 9.8</annotation></semantics></math></span> m/s² at 18 km (negligibly less than surface <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>g</mi><mn>0</mn></msub></mrow><annotation encoding=\"application/x-tex\">g_0</annotation></semantics></math></span>).</p>\n<table>\n<thead>\n<tr>\n<th>Exit altitude</th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>v</mi><mn>0</mn></msub></mrow><annotation encoding=\"application/x-tex\">v_0</annotation></semantics></math></span> (km/s)</th>\n<th>Additional height</th>\n<th>Apogee altitude</th>\n<th>Time to apogee</th>\n<th>Total time above exit</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>18 km</td>\n<td>0.78 (human)</td>\n<td>31 km</td>\n<td>49 km</td>\n<td>80 s (1.3 min)</td>\n<td>~2.7 min</td>\n</tr>\n<tr>\n<td>18 km</td>\n<td>2.5</td>\n<td>319 km</td>\n<td>337 km</td>\n<td>255 s (4.3 min)</td>\n<td>~9 min</td>\n</tr>\n<tr>\n<td>18 km</td>\n<td>3.0 (cargo)</td>\n<td>459 km</td>\n<td>477 km</td>\n<td>306 s (5.1 min)</td>\n<td>~10 min</td>\n</tr>\n<tr>\n<td>25 km</td>\n<td>3.0</td>\n<td>459 km</td>\n<td>484 km</td>\n<td>306 s (5.1 min)</td>\n<td>~10 min</td>\n</tr>\n<tr>\n<td>30 km</td>\n<td>3.0</td>\n<td>459 km</td>\n<td>489 km</td>\n<td>306 s (5.1 min)</td>\n<td>~10 min</td>\n</tr>\n</tbody></table>\n<p>Cargo has roughly ten minutes above the exit in this approximation. Supplying 7.12 km/s in a 296-second burn requires an average acceleration of <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mover accent=\"true\"><mi>a</mi><mo>ˉ</mo></mover><mo>=</mo><mn>7120</mn><mi mathvariant=\"normal\">/</mi><mn>296</mn><mo>≈</mo><mn>24</mn></mrow><annotation encoding=\"application/x-tex\">\\bar{a} = 7120 / 296 \\approx 24</annotation></semantics></math></span> m/s², about 2.4 g.</p>\n<p>The passenger case is harder. The opening ride assumes roughly eleven seconds of banking, then a five-minute burn from 1.3 to 5 g. The unpowered arc gives only 2.7 minutes. Lift, thrust and the growing horizontal speed must keep the vehicle aloft for the rest of the climb. See <a href=\"#\" data-ref=\"E\">Appendix E</a>.</p>\n<table>\n<thead>\n<tr>\n<th>Passenger flight</th>\n<th>Duration</th>\n<th>Height at the end</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Free flight above the summit, inside the tube</td>\n<td>11.9 s</td>\n<td>18 km</td>\n</tr>\n<tr>\n<td>Bank before ignition</td>\n<td>11.0 s</td>\n<td>25.6 km</td>\n</tr>\n<tr>\n<td>Main burn</td>\n<td>294.6 s</td>\n<td>120 km</td>\n</tr>\n<tr>\n<td>Coast to the top of the transfer orbit</td>\n<td>978 s</td>\n<td>About 200 km</td>\n</tr>\n<tr>\n<td>Circularisation burn</td>\n<td>2.7 s</td>\n<td>200 km</td>\n</tr>\n</tbody></table>\n<p>At main engine cutoff the ship is still climbing at 145 m/s. As it climbs it slows. Near the top it needs another 79 m/s along the horizon to stay there. That small burn is worth the wait. The continuous burn leaves just 0.85 t of propellant in orbit. The two burns leave 6.00 t. I have set aside 5.53 t.</p>\n<p>Freight leaves the same tube nearly four times as fast. The ship coasts for about 276 seconds before ignition. It climbs as high as 385 km during the flight. A single burn lasting 296 seconds brings it down to the same 200 km circular orbit. That solution assumes the ship can turn freely in the thin air high above the Earth and start its engines there.</p>"},{"id":"C2","title":"How Far Can a Wing Turn the Climb?","html":"<p>The wing has only a few seconds in useful air. How much sideways speed can it gain before the air thins? The cargo case starts at 3 km/s.</p>\n<p><strong>Closed-form solution.</strong> Air density falls exponentially with altitude: <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ρ</mi><mo stretchy=\"false\">(</mo><mi>h</mi><mo stretchy=\"false\">)</mo><mo>=</mo><msub><mi>ρ</mi><mn>0</mn></msub><mtext> </mtext><msup><mi>e</mi><mrow><mo>−</mo><mo stretchy=\"false\">(</mo><mi>h</mi><mo>−</mo><msub><mi>h</mi><mn>0</mn></msub><mo stretchy=\"false\">)</mo><mi mathvariant=\"normal\">/</mi><mi>H</mi></mrow></msup></mrow><annotation encoding=\"application/x-tex\">\\rho(h) = \\rho_0 \\, e^{-(h - h_0)/H}</annotation></semantics></math></span> where <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>H</mi><mo>≈</mo><mn>7.5</mn></mrow><annotation encoding=\"application/x-tex\">H \\approx 7.5</annotation></semantics></math></span> km is the scale height. For a vehicle climbing at velocity <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>v</mi><mn>0</mn></msub></mrow><annotation encoding=\"application/x-tex\">v_0</annotation></semantics></math></span>, altitude increases as <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>h</mi><mo stretchy=\"false\">(</mo><mi>t</mi><mo stretchy=\"false\">)</mo><mo>≈</mo><msub><mi>h</mi><mn>0</mn></msub><mo>+</mo><msub><mi>v</mi><mn>0</mn></msub><mi>t</mi></mrow><annotation encoding=\"application/x-tex\">h(t) \\approx h_0 + v_0 t</annotation></semantics></math></span>, so <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ρ</mi><mo stretchy=\"false\">(</mo><mi>t</mi><mo stretchy=\"false\">)</mo><mo>=</mo><msub><mi>ρ</mi><mn>0</mn></msub><mtext> </mtext><msup><mi>e</mi><mrow><mo>−</mo><msub><mi>v</mi><mn>0</mn></msub><mi>t</mi><mi mathvariant=\"normal\">/</mi><mi>H</mi></mrow></msup></mrow><annotation encoding=\"application/x-tex\">\\rho(t) = \\rho_0 \\, e^{-v_0 t / H}</annotation></semantics></math></span>.</p>\n<p>Let <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>S</mi></mrow><annotation encoding=\"application/x-tex\">S</annotation></semantics></math></span> be wing area, <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>C</mi><mi>L</mi></msub></mrow><annotation encoding=\"application/x-tex\">C_L</annotation></semantics></math></span> the magnitude of the lift coefficient and <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>m</mi></mrow><annotation encoding=\"application/x-tex\">m</annotation></semantics></math></span> the vehicle&#39;s mass, including propellant. The lateral acceleration due to lift is</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>a</mi><mo stretchy=\"false\">(</mo><mi>t</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mfrac><mrow><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>1</mn><mn>2</mn></mfrac></mstyle><mi>ρ</mi><mo stretchy=\"false\">(</mo><mi>t</mi><mo stretchy=\"false\">)</mo><mtext> </mtext><msubsup><mi>v</mi><mn>0</mn><mn>2</mn></msubsup><mtext> </mtext><mi>S</mi><mtext> </mtext><msub><mi>C</mi><mi>L</mi></msub></mrow><mi>m</mi></mfrac><mo>=</mo><mfrac><mrow><msub><mi>ρ</mi><mn>0</mn></msub><mtext> </mtext><msubsup><mi>v</mi><mn>0</mn><mn>2</mn></msubsup><mtext> </mtext><mi>S</mi><mtext> </mtext><msub><mi>C</mi><mi>L</mi></msub></mrow><mrow><mn>2</mn><mi>m</mi></mrow></mfrac><mtext> </mtext><msup><mi>e</mi><mrow><mo>−</mo><msub><mi>v</mi><mn>0</mn></msub><mi>t</mi><mi mathvariant=\"normal\">/</mi><mi>H</mi></mrow></msup></mrow><annotation encoding=\"application/x-tex\">a(t) = \\frac{\\tfrac{1}{2}\\rho(t) \\, v_0^2 \\, S \\, C_L}{m} = \\frac{\\rho_0 \\, v_0^2 \\, S \\, C_L}{2m} \\, e^{-v_0 t / H}</annotation></semantics></math></span></p>\n<p>Integrating over the entire climb (the exponential decay makes the integral converge):</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><menclose notation=\"box\"><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow><mi mathvariant=\"normal\">Δ</mi><msub><mi>v</mi><mtext>aero</mtext></msub><mo>=</mo><mfrac><mrow><msub><mi>ρ</mi><mn>0</mn></msub><mtext> </mtext><msub><mi>v</mi><mn>0</mn></msub><mtext> </mtext><mi>H</mi><mtext> </mtext><mi>S</mi><mtext> </mtext><msub><mi>C</mi><mi>L</mi></msub></mrow><mrow><mn>2</mn><mi>m</mi></mrow></mfrac></mrow></mstyle></mstyle></mstyle></menclose></mrow><annotation encoding=\"application/x-tex\">\\boxed{\\Delta v_{\\text{aero}} = \\frac{\\rho_0 \\, v_0 \\, H \\, S \\, C_L}{2m}}</annotation></semantics></math></span></p>\n<p>With constant speed and lift coefficient, the sideways impulse per kilogram grows in proportion to the density at exit. In this approximation, lowering the exit by <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>H</mi><mi>ln</mi><mo>⁡</mo><mn>2</mn><mo>≈</mo><mn>5</mn></mrow><annotation encoding=\"application/x-tex\">H\\ln 2 \\approx 5</annotation></semantics></math></span> km doubles the gain. It also doubles the initial load.</p>\n<p><strong>What does a larger vehicle gain?</strong> It needs a larger wing to land. The question is how much weight each square metre must carry.</p>\n<p>Let <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>W</mi><mi>L</mi></msub><mo>=</mo><msub><mi>m</mi><mtext>final</mtext></msub><mi>g</mi><mi mathvariant=\"normal\">/</mi><mi>S</mi></mrow><annotation encoding=\"application/x-tex\">W_L=m_{\\text{final}}g/S</annotation></semantics></math></span> be the wing loading just after the burn, with the cargo still aboard. An empty return will be lighter. With <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>m</mi><mtext>exit</mtext></msub><mo>=</mo><mi>R</mi><mtext> </mtext><msub><mi>m</mi><mtext>final</mtext></msub></mrow><annotation encoding=\"application/x-tex\">m_{\\text{exit}}=R\\,m_{\\text{final}}</annotation></semantics></math></span>, substitution gives</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><menclose notation=\"box\"><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow><mi mathvariant=\"normal\">Δ</mi><msub><mi>v</mi><mtext>aero</mtext></msub><mo>=</mo><mfrac><mrow><msub><mi>ρ</mi><mn>0</mn></msub><mtext> </mtext><msub><mi>v</mi><mn>0</mn></msub><mtext> </mtext><mi>H</mi><mtext> </mtext><msub><mi>C</mi><mi>L</mi></msub><mtext> </mtext><mi>g</mi></mrow><mrow><mn>2</mn><mtext> </mtext><mi>R</mi><mtext> </mtext><msub><mi>W</mi><mi>L</mi></msub></mrow></mfrac></mrow></mstyle></mstyle></mstyle></menclose></mrow><annotation encoding=\"application/x-tex\">\\boxed{\\Delta v_{\\text{aero}} = \\frac{\\rho_0 \\, v_0 \\, H \\, C_L \\, g}{2 \\, R \\, W_L}}</annotation></semantics></math></span></p>\n<p>The absolute mass cancels. Double the mass and double the wing, keeping the mass ratio and lift coefficient fixed, and the turn is the same.</p>\n<p>Take about 101 t after the burn, nearly half of it cargo. With <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>W</mi><mi>L</mi></msub><mo>≈</mo><mn>2,020</mn></mrow><annotation encoding=\"application/x-tex\">W_L \\approx 2{,}020</annotation></semantics></math></span> N/m², the wing covers 490 m². The 7.120 km/s case in D puts 481.1 t at the exit. With <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>C</mi><mi>L</mi></msub><mo>=</mo><mn>0.5</mn></mrow><annotation encoding=\"application/x-tex\">C_L = 0.5</annotation></semantics></math></span> and <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>R</mi><mo>=</mo><mn>4.77</mn></mrow><annotation encoding=\"application/x-tex\">R = 4.77</annotation></semantics></math></span>, the air at 18 km gives the vehicle about 699 m/s sideways in this approximation.</p>\n<p><strong>Sensitivity to altitude.</strong> Hold the cargo mass ratio fixed. For these estimates and the tables that follow, I use standard gravity of 9.80665 m/s² and round at the end.</p>\n<table>\n<thead>\n<tr>\n<th>Exit altitude</th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>ρ</mi><mn>0</mn></msub></mrow><annotation encoding=\"application/x-tex\">\\rho_0</annotation></semantics></math></span> (kg/m³)</th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>q</mi><mn>0</mn></msub></mrow><annotation encoding=\"application/x-tex\">q_0</annotation></semantics></math></span> (kPa)</th>\n<th>Aero <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">\\Delta v</annotation></semantics></math></span> (conservative)</th>\n<th>Aero <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">\\Delta v</annotation></semantics></math></span> (purpose-built)</th>\n<th>Peak lateral <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi></mrow><annotation encoding=\"application/x-tex\">g</annotation></semantics></math></span> (conservative)</th>\n<th>Peak lateral <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi></mrow><annotation encoding=\"application/x-tex\">g</annotation></semantics></math></span> (purpose-built)</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>15 km</td>\n<td>0.195</td>\n<td>878</td>\n<td>447 m/s</td>\n<td>1,117 m/s</td>\n<td>18.2 g</td>\n<td>45.6 g</td>\n</tr>\n<tr>\n<td>18 km</td>\n<td>0.122</td>\n<td>549</td>\n<td>280 m/s</td>\n<td>699 m/s</td>\n<td>11.4 g</td>\n<td>28.5 g</td>\n</tr>\n<tr>\n<td>20 km</td>\n<td>0.089</td>\n<td>401</td>\n<td>204 m/s</td>\n<td>510 m/s</td>\n<td>8.3 g</td>\n<td>20.8 g</td>\n</tr>\n<tr>\n<td>22 km</td>\n<td>0.065</td>\n<td>293</td>\n<td>149 m/s</td>\n<td>372 m/s</td>\n<td>6.1 g</td>\n<td>15.2 g</td>\n</tr>\n<tr>\n<td>25 km</td>\n<td>0.039</td>\n<td>176</td>\n<td>89 m/s</td>\n<td>223 m/s</td>\n<td>3.6 g</td>\n<td>9.1 g</td>\n</tr>\n<tr>\n<td>28 km</td>\n<td>0.024</td>\n<td>108</td>\n<td>55 m/s</td>\n<td>137 m/s</td>\n<td>2.2 g</td>\n<td>5.6 g</td>\n</tr>\n<tr>\n<td>30 km</td>\n<td>0.018</td>\n<td>81</td>\n<td>41 m/s</td>\n<td>103 m/s</td>\n<td>1.7 g</td>\n<td>4.2 g</td>\n</tr>\n</tbody></table>\n<p>The conservative case assumes two thirds of the wing area, <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>C</mi><mi>L</mi></msub><mo>=</mo><mn>0.3</mn></mrow><annotation encoding=\"application/x-tex\">C_L = 0.3</annotation></semantics></math></span> and a lift-to-drag ratio <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>L</mi><mi mathvariant=\"normal\">/</mi><mi>D</mi><mo>=</mo><mn>2.0</mn></mrow><annotation encoding=\"application/x-tex\">L/D = 2.0</annotation></semantics></math></span>. The larger wing uses 490 m², <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>C</mi><mi>L</mi></msub><mo>=</mo><mn>0.5</mn></mrow><annotation encoding=\"application/x-tex\">C_L = 0.5</annotation></semantics></math></span> and <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>L</mi><mi mathvariant=\"normal\">/</mi><mi>D</mi><mo>=</mo><mn>1.5</mn></mrow><annotation encoding=\"application/x-tex\">L/D = 1.5</annotation></semantics></math></span>. The columns extrapolate the two reference gains at 18 km. Large changes in speed or direction require a new trajectory calculation.</p>\n<p>Peak lateral <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi></mrow><annotation encoding=\"application/x-tex\">g</annotation></semantics></math></span> is the instantaneous load at exit, decaying to 37% within 2.5 seconds (<span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>H</mi><mi mathvariant=\"normal\">/</mi><msub><mi>v</mi><mn>0</mn></msub></mrow><annotation encoding=\"application/x-tex\">H/v_0</annotation></semantics></math></span>) as the vehicle climbs into thinner air. These are <em>brief</em> pulses, not sustained loads.</p>\n<p><strong>G-load constraints and optimal exit altitude.</strong> The peak lateral acceleration at exit is:</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>a</mi><mtext>peak</mtext></msub><mo>=</mo><mfrac><mrow><msub><mi>q</mi><mn>0</mn></msub><mtext> </mtext><mi>S</mi><mtext> </mtext><msub><mi>C</mi><mi>L</mi></msub></mrow><mi>m</mi></mfrac><mo>=</mo><mfrac><mrow><msub><mi>ρ</mi><mn>0</mn></msub><mtext> </mtext><msubsup><mi>v</mi><mn>0</mn><mn>2</mn></msubsup><mtext> </mtext><mi>S</mi><mtext> </mtext><msub><mi>C</mi><mi>L</mi></msub></mrow><mrow><mn>2</mn><mi>m</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">a_{\\text{peak}} = \\frac{q_0 \\, S \\, C_L}{m} = \\frac{\\rho_0 \\, v_0^2 \\, S \\, C_L}{2m}</annotation></semantics></math></span></p>\n<p>Setting this equal to a g-limit and solving for the maximum density (minimum altitude):</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>ρ</mi><mrow><mn>0</mn><mo separator=\"true\">,</mo><mtext>max</mtext></mrow></msub><mo>=</mo><mfrac><mrow><mn>2</mn><mtext> </mtext><mi>m</mi><mtext> </mtext><msub><mi>a</mi><mtext>limit</mtext></msub></mrow><mrow><msubsup><mi>v</mi><mn>0</mn><mn>2</mn></msubsup><mtext> </mtext><mi>S</mi><mtext> </mtext><msub><mi>C</mi><mi>L</mi></msub></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\rho_{0,\\text{max}} = \\frac{2 \\, m \\, a_{\\text{limit}}}{v_0^2 \\, S \\, C_L}</annotation></semantics></math></span></p>\n<table>\n<thead>\n<tr>\n<th>Payload class</th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi></mrow><annotation encoding=\"application/x-tex\">g</annotation></semantics></math></span>-limit</th>\n<th>Min exit altitude (conservative)</th>\n<th>Min exit altitude (purpose-built)</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Bulk cargo</td>\n<td>30 g</td>\n<td>~12 km</td>\n<td>~18 km</td>\n</tr>\n<tr>\n<td>Rugged cargo</td>\n<td>20 g</td>\n<td>~14 km</td>\n<td>~20 km</td>\n</tr>\n<tr>\n<td>Sensitive cargo</td>\n<td>10 g</td>\n<td>~19 km</td>\n<td>~24 km</td>\n</tr>\n<tr>\n<td>Hypothetical lower limit</td>\n<td>5–7 g</td>\n<td>~21–23 km</td>\n<td>~27–29 km</td>\n</tr>\n</tbody></table>\n<p>I interpolated the logarithm of density between rows of the table above, adding 0.414 kg/m³ at 10 km and 0.0082 at 35 km. These are approximate limits on lift alone at 3 km/s. They exclude drag and any load in the tunnel.</p>\n<p><strong>The human vehicle exits at 780 m/s.</strong> At that speed, exit dynamic pressure is 37.1 kPa. For a mass of 541.675 t and a wing of 490.33 m², the peak lateral g at full bank (<span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>C</mi><mi>L</mi></msub><mo>=</mo><mn>0.5</mn></mrow><annotation encoding=\"application/x-tex\">C_L = 0.5</annotation></semantics></math></span>) is</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>a</mi><mtext>peak</mtext></msub><mo>=</mo><mfrac><mrow><msub><mi>ρ</mi><mn>0</mn></msub><mtext> </mtext><msubsup><mi>v</mi><mn>0</mn><mn>2</mn></msubsup><mtext> </mtext><mi>S</mi><mtext> </mtext><msub><mi>C</mi><mi>L</mi></msub></mrow><mrow><mn>2</mn><mi>m</mi></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>0.122</mn><mo>×</mo><mn>608,400</mn><mo>×</mo><mn>490.33</mn><mo>×</mo><mn>0.5</mn></mrow><mrow><mn>2</mn><mo>×</mo><mn>541,675</mn></mrow></mfrac><mo>≈</mo><mn>1.7</mn><mi>g</mi></mrow><annotation encoding=\"application/x-tex\">a_{\\text{peak}} = \\frac{\\rho_0 \\, v_0^2 \\, S \\, C_L}{2m} = \\frac{0.122 \\times 608{,}400 \\times 490.33 \\times 0.5}{2 \\times 541{,}675} \\approx 1.7g</annotation></semantics></math></span></p>\n<p>The same lift coefficient gives the following estimate of horizontal speed gained over the full idealised climb.</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><msub><mi>v</mi><mtext>aero</mtext></msub><mo>=</mo><mfrac><mrow><msub><mi>ρ</mi><mn>0</mn></msub><mtext> </mtext><msub><mi>v</mi><mn>0</mn></msub><mtext> </mtext><mi>H</mi><mtext> </mtext><mi>S</mi><mtext> </mtext><msub><mi>C</mi><mi>L</mi></msub></mrow><mrow><mn>2</mn><mi>m</mi></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>0.122</mn><mo>⋅</mo><mn>780</mn><mo>⋅</mo><mn>7500</mn><mo>⋅</mo><mn>490.33</mn><mo>⋅</mo><mn>0.5</mn></mrow><mrow><mn>2</mn><mo>⋅</mo><mn>541675</mn></mrow></mfrac><mo>≈</mo><mn>162</mn><mtext> m/s</mtext></mrow><annotation encoding=\"application/x-tex\">\\Delta v_{\\text{aero}} = \\frac{\\rho_0 \\, v_0 \\, H \\, S \\, C_L}{2m} = \\frac{0.122 \\cdot 780 \\cdot 7500 \\cdot 490.33 \\cdot 0.5}{2 \\cdot 541675} \\approx 162 \\text{ m/s}</annotation></semantics></math></span></p>\n<p>The fraction by time <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi></mrow><annotation encoding=\"application/x-tex\">t</annotation></semantics></math></span> is <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>−</mo><msup><mi>e</mi><mrow><mo>−</mo><msub><mi>v</mi><mn>0</mn></msub><mi>t</mi><mi mathvariant=\"normal\">/</mi><mi>H</mi></mrow></msup></mrow><annotation encoding=\"application/x-tex\">1-e^{-v_0t/H}</annotation></semantics></math></span>. That gives about 110 m/s when the engine lights eleven seconds into the turn. It counts every second of lift along the original horizontal axis. The wing turns as the vehicle turns.</p>\n<p><strong>Following the ship instead.</strong> In the unpowered bank I used the same lift coefficient and a lift-to-drag ratio of 1.5. While the engine runs I let the signed lift coefficient vary with angle of attack <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>α</mi></mrow><annotation encoding=\"application/x-tex\">\\alpha</annotation></semantics></math></span> in radians, taking <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>6</mn><mi>α</mi><mi mathvariant=\"normal\">/</mi><mi>π</mi></mrow><annotation encoding=\"application/x-tex\">6\\alpha/\\pi</annotation></semantics></math></span> between limits of <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>−</mo><mn>0.5</mn></mrow><annotation encoding=\"application/x-tex\">-0.5</annotation></semantics></math></span> and <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>+</mo><mn>0.5</mn></mrow><annotation encoding=\"application/x-tex\">+0.5</annotation></semantics></math></span>. The drag coefficient is <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>C</mi><mi>D</mi></msub><mo>=</mo><mn>0.045</mn><mo>+</mo><mn>4</mn><mo stretchy=\"false\">(</mo><mn>0.5</mn><mi mathvariant=\"normal\">/</mi><mn>1.5</mn><mo>−</mo><mn>0.045</mn><mo stretchy=\"false\">)</mo><msubsup><mi>C</mi><mi>L</mi><mn>2</mn></msubsup></mrow><annotation encoding=\"application/x-tex\">C_D = 0.045 + 4(0.5/1.5 - 0.045) C_L^2</annotation></semantics></math></span>. These are assumed aerodynamic properties.</p>\n<p>Eleven seconds after exit the passenger flight has gained 82 m/s eastward relative to the air. It is climbing at 610 m/s. Fast freight is still coasting when it crosses 100 km, travelling east at 496 m/s relative to the rotating atmosphere and climbing at 2,264 m/s.</p>\n<p><strong>The height of the pylon.</strong> A higher summit means a shorter structure for the same exit altitude. The 23 km row uses 0.055 kg/m³.</p>\n<table>\n<thead>\n<tr>\n<th>Summit altitude</th>\n<th>Pylon height</th>\n<th>Exit altitude</th>\n<th>Aero <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">\\Delta v</annotation></semantics></math></span> (cargo 3 km/s, purpose-built)</th>\n<th>Aero <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">\\Delta v</annotation></semantics></math></span> (human 780 m/s, full bank)</th>\n<th>Human peak g</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>5 km</td>\n<td>10 km</td>\n<td>15 km</td>\n<td>1,117 m/s</td>\n<td>258 m/s</td>\n<td>2.7 g</td>\n</tr>\n<tr>\n<td>5 km</td>\n<td>15 km</td>\n<td>20 km</td>\n<td>510 m/s</td>\n<td>118 m/s</td>\n<td>1.2 g</td>\n</tr>\n<tr>\n<td><strong>8 km</strong></td>\n<td><strong>10 km</strong></td>\n<td><strong>18 km</strong></td>\n<td><strong>699 m/s</strong></td>\n<td><strong>162 m/s</strong></td>\n<td><strong>1.7 g</strong></td>\n</tr>\n<tr>\n<td>8 km</td>\n<td>12 km</td>\n<td>20 km</td>\n<td>510 m/s</td>\n<td>118 m/s</td>\n<td>1.2 g</td>\n</tr>\n<tr>\n<td>8 km</td>\n<td>15 km</td>\n<td>23 km</td>\n<td>315 m/s</td>\n<td>73 m/s</td>\n<td>0.8 g</td>\n</tr>\n</tbody></table>\n<p>Lower the exit from 18 km to 15 km and the passenger flight gains about 258 m/s instead of 162 in this approximation. Cargo could gain about 1,117 m/s, at the price of a 46 g peak.</p>\n<p><strong>Why stop at eighteen kilometres?</strong> Keep the freight vehicle, engines, tanks and reserve fixed. Change the payload and solve the flight again at each height, always leaving the tube vertically at 3 km/s. These loads combine lift and drag at the new departure mass.</p>\n<table>\n<thead>\n<tr>\n<th>Exit</th>\n<th>Tower above summit</th>\n<th>Peak load in air</th>\n<th>Cargo delivered</th>\n</tr>\n</thead>\n<tbody><tr>\n<td><strong>18 km</strong></td>\n<td><strong>10 km</strong></td>\n<td><strong>34.3 g</strong></td>\n<td><strong>47.6 t</strong></td>\n</tr>\n<tr>\n<td>19 km</td>\n<td>11 km</td>\n<td>29.4 g</td>\n<td>45.3 t</td>\n</tr>\n<tr>\n<td>20 km</td>\n<td>12 km</td>\n<td>25.2 g</td>\n<td>43.3 t</td>\n</tr>\n</tbody></table>\n<p>Two more kilometres of tower take nine g off the freight vehicle. They also cost 4.3 tonnes of cargo on every flight. If the stronger ship needed at 18 km weighs another five tonnes, the advantage has gone.</p>\n<p><strong>How much speed do the passengers need?</strong> The original push from the mountain would leave 727 m/s at the lower exit. With eleven seconds to ignition and a restart, the ship would arrive 540 kg short of its reserve. At 760 m/s it clears the allowance by just 90 kg. I chose 780 m/s for the ride in the opening pages. Even then the margin is only 470 kg. This is a choice about the whole flight, including the climb inside the mountain (<a href=\"#\" data-ref=\"E\">E</a>).</p>\n<p><strong>Propellant savings across the design envelope.</strong> For comparison, round the cargo turn to a speed allowance and vary the engine duty. These are hypothetical budgets. The flight in B already includes the turn. The first row gives the wing no credit. Each row is a separate budget for 100 t after the burn. Changing the propellant changes the exit mass and would require a fresh calculation of the turn. First try hydrolox at 465 s.</p>\n<table>\n<thead>\n<tr>\n<th>Exit altitude</th>\n<th>Aero <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">\\Delta v</annotation></semantics></math></span> (cargo)</th>\n<th>Engine duty</th>\n<th>Mass ratio</th>\n<th>Propellant (t)</th>\n<th>Savings vs 9.2 km/s kerolox</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>30 km (launcher only)</td>\n<td>~0</td>\n<td>7.7 km/s</td>\n<td>5.41</td>\n<td>441</td>\n<td>59%</td>\n</tr>\n<tr>\n<td>25 km</td>\n<td>~220 m/s</td>\n<td>7.5 km/s</td>\n<td>5.18</td>\n<td>418</td>\n<td>61%</td>\n</tr>\n<tr>\n<td>20 km</td>\n<td>~500 m/s</td>\n<td>7.2 km/s</td>\n<td>4.85</td>\n<td>385</td>\n<td>64%</td>\n</tr>\n<tr>\n<td>18 km</td>\n<td>~700 m/s</td>\n<td>7.0 km/s</td>\n<td>4.64</td>\n<td>364</td>\n<td>66%</td>\n</tr>\n<tr>\n<td>15 km</td>\n<td>~1,100 m/s</td>\n<td>6.6 km/s</td>\n<td>4.25</td>\n<td>325</td>\n<td>70%</td>\n</tr>\n</tbody></table>\n<p>For NTP (<span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>I</mi><mrow><mi>s</mi><mi>p</mi></mrow></msub></mrow><annotation encoding=\"application/x-tex\">I_{sp}</annotation></semantics></math></span> = 900 s):</p>\n<table>\n<thead>\n<tr>\n<th>Exit altitude</th>\n<th>Aero <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">\\Delta v</annotation></semantics></math></span> (cargo)</th>\n<th>Engine duty</th>\n<th>Mass ratio</th>\n<th>Propellant (t)</th>\n<th>Savings vs 9.2 km/s kerolox</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>30 km (launcher only)</td>\n<td>~0</td>\n<td>7.7 km/s</td>\n<td>2.39</td>\n<td>139</td>\n<td>87%</td>\n</tr>\n<tr>\n<td>20 km</td>\n<td>~500 m/s</td>\n<td>7.2 km/s</td>\n<td>2.26</td>\n<td>126</td>\n<td>88%</td>\n</tr>\n<tr>\n<td>15 km</td>\n<td>~1,100 m/s</td>\n<td>6.6 km/s</td>\n<td>2.11</td>\n<td>111</td>\n<td>90%</td>\n</tr>\n</tbody></table>\n<p><strong>What drag takes.</strong> At <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>L</mi><mi mathvariant=\"normal\">/</mi><mi>D</mi><mo>=</mo><mn>2</mn></mrow><annotation encoding=\"application/x-tex\">L/D = 2</annotation></semantics></math></span> the drag impulse is half the lift impulse. At <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>L</mi><mi mathvariant=\"normal\">/</mi><mi>D</mi><mo>=</mo><mn>1.5</mn></mrow><annotation encoding=\"application/x-tex\">L/D = 1.5</annotation></semantics></math></span> it is two thirds. Neither the fixed-direction estimate nor the simple geometry below accounts for that loss of speed or for gravity during the turn.</p>\n<p><strong>Five flights through one bore.</strong> For each proposed engine duty, use its own hydrolox mass ratio to estimate lift at 18 km. The propellant column counts tonnes burned per 100 t after the burn. For the first and last rows I use the vehicles in B and the curve loads in E. The three intermediate rows are design allowances, with 490 m² of wing per 100 t after the burn and a specific impulse of 465 s.</p>\n<table>\n<thead>\n<tr>\n<th>Vehicle class</th>\n<th>Peak g in curve</th>\n<th>Exit velocity</th>\n<th>Aero Δv</th>\n<th>Engine duty (hydrolox)</th>\n<th>Propellant per 100 t</th>\n<th>Savings</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Human-rated</td>\n<td>6.18 g</td>\n<td>780 m/s</td>\n<td>~162 m/s</td>\n<td>7.744 km/s</td>\n<td>473 t</td>\n<td>56%</td>\n</tr>\n<tr>\n<td>Sensitive cargo (electronics, optics)</td>\n<td>15 g</td>\n<td>~1.1 km/s</td>\n<td>~233 m/s</td>\n<td>7.6 km/s</td>\n<td>429 t</td>\n<td>60%</td>\n</tr>\n<tr>\n<td>Standard cargo (machinery, tanks)</td>\n<td>30 g</td>\n<td>~1.6 km/s</td>\n<td>~346 m/s</td>\n<td>7.5 km/s</td>\n<td>418 t</td>\n<td>61%</td>\n</tr>\n<tr>\n<td>Ruggedised cargo (bulk metal, water)</td>\n<td>50 g</td>\n<td>~2.1 km/s</td>\n<td>~465 m/s</td>\n<td>7.4 km/s</td>\n<td>407 t</td>\n<td>62%</td>\n</tr>\n<tr>\n<td>Hardened cargo (aggregate, probes)</td>\n<td>58.40 g</td>\n<td>~3.0 km/s</td>\n<td>~699 m/s</td>\n<td>7.120 km/s</td>\n<td>377 t</td>\n<td>65%</td>\n</tr>\n</tbody></table>\n<p>I propose a common 10.2 kilometres of tunnel with a different acceleration programme for each load (<a href=\"#\" data-ref=\"E\">E</a>). The clearance study in <a href=\"#\" data-ref=\"F\">F</a> covers the passenger flight and the fastest freight flight.</p>\n<p><strong>The Pythagorean Dividend.</strong> In an ideal constant-speed bank, <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mi>v</mi><mtext>total</mtext><mn>2</mn></msubsup><mo>=</mo><msubsup><mi>v</mi><mi>v</mi><mn>2</mn></msubsup><mo>+</mo><msubsup><mi>v</mi><mi>h</mi><mn>2</mn></msubsup></mrow><annotation encoding=\"application/x-tex\">v_{\\text{total}}^2=v_v^2+v_h^2</annotation></semantics></math></span>. A modest horizontal gain consumes a small part of the larger vertical component:</p>\n<table>\n<thead>\n<tr>\n<th>Case</th>\n<th>Initial vertical</th>\n<th>Horizontal gain</th>\n<th>Vertical after bank</th>\n<th>Vertical speed lost</th>\n<th>Share lost</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Cargo (3 km/s exit)</td>\n<td>3,000 m/s</td>\n<td>500 m/s</td>\n<td><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mrow><msup><mn>3000</mn><mn>2</mn></msup><mo>−</mo><msup><mn>500</mn><mn>2</mn></msup></mrow></msqrt><mo>≈</mo><mn>2,958</mn></mrow><annotation encoding=\"application/x-tex\">\\sqrt{3000^2 - 500^2} \\approx 2{,}958</annotation></semantics></math></span> m/s</td>\n<td>42 m/s</td>\n<td>1.4%</td>\n</tr>\n<tr>\n<td>Human (780 m/s exit)</td>\n<td>780 m/s</td>\n<td>100 m/s</td>\n<td><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mrow><msup><mn>780</mn><mn>2</mn></msup><mo>−</mo><msup><mn>100</mn><mn>2</mn></msup></mrow></msqrt><mo>≈</mo><mn>773.6</mn></mrow><annotation encoding=\"application/x-tex\">\\sqrt{780^2 - 100^2} \\approx 773.6</annotation></semantics></math></span> m/s</td>\n<td>6.4 m/s</td>\n<td>0.8%</td>\n</tr>\n</tbody></table>\n<p>These 6.4 and 42 metres per second are the geometric cost alone. A real bank costs more.</p>"},{"id":"C3","title":"Cargo Structural and Thermal Survivability at Exit","html":"<p><em>The cargo vehicle exits at 3 km/s and 18 km altitude, near Mach 10. What happens in the first few seconds?</em></p>\n<p><strong>Reference vehicle.</strong> The 481.1 t at exit includes 385 t of propellant, 48.5 t of vehicle and 47.6 t of payload. The wing covers about 490 m².</p>\n<h4>1. Aerodynamic Loads</h4>\n<p>Speed of sound at 18 km: <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>c</mi><mo>=</mo><msqrt><mrow><mi>γ</mi><mi>R</mi><mi>T</mi></mrow></msqrt><mo>=</mo><msqrt><mrow><mn>1.4</mn><mo>×</mo><mn>287</mn><mo>×</mo><mn>216.65</mn></mrow></msqrt><mo>≈</mo><mn>295</mn></mrow><annotation encoding=\"application/x-tex\">c = \\sqrt{\\gamma R T} = \\sqrt{1.4 \\times 287 \\times 216.65} \\approx 295</annotation></semantics></math></span> m/s. Mach number at exit: <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>M</mi><mo>=</mo><mn>3000</mn><mi mathvariant=\"normal\">/</mi><mn>295</mn><mo>≈</mo><mn>10.2</mn></mrow><annotation encoding=\"application/x-tex\">M = 3000/295 \\approx 10.2</annotation></semantics></math></span>.</p>\n<p>Dynamic pressure: <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>q</mi><mn>0</mn></msub><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><msub><mi>ρ</mi><mn>0</mn></msub><msubsup><mi>v</mi><mn>0</mn><mn>2</mn></msubsup><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>×</mo><mn>0.122</mn><mo>×</mo><mn>9</mn><mo>×</mo><msup><mn>10</mn><mn>6</mn></msup><mo>=</mo><mn>549</mn></mrow><annotation encoding=\"application/x-tex\">q_0 = \\tfrac{1}{2} \\rho_0 v_0^2 = \\tfrac{1}{2} \\times 0.122 \\times 9 \\times 10^6 = 549</annotation></semantics></math></span> kPa.</p>\n<p>Stagnation (total) pressure at the nose: Using the normal-shock Rayleigh Pitot formula at <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>M</mi><mo>=</mo><mn>10.2</mn></mrow><annotation encoding=\"application/x-tex\">M = 10.2</annotation></semantics></math></span>:</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mfrac><msub><mi>P</mi><mtext>stag</mtext></msub><msub><mi>P</mi><mtext>static</mtext></msub></mfrac><mo>≈</mo><mfrac><msub><mi>P</mi><mn>2</mn></msub><msub><mi>P</mi><mn>1</mn></msub></mfrac><mo>×</mo><mfrac><msub><mi>P</mi><msub><mn>0</mn><mn>2</mn></msub></msub><msub><mi>P</mi><mn>2</mn></msub></mfrac><mo>≈</mo><mn>121.2</mn><mo>×</mo><mn>1.109</mn><mo>≈</mo><mn>134.4</mn></mrow><annotation encoding=\"application/x-tex\">\\frac{P_{\\text{stag}}}{P_{\\text{static}}} \\approx \\frac{P_2}{P_1} \\times \\frac{P_{0_2}}{P_2} \\approx 121.2 \\times 1.109 \\approx 134.4</annotation></semantics></math></span></p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>P</mi><mtext>stag</mtext></msub><mo>=</mo><mn>134.4</mn><mo>×</mo><mn>7,565</mn><mtext> Pa</mtext><mo>≈</mo><mn>1,017</mn><mtext> kPa</mtext><mo>=</mo><mn>10.17</mn><mtext> bar</mtext></mrow><annotation encoding=\"application/x-tex\">P_{\\text{stag}} = 134.4 \\times 7{,}565 \\text{ Pa} \\approx 1{,}017 \\text{ kPa} = 10.17 \\text{ bar}</annotation></semantics></math></span></p>\n<p>The peak pressure lasts only part of the climb. To estimate the total impulse we need to know how quickly the load falls.</p>\n<p><strong>Force decomposition during the aero bank</strong> (<span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>C</mi><mi>L</mi></msub><mo>=</mo><mn>0.5</mn></mrow><annotation encoding=\"application/x-tex\">C_L = 0.5</annotation></semantics></math></span>, <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>L</mi><mi mathvariant=\"normal\">/</mi><mi>D</mi><mo>=</mo><mn>1.5</mn></mrow><annotation encoding=\"application/x-tex\">L/D = 1.5</annotation></semantics></math></span>):</p>\n<ul>\n<li>Lift is <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><mi>L</mi></msub><mo>=</mo><msub><mi>C</mi><mi>L</mi></msub><msub><mi>q</mi><mn>0</mn></msub><mi>S</mi><mo>≈</mo><mn>134.5</mn></mrow><annotation encoding=\"application/x-tex\">F_L=C_L q_0 S \\approx 134.5</annotation></semantics></math></span> MN, or about 28.5 g.</li>\n<li>Drag is <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><mi>D</mi></msub><mo>=</mo><msub><mi>F</mi><mi>L</mi></msub><mi mathvariant=\"normal\">/</mi><mo stretchy=\"false\">(</mo><mi>L</mi><mi mathvariant=\"normal\">/</mi><mi>D</mi><mo stretchy=\"false\">)</mo><mo>≈</mo><mn>89.7</mn></mrow><annotation encoding=\"application/x-tex\">F_D=F_L/(L/D)\\approx89.7</annotation></semantics></math></span> MN, or about 19.0 g.</li>\n<li>Together they give <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mrow><msup><mn>28.5</mn><mn>2</mn></msup><mo>+</mo><msup><mn>19.0</mn><mn>2</mn></msup></mrow></msqrt><mo>≈</mo><mn>34.3</mn></mrow><annotation encoding=\"application/x-tex\">\\sqrt{28.5^2+19.0^2}\\approx34.3</annotation></semantics></math></span> g.</li>\n</ul>\n<p><strong>Duration.</strong> In the constant-speed approximation the aerodynamic forces decay exponentially as the vehicle climbs into thinning air. The e-folding time is <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>τ</mi><mo>=</mo><mi>H</mi><mi mathvariant=\"normal\">/</mi><msub><mi>v</mi><mn>0</mn></msub><mo>=</mo><mn>7500</mn><mi mathvariant=\"normal\">/</mi><mn>3000</mn><mo>=</mo><mn>2.5</mn></mrow><annotation encoding=\"application/x-tex\">\\tau = H/v_0 = 7500/3000 = 2.5</annotation></semantics></math></span> s.</p>\n<table>\n<thead>\n<tr>\n<th>Time after exit</th>\n<th>Force as % of peak</th>\n<th>Cumulative impulse</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>0 s</td>\n<td>100%</td>\n<td>0%</td>\n</tr>\n<tr>\n<td>1.7 s</td>\n<td>50%</td>\n<td>50%</td>\n</tr>\n<tr>\n<td>2.5 s</td>\n<td>37%</td>\n<td>63%</td>\n</tr>\n<tr>\n<td>5.0 s</td>\n<td>14%</td>\n<td>86%</td>\n</tr>\n<tr>\n<td>7.5 s</td>\n<td>5%</td>\n<td>95%</td>\n</tr>\n</tbody></table>\n<h4>2. Thermal Loading</h4>\n<p>Take a nose radius <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>R</mi><mi>n</mi></msub><mo>=</mo><mn>1.0</mn></mrow><annotation encoding=\"application/x-tex\">R_n=1.0</annotation></semantics></math></span> m and use the <a href=\"https://ntrs.nasa.gov/api/citations/20060004824/downloads/20060004824.pdf#page=4\" target=\"_blank\" rel=\"noopener noreferrer\">Sutton–Graves estimate</a> for convective heating at the nose.</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mover accent=\"true\"><mi>q</mi><mo>˙</mo></mover><mtext>stag</mtext></msub><mo>=</mo><mn>1.83</mn><mo>×</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>4</mn></mrow></msup><mo>×</mo><msup><mrow><mo fence=\"true\">(</mo><mfrac><msub><mi>ρ</mi><mn>0</mn></msub><msub><mi>R</mi><mi>n</mi></msub></mfrac><mo fence=\"true\">)</mo></mrow><mn>0.5</mn></msup><mo>×</mo><msubsup><mi>v</mi><mn>0</mn><mn>3</mn></msubsup><mo>=</mo><mn>1.83</mn><mo>×</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>4</mn></mrow></msup><mo>×</mo><mo stretchy=\"false\">(</mo><mn>0.122</mn><msup><mo stretchy=\"false\">)</mo><mn>0.5</mn></msup><mo>×</mo><mo stretchy=\"false\">(</mo><mn>3000</mn><msup><mo stretchy=\"false\">)</mo><mn>3</mn></msup><mo>≈</mo><mn>1.73</mn><msup><mtext> MW/m</mtext><mn>2</mn></msup></mrow><annotation encoding=\"application/x-tex\">\\dot{q}_{\\text{stag}} = 1.83 \\times 10^{-4} \\times \\left(\\frac{\\rho_0}{R_n}\\right)^{0.5} \\times v_0^3 = 1.83 \\times 10^{-4} \\times (0.122)^{0.5} \\times (3000)^3 \\approx 1.73 \\text{ MW/m}^2</annotation></semantics></math></span></p>\n<p>Since density decays as <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>e</mi><mrow><mo>−</mo><msub><mi>v</mi><mn>0</mn></msub><mi>t</mi><mi mathvariant=\"normal\">/</mi><mi>H</mi></mrow></msup></mrow><annotation encoding=\"application/x-tex\">e^{-v_0 t / H}</annotation></semantics></math></span>, heating rate decays as <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>e</mi><mrow><mo>−</mo><msub><mi>v</mi><mn>0</mn></msub><mi>t</mi><mi mathvariant=\"normal\">/</mi><mn>2</mn><mi>H</mi></mrow></msup></mrow><annotation encoding=\"application/x-tex\">e^{-v_0 t / 2H}</annotation></semantics></math></span>. Integrating:</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>Q</mi><mtext>total</mtext></msub><mo>=</mo><msubsup><mo>∫</mo><mn>0</mn><mi mathvariant=\"normal\">∞</mi></msubsup><msub><mover accent=\"true\"><mi>q</mi><mo>˙</mo></mover><mn>0</mn></msub><mtext> </mtext><msup><mi>e</mi><mrow><mo>−</mo><msub><mi>v</mi><mn>0</mn></msub><mi>t</mi><mi mathvariant=\"normal\">/</mi><mn>2</mn><mi>H</mi></mrow></msup><mtext> </mtext><mi>d</mi><mi>t</mi><mo>=</mo><msub><mover accent=\"true\"><mi>q</mi><mo>˙</mo></mover><mn>0</mn></msub><mo>⋅</mo><mfrac><mrow><mn>2</mn><mi>H</mi></mrow><msub><mi>v</mi><mn>0</mn></msub></mfrac><mo>=</mo><mn>1.726</mn><mo>×</mo><msup><mn>10</mn><mn>6</mn></msup><mo>×</mo><mfrac><mrow><mn>2</mn><mo>×</mo><mn>7500</mn></mrow><mn>3000</mn></mfrac><mo>≈</mo><mrow><mn mathvariant=\"bold\">8.6</mn><msup><mtext> MJ/m</mtext><mn mathvariant=\"bold\">2</mn></msup></mrow></mrow><annotation encoding=\"application/x-tex\">Q_{\\text{total}} = \\int_0^\\infty \\dot{q}_0 \\, e^{-v_0 t / 2H} \\, dt = \\dot{q}_0 \\cdot \\frac{2H}{v_0} = 1.726 \\times 10^6 \\times \\frac{2 \\times 7500}{3000} \\approx \\mathbf{8.6 \\text{ MJ/m}^2}</annotation></semantics></math></span></p>\n<p><strong>Why duration matters.</strong> The heat flux falls half as fast as the force in the exponent. A five-second exposure at peak flux delivers as much heat as the whole idealised climb. A returning vehicle follows a different path. We would need its heating history to size the shield.</p>\n<h4>3. Structural Analysis</h4>\n<p><strong>Bending at the wing root.</strong> Put half the 134.5 MN of lift on each wing. With an assumed four-metre moment arm on each side, the bending moment is</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>M</mi><mtext>bend</mtext></msub><mo>=</mo><mfrac><mn>134.5</mn><mn>2</mn></mfrac><mo>×</mo><mn>4</mn><mo>≈</mo><mn>269</mn><mtext> MN</mtext><mo>⋅</mo><mtext>m</mtext></mrow><annotation encoding=\"application/x-tex\">M_{\\text{bend}} = \\frac{134.5}{2} \\times 4 \\approx 269\\ \\text{MN}\\cdot\\text{m}</annotation></semantics></math></span></p>\n<p>Take a simplified carbon-fibre box section. The root chord is 16 m, the depth 7% of the chord and the assumed structural area 25% of the section. With the resisting material idealised at a distance <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>c</mi><mo>=</mo><mn>0.56</mn></mrow><annotation encoding=\"application/x-tex\">c = 0.56</annotation></semantics></math></span> m from the neutral axis,</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>A</mi><mtext>struct</mtext></msub><mo>≈</mo><mn>16</mn><mo>×</mo><mn>1.12</mn><mo>×</mo><mn>0.25</mn><mo>≈</mo><mn>4.48</mn><msup><mtext> m</mtext><mn>2</mn></msup><mo separator=\"true\">,</mo><mspace width=\"1em\"/><mi>σ</mi><mo>=</mo><mfrac><msub><mi>M</mi><mtext>bend</mtext></msub><mrow><msub><mi>A</mi><mtext>struct</mtext></msub><mo>⋅</mo><mi>c</mi></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>269</mn><mo>×</mo><msup><mn>10</mn><mn>6</mn></msup></mrow><mrow><mn>4.48</mn><mo>×</mo><mn>0.56</mn></mrow></mfrac><mo>≈</mo><mrow><mn mathvariant=\"bold\">107</mn><mtext> MPa</mtext></mrow></mrow><annotation encoding=\"application/x-tex\">A_{\\text{struct}} \\approx 16 \\times 1.12 \\times 0.25 \\approx 4.48 \\text{ m}^2, \\quad \\sigma = \\frac{M_{\\text{bend}}}{A_{\\text{struct}} \\cdot c} = \\frac{269 \\times 10^6}{4.48 \\times 0.56} \\approx \\mathbf{107 \\text{ MPa}}</annotation></semantics></math></span></p>\n<p>This gives the scale of the stress in an ideal section. Real joints, buckling, heating and repeated flights determine how much load a wing can carry.</p>\n<p><strong>Noise and vibration.</strong> Suppose pressure fluctuations have a root mean square of 0.5–1% of the dynamic pressure. At <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>q</mi><mo>=</mo><mn>549</mn></mrow><annotation encoding=\"application/x-tex\">q = 549</annotation></semantics></math></span> kPa that is 2.75–5.49 kPa, roughly 163–169 dB relative to 20 µPa. How that pulse reaches the cargo depends on the structure around it.</p>\n<h4>4. Integrated Stress Comparison: Exit vs Re-entry</h4>\n<p>The freight vehicle faces its sharpest acceleration on the way out. On the return it has to shed nearly eight kilometres per second. The two journeys ask different things of the same structure.</p>\n<p>In the fixed-direction approximation, the exit pulse delivers about 699 m/s of lift impulse and 466 m/s of drag impulse per kilogram, about 840 m/s in combination. That much drag would change the climb itself. A constant-speed calculation cannot settle whether the vehicle reaches orbit.</p>\n<h4>5. Design Requirements Summary</h4>\n<p>The test is a complete round trip. Can the vehicle hold its bank through the pressure pulse, protect its load, survive the return and fly again within the mass allowance? The 34.3 g estimate concerns the air at exit. The separate load in the tunnel reaches 58.4 g in the bend and 67.68 g on the vertical straight for hardened freight (E). Both count.</p>"},{"id":"D","title":"How Much Propellant Stays on the Ground?","html":"<p>Hold the final mass <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>m</mi><mi>f</mi></msub></mrow><annotation encoding=\"application/x-tex\">m_f</annotation></semantics></math></span> at 100 tonnes, including the empty vehicle, its payload and the remaining propellant. Let <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>m</mi><mn>0</mn></msub></mrow><annotation encoding=\"application/x-tex\">m_0</annotation></semantics></math></span> be the initial mass. The engine&#39;s specific impulse <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>I</mi><mrow><mi>s</mi><mi>p</mi></mrow></msub></mrow><annotation encoding=\"application/x-tex\">I_{sp}</annotation></semantics></math></span> times standard gravity <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>g</mi><mn>0</mn></msub></mrow><annotation encoding=\"application/x-tex\">g_0</annotation></semantics></math></span> gives the effective exhaust speed <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>v</mi><mi>e</mi></msub></mrow><annotation encoding=\"application/x-tex\">v_e</annotation></semantics></math></span>.</p>\n<p>Tsiolkovsky&#39;s equation <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi><mo>=</mo><msub><mi>v</mi><mi>e</mi></msub><mi>ln</mi><mo>⁡</mo><mo stretchy=\"false\">(</mo><msub><mi>m</mi><mn>0</mn></msub><mi mathvariant=\"normal\">/</mi><msub><mi>m</mi><mi>f</mi></msub><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">\\Delta v = v_e \\ln(m_0 / m_f)</annotation></semantics></math></span> gives a mass ratio <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>m</mi><mn>0</mn></msub><mi mathvariant=\"normal\">/</mi><msub><mi>m</mi><mi>f</mi></msub><mo>=</mo><msup><mi>e</mi><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi><mi mathvariant=\"normal\">/</mi><msub><mi>v</mi><mi>e</mi></msub></mrow></msup></mrow><annotation encoding=\"application/x-tex\">m_0/m_f = e^{\\Delta v / v_e}</annotation></semantics></math></span> and a propellant fraction <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>−</mo><msub><mi>m</mi><mi>f</mi></msub><mi mathvariant=\"normal\">/</mi><msub><mi>m</mi><mn>0</mn></msub><mo>=</mo><mn>1</mn><mo>−</mo><msup><mi>e</mi><mrow><mo>−</mo><mi mathvariant=\"normal\">Δ</mi><mi>v</mi><mi mathvariant=\"normal\">/</mi><msub><mi>v</mi><mi>e</mi></msub></mrow></msup></mrow><annotation encoding=\"application/x-tex\">1 - m_f/m_0 = 1 - e^{-\\Delta v / v_e}</annotation></semantics></math></span>. <a href=\"#\" data-ref=\"K\">Appendix K</a> counts only the cargo when pricing a delivery.</p>\n<p>Kerolox burns kerosene with oxygen. Hydrolox burns hydrogen with oxygen. Nuclear thermal propulsion (NTP) heats hydrogen in a reactor. The first two rows are optimistic assumptions at fixed specific impulse. Q uses different, trajectory-averaged values for launch from the ground.</p>\n<table>\n<thead>\n<tr>\n<th>Scenario</th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">\\Delta v</annotation></semantics></math></span> (km/s)</th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>I</mi><mrow><mi>s</mi><mi>p</mi></mrow></msub></mrow><annotation encoding=\"application/x-tex\">I_{sp}</annotation></semantics></math></span> (s)</th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>v</mi><mi>e</mi></msub></mrow><annotation encoding=\"application/x-tex\">v_e</annotation></semantics></math></span> (km/s)</th>\n<th>Mass ratio</th>\n<th>Propellant (t)</th>\n<th>Savings</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>All-rocket, kerolox</td>\n<td>9.2</td>\n<td>380</td>\n<td>3.73</td>\n<td>11.81</td>\n<td>1,081</td>\n<td>—</td>\n</tr>\n<tr>\n<td>All-rocket, hydrolox</td>\n<td>9.2</td>\n<td>465</td>\n<td>4.56</td>\n<td>7.52</td>\n<td>652</td>\n<td>40%</td>\n</tr>\n<tr>\n<td><strong>Launcher + aero (18 km human, 780 m/s) + hydrolox</strong></td>\n<td><strong>7.744</strong></td>\n<td><strong>452.3</strong></td>\n<td><strong>4.44</strong></td>\n<td><strong>5.73</strong></td>\n<td><strong>473</strong></td>\n<td><strong>56%</strong></td>\n</tr>\n<tr>\n<td>Launcher + aero (18 km cargo) + hydrolox</td>\n<td>7.120</td>\n<td>465</td>\n<td>4.56</td>\n<td>4.77</td>\n<td>377</td>\n<td>65%</td>\n</tr>\n<tr>\n<td>Launcher + aero (18 km cargo) + NTP</td>\n<td>7.120</td>\n<td>900</td>\n<td>8.83</td>\n<td>2.24</td>\n<td>124</td>\n<td>89%</td>\n</tr>\n</tbody></table>\n<p>Savings use the all-rocket kerolox baseline. The two assisted hydrolox rows use the flights in <a href=\"#\" data-ref=\"B\">Appendix B</a>. The passenger ship actually reaches orbit weighing 94.51 t and the freighter 100.95 t.</p>\n<p><a href=\"#\" data-ref=\"D2\">Appendix D2</a> separates the savings from the engine choice and the assisted flight.</p>"},{"id":"D2","title":"Savings Decomposition","html":"<p>The cargo flight saves 704 tonnes in the comparison above. How much comes from the mountain, including the turn, and how much from the engine? Change one assumption at a time. The shares depend on the order.</p>\n<table>\n<thead>\n<tr>\n<th>Step</th>\n<th>Change</th>\n<th>Isp (s)</th>\n<th>Δv (km/s)</th>\n<th>Propellant (t)</th>\n<th>Incremental saving</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Baseline: all-rocket kerolox</td>\n<td>—</td>\n<td>380</td>\n<td>9.2</td>\n<td>1,081</td>\n<td>—</td>\n</tr>\n<tr>\n<td>1. Switch to vacuum hydrolox</td>\n<td>Isp 380→465</td>\n<td>465</td>\n<td>9.2</td>\n<td>652</td>\n<td>429 t (61% of total)</td>\n</tr>\n<tr>\n<td>2. Assisted flight</td>\n<td>Δv 9.2→7.12</td>\n<td>465</td>\n<td>7.12</td>\n<td>377</td>\n<td>275 t (39% of total)</td>\n</tr>\n</tbody></table>\n<p>The largest saving in this order comes from the engine. The reason the gains compound is visible in <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>m</mi><mrow><mi>p</mi><mi>r</mi><mi>o</mi><mi>p</mi><mi>e</mi><mi>l</mi><mi>l</mi><mi>a</mi><mi>n</mi><mi>t</mi></mrow></msub><mo>=</mo><msub><mi>m</mi><mrow><mi>f</mi><mi>i</mi><mi>n</mi><mi>a</mi><mi>l</mi></mrow></msub><mo>×</mo><mo stretchy=\"false\">(</mo><msup><mi>e</mi><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi><mi mathvariant=\"normal\">/</mi><msub><mi>v</mi><mi>e</mi></msub></mrow></msup><mo>−</mo><mn>1</mn><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">m_{propellant} = m_{final} \\times (e^{\\Delta v / v_e} - 1)</annotation></semantics></math></span>. The launcher reduces the speed the engine must supply. Hydrogen raises the exhaust speed. Together they bring the exponent from <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>9.2</mn><mi mathvariant=\"normal\">/</mi><mn>3.73</mn><mo>=</mo><mn>2.47</mn></mrow><annotation encoding=\"application/x-tex\">9.2/3.73=2.47</annotation></semantics></math></span> to <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>7.12</mn><mi mathvariant=\"normal\">/</mi><mn>4.56</mn><mo>=</mo><mn>1.56</mn></mrow><annotation encoding=\"application/x-tex\">7.12/4.56=1.56</annotation></semantics></math></span>. The mass ratio falls 60% and the propellant mass 65%.</p>\n<p><strong>Other engines.</strong> These comparisons use the same 7.12 km/s cargo budget and the same 100 t final mass. The 348 s kerolox example here differs from D&#39;s 380 s reference.</p>\n<table>\n<thead>\n<tr>\n<th>Propellant</th>\n<th>Sea-level Isp (s)</th>\n<th>Vacuum Isp (s)</th>\n<th>Propellant at 7.12 km/s duty (t)</th>\n<th>Savings vs kerolox baseline</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Kerolox (RP-1/LOX)</td>\n<td>~282</td>\n<td>~348</td>\n<td>706</td>\n<td>35%</td>\n</tr>\n<tr>\n<td>Methalox (CH₄/LOX)</td>\n<td>~327</td>\n<td>~363</td>\n<td>639</td>\n<td>41%</td>\n</tr>\n<tr>\n<td>Hydrolox (H₂/LOX)</td>\n<td>~366</td>\n<td>~465</td>\n<td>377</td>\n<td>65%</td>\n</tr>\n<tr>\n<td>NTP (H₂ expander)</td>\n<td>—</td>\n<td>~900</td>\n<td>124</td>\n<td>89%</td>\n</tr>\n</tbody></table>\n<p>The tabulated vacuum values for kerolox and methalox differ by about 4% (348 and 363 s). Hydrolox at 465 s is 28% above methalox, reducing the modelled propellant from 639 to 377 t. The lifting body offers volume for hydrogen&#39;s larger tanks.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"6\">[6]</a></sup> <sup><a href=\"#\" data-ref=\"Refs\" data-num=\"19\">[19]</a></sup></p>\n<p><strong>How much turns on the engine?</strong> At the same 18 km exit, substituting the passenger thrust and specific impulse in the freight calculation brings the load down from 47.6 to 42.3 tonnes. I kept the empty mass fixed. A heavier installation would leave less room for freight.</p>"},{"id":"E","title":"Launcher Acceleration and Path Length","html":"<p><em>The mountain provides the structure; the bore provides the path.</em></p>\n<p>Required acceleration track length: <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>s</mi><mo>=</mo><msup><mi>v</mi><mn>2</mn></msup><mi mathvariant=\"normal\">/</mi><mo stretchy=\"false\">(</mo><mn>2</mn><mi>a</mi><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">s = v^2 / (2a)</annotation></semantics></math></span></p>\n<table>\n<thead>\n<tr>\n<th>Exit speed</th>\n<th>3 g (human ref)</th>\n<th>5 g (crew peak)</th>\n<th>10 g (cargo gentle)</th>\n<th>20 g (cargo ref)</th>\n<th>30 g (cargo max)</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>1.5 km/s</td>\n<td>38.2 km</td>\n<td>22.9 km</td>\n<td>11.5 km</td>\n<td>5.7 km</td>\n<td>3.8 km</td>\n</tr>\n<tr>\n<td>2.0 km/s</td>\n<td>68.0 km</td>\n<td>40.8 km</td>\n<td>20.4 km</td>\n<td>10.2 km</td>\n<td>6.8 km</td>\n</tr>\n<tr>\n<td>2.5 km/s</td>\n<td>106.2 km</td>\n<td>63.7 km</td>\n<td>31.9 km</td>\n<td>15.9 km</td>\n<td>10.6 km</td>\n</tr>\n<tr>\n<td>3.0 km/s</td>\n<td>153.0 km</td>\n<td>91.8 km</td>\n<td>45.9 km</td>\n<td>22.9 km</td>\n<td>15.3 km</td>\n</tr>\n</tbody></table>\n<p>My first sketch had the ship reach nearly 900 m/s before the track curved upwards. An 18 km circular arc through 70° would rise 13.84 km on its own. Put a 12 km straight approach in front of it and work back from an 8 km summit. The entrance ends up nearly ten kilometres below sea level.</p>\n<p>Here is a shorter path that fits the available rise. Imagine travelling in from the valley through an access tunnel to a departure hall about 195 m above sea level.</p>\n<table>\n<thead>\n<tr>\n<th>Powered track</th>\n<th align=\"right\">Length</th>\n<th align=\"right\">Height gained</th>\n<th align=\"right\">Passenger time</th>\n<th align=\"right\">Fast freight time</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Horizontal straight</td>\n<td align=\"right\">2,000 m</td>\n<td align=\"right\">0 m</td>\n<td align=\"right\">26.67 s</td>\n<td align=\"right\">8.16 s</td>\n</tr>\n<tr>\n<td>Quarter turn</td>\n<td align=\"right\">1,000 m</td>\n<td align=\"right\">605 m</td>\n<td align=\"right\">6.67 s</td>\n<td align=\"right\">2.04 s</td>\n</tr>\n<tr>\n<td>Vertical straight</td>\n<td align=\"right\">7,200 m</td>\n<td align=\"right\">7,200 m</td>\n<td align=\"right\">13.75 s</td>\n<td align=\"right\">4.09 s</td>\n</tr>\n<tr>\n<td><strong>Total to the summit</strong></td>\n<td align=\"right\"><strong>10,200 m</strong></td>\n<td align=\"right\"><strong>7,805 m</strong></td>\n<td align=\"right\"><strong>47.09 s</strong></td>\n<td align=\"right\"><strong>14.29 s</strong></td>\n</tr>\n</tbody></table>\n<p>The passenger ship takes the bend at 150 m/s. Fast freight takes it at 490 m/s. In the last 7.2 km, the passenger ship gains another 747 m/s and the freight ship another 2,543 m/s. Both leave the mountain travelling vertically.</p>\n<p><strong>The coast fixes the summit speed.</strong> Take constant gravity <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mo>=</mo><mn>9.80665</mn></mrow><annotation encoding=\"application/x-tex\">g = 9.80665</annotation></semantics></math></span> m/s². To emerge at speed <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">v</annotation></semantics></math></span> after coasting up <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>H</mi><mo>=</mo><mn>10,000</mn></mrow><annotation encoding=\"application/x-tex\">H = 10{,}000</annotation></semantics></math></span> m in vacuum, the ship must leave the coils at speed <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>V</mi></mrow><annotation encoding=\"application/x-tex\">V</annotation></semantics></math></span>. The time between those two events is <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi></mrow><annotation encoding=\"application/x-tex\">t</annotation></semantics></math></span>.</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>V</mi><mo>=</mo><msqrt><mrow><msup><mi>v</mi><mn>2</mn></msup><mo>+</mo><mn>2</mn><mi>g</mi><mi>H</mi></mrow></msqrt><mo separator=\"true\">,</mo><mspace width=\"2em\"/><mi>t</mi><mo>=</mo><mfrac><mrow><mn>2</mn><mi>H</mi></mrow><mrow><mi>V</mi><mo>+</mo><mi>v</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">V = \\sqrt{v^2 + 2gH}, \\qquad t = \\frac{2H}{V+v}</annotation></semantics></math></span></p>\n<table>\n<thead>\n<tr>\n<th>Flight</th>\n<th align=\"right\">At 8 km, coils end</th>\n<th align=\"right\">Time in vacuum above summit</th>\n<th align=\"right\">At 18 km, air begins</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Passenger</td>\n<td align=\"right\">896.96 m/s</td>\n<td align=\"right\">11.93 s</td>\n<td align=\"right\">780 m/s</td>\n</tr>\n<tr>\n<td>Fast freight</td>\n<td align=\"right\">3,032.51 m/s</td>\n<td align=\"right\">3.32 s</td>\n<td align=\"right\">3,000 m/s</td>\n</tr>\n</tbody></table>\n<p><strong>How to reproduce the bend.</strong> Let <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>u</mi></mrow><annotation encoding=\"application/x-tex\">u</annotation></semantics></math></span> be the fraction of the kilometre travelled along the curve. Measure the track angle <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>θ</mi></mrow><annotation encoding=\"application/x-tex\">\\theta</annotation></semantics></math></span> upwards from horizontal, in radians.</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>θ</mi><mo stretchy=\"false\">(</mo><mi>u</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mfrac><mi>π</mi><mn>2</mn></mfrac><mo stretchy=\"false\">(</mo><mn>3</mn><msup><mi>u</mi><mn>2</mn></msup><mo>−</mo><mn>2</mn><msup><mi>u</mi><mn>3</mn></msup><mo stretchy=\"false\">)</mo><mo separator=\"true\">,</mo><mspace width=\"2em\"/><mi>κ</mi><mo stretchy=\"false\">(</mo><mi>u</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mfrac><mrow><mn>3</mn><mi>π</mi></mrow><mrow><mn>1,000</mn><mtext> </mtext><mi mathvariant=\"normal\">m</mi></mrow></mfrac><mi>u</mi><mo stretchy=\"false\">(</mo><mn>1</mn><mo>−</mo><mi>u</mi><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">\\theta(u) = \\frac{\\pi}{2}(3u^2-2u^3), \\qquad\n\\kappa(u) = \\frac{3\\pi}{1{,}000\\ \\mathrm{m}}u(1-u)</annotation></semantics></math></span></p>\n<p>The curvature <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>κ</mi></mrow><annotation encoding=\"application/x-tex\">\\kappa</annotation></semantics></math></span> starts and ends at zero. At the tightest point the radius is 424 m. Integrating <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>sin</mi><mo>⁡</mo><mi>θ</mi></mrow><annotation encoding=\"application/x-tex\">\\sin\\theta</annotation></semantics></math></span> and <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>cos</mi><mo>⁡</mo><mi>θ</mi></mrow><annotation encoding=\"application/x-tex\">\\cos\\theta</annotation></semantics></math></span> along the curve gives the same distance in each direction, 605.14 m up and 605.14 m across. That puts the departure hall only 2.61 km horizontally from the shaft. The access tunnel from the valley could be much longer.</p>\n<p><strong>What do the passengers feel?</strong> Hold a constant speed <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>U</mi></mrow><annotation encoding=\"application/x-tex\">U</annotation></semantics></math></span> through the bend. The coils must both turn the ship and support its weight. Along the track they supply <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mi>sin</mi><mo>⁡</mo><mi>θ</mi></mrow><annotation encoding=\"application/x-tex\">g\\sin\\theta</annotation></semantics></math></span> per unit mass. Towards the centre of curvature they supply <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>U</mi><mn>2</mn></msup><mi>κ</mi><mo>+</mo><mi>g</mi><mi>cos</mi><mo>⁡</mo><mi>θ</mi></mrow><annotation encoding=\"application/x-tex\">U^2\\kappa + g\\cos\\theta</annotation></semantics></math></span>. Combining the two gives the load in units of gravity.</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>n</mi><mo>=</mo><msqrt><mrow><msup><mrow><mi>sin</mi><mo>⁡</mo></mrow><mn>2</mn></msup><mi>θ</mi><mo>+</mo><msup><mrow><mo fence=\"true\">(</mo><mfrac><mrow><msup><mi>U</mi><mn>2</mn></msup><mi>κ</mi></mrow><mi>g</mi></mfrac><mo>+</mo><mi>cos</mi><mo>⁡</mo><mi>θ</mi><mo fence=\"true\">)</mo></mrow><mn>2</mn></msup></mrow></msqrt></mrow><annotation encoding=\"application/x-tex\">n = \\sqrt{\\sin^2\\theta + \\left(\\frac{U^2\\kappa}{g}+\\cos\\theta\\right)^2}</annotation></semantics></math></span></p>\n<p>On a straight of length <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>L</mi></mrow><annotation encoding=\"application/x-tex\">L</annotation></semantics></math></span>, with initial and final speeds <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>v</mi><mn>0</mn></msub></mrow><annotation encoding=\"application/x-tex\">v_0</annotation></semantics></math></span> and <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>v</mi><mn>1</mn></msub></mrow><annotation encoding=\"application/x-tex\">v_1</annotation></semantics></math></span>, I let the net acceleration build over <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>τ</mi></mrow><annotation encoding=\"application/x-tex\">\\tau</annotation></semantics></math></span> seconds, hold it steady, then ease it away over the same time. The rise follows half a cosine wave, from zero to full acceleration, and the fall reverses it. By symmetry the average speed is halfway between the two speeds.</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>T</mi><mo>=</mo><mfrac><mrow><mn>2</mn><mi>L</mi></mrow><mrow><msub><mi>v</mi><mn>0</mn></msub><mo>+</mo><msub><mi>v</mi><mn>1</mn></msub></mrow></mfrac><mo separator=\"true\">,</mo><mspace width=\"2em\"/><msub><mi>a</mi><mi>max</mi><mo>⁡</mo></msub><mo>=</mo><mfrac><mrow><msub><mi>v</mi><mn>1</mn></msub><mo>−</mo><msub><mi>v</mi><mn>0</mn></msub></mrow><mrow><mi>T</mi><mo>−</mo><mi>τ</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">T = \\frac{2L}{v_0+v_1}, \\qquad a_{\\max}=\\frac{v_1-v_0}{T-\\tau}</annotation></semantics></math></span></p>\n<p>On the horizontal straight, support against gravity and acceleration along the track act at right angles. The peak load is <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mrow><mn>1</mn><mo>+</mo><mo stretchy=\"false\">(</mo><msub><mi>a</mi><mi>max</mi><mo>⁡</mo></msub><mi mathvariant=\"normal\">/</mi><mi>g</mi><msup><mo stretchy=\"false\">)</mo><mn>2</mn></msup></mrow></msqrt></mrow><annotation encoding=\"application/x-tex\">\\sqrt{1+(a_{\\max}/g)^2}</annotation></semantics></math></span>. On the vertical straight they add directly, giving <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>+</mo><msub><mi>a</mi><mi>max</mi><mo>⁡</mo></msub><mi mathvariant=\"normal\">/</mi><mi>g</mi></mrow><annotation encoding=\"application/x-tex\">1+a_{\\max}/g</annotation></semantics></math></span>.</p>\n<table>\n<thead>\n<tr>\n<th>Flight</th>\n<th align=\"right\">Ramp time at each end, horizontal / vertical</th>\n<th align=\"right\">Horizontal peak</th>\n<th align=\"right\">Bend peak</th>\n<th align=\"right\">Vertical peak</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Passenger</td>\n<td align=\"right\">2.0 s / 0.8 s</td>\n<td align=\"right\">1.18 g</td>\n<td align=\"right\">6.18 g</td>\n<td align=\"right\">6.88 g</td>\n</tr>\n<tr>\n<td>Fast freight</td>\n<td align=\"right\">0.5 s / 0.2 s</td>\n<td align=\"right\">6.60 g</td>\n<td align=\"right\">58.40 g</td>\n<td align=\"right\">67.68 g</td>\n</tr>\n</tbody></table>\n<p>The hardest part of the passenger ride comes <strong>after</strong> the bend. The ship holds 6.88 g for 12.15 seconds. Through the bend the cabin pitches at up to 20° a second. The seat would have to turn inside the cabin to keep the changing load across the chest. NASA sets different limits according to the direction and duration of the load.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"20\">[20]</a></sup> These figures describe the ship&#39;s centre of mass. They leave the seat motion, the rate of change of the load and the transition from the last coil into free fall to be tested.</p>\n<p><strong>What does the mountain feel?</strong> At peak vertical load the coils push up with 36.5 MN on the 541.675 t passenger ship and 319 MN on the 481.10 t freight ship. The mountain takes the opposite force. In the bend the magnetic cradle has to push harder on one side of the vehicle than the other. Uniform pressure around a cylinder would give zero sideways force.</p>\n<p>The <a href=\"https://www.newsd.admin.ch/newsd/message/attachments/39644.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">57 km Gotthard Base Tunnel</a> is nearly level. Here the builders would have to sink a 7.2 km vertical shaft. At a rock density of 2,300 kg/m³, two kilometres of rock above a cavern give a vertical stress of about 45 MPa from weight alone. Faults, water, temperature and the direction of the local stresses matter to the excavation and the vacuum seal.</p>\n<p>The builders would also have to hold the coils in alignment to within millimetres as they heat and cool on every departure. The path fits the available height. Whether it fits a particular mountain would take a geological survey.</p>"},{"id":"F","title":"What Holds Up the Pylon?","html":"<p><em>The terminal pylon remains the weakest engineering link in the architecture.</em></p>\n<p>I began by picturing a guyed radio mast. The stays would carry the wind load out to the mountain. They would also pull down on the mast. The steeper the mountainside, the more cable I would need to reach the rock for a given horizontal span, and the more compression I would put into the tower.</p>\n<p>Then I wondered how far I could let the tower move.</p>\n<p><strong>Two flights through one opening.</strong> Imagine looking down the tube from eighteen kilometres up. The two flights leave the mountain at the same point, travelling vertically on separate occasions. By the time they reach you, one passes about six metres west of the other. The Earth has turned beneath them. The passenger flight, the one farther west, has spent more than three times as long on the way up.</p>\n<p>For a first estimate, take latitude <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ϕ</mi><mo>=</mo><msup><mn>28.5</mn><mo>∘</mo></msup></mrow><annotation encoding=\"application/x-tex\">\\phi = 28.5^\\circ</annotation></semantics></math></span>, constant local gravity <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mo>=</mo><mn>9.80665</mn></mrow><annotation encoding=\"application/x-tex\">g = 9.80665</annotation></semantics></math></span> m/s² and the Earth&#39;s angular speed <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi mathvariant=\"normal\">Ω</mi><mo>=</mo><mn>7.292115</mn><mo>×</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>5</mn></mrow></msup></mrow><annotation encoding=\"application/x-tex\">\\Omega = 7.292115 \\times 10^{-5}</annotation></semantics></math></span> rad/s. At height <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>z</mi></mrow><annotation encoding=\"application/x-tex\">z</annotation></semantics></math></span> above the summit, the time of flight and the westward displacement to first order in <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi mathvariant=\"normal\">Ω</mi></mrow><annotation encoding=\"application/x-tex\">\\Omega</annotation></semantics></math></span> are<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"40\">[40]</a></sup></p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>t</mi><mo>=</mo><mfrac><mrow><mn>2</mn><mi>z</mi></mrow><mrow><mi>v</mi><mo>+</mo><msqrt><mrow><msup><mi>v</mi><mn>2</mn></msup><mo>−</mo><mn>2</mn><mi>g</mi><mi>z</mi></mrow></msqrt></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">t = \\frac{2z}{v + \\sqrt{v^2 - 2gz}}</annotation></semantics></math></span></p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>x</mi><mo>=</mo><mn>2</mn><mi mathvariant=\"normal\">Ω</mi><mi>cos</mi><mo>⁡</mo><mi>ϕ</mi><mrow><mo fence=\"true\">(</mo><mfrac><mrow><mi>v</mi><msup><mi>t</mi><mn>2</mn></msup></mrow><mn>2</mn></mfrac><mo>−</mo><mfrac><mrow><mi>g</mi><msup><mi>t</mi><mn>3</mn></msup></mrow><mn>6</mn></mfrac><mo fence=\"true\">)</mo></mrow></mrow><annotation encoding=\"application/x-tex\">x = 2\\Omega\\cos\\phi\\left(\\frac{vt^2}{2} - \\frac{gt^3}{6}\\right)</annotation></semantics></math></span></p>\n<table>\n<thead>\n<tr>\n<th>Flight</th>\n<th>Summit speed <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">v</annotation></semantics></math></span></th>\n<th>Time in pylon</th>\n<th>West of vertical at exit</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Passenger</td>\n<td>897 m/s</td>\n<td>11.93 s</td>\n<td>7.82 m</td>\n</tr>\n<tr>\n<td>Fast freight</td>\n<td>3,033 m/s</td>\n<td>3.32 s</td>\n<td>2.13 m</td>\n</tr>\n</tbody></table>\n<p>Draw a line halfway between the two paths at every height. It starts vertically at the summit and curves gently west, ending 4.97 m from vertical. That is where I would put the centre of the vacuum tube in still air.</p>\n<p>Suppose each vehicle needs a circle 30 m across, with another 1.5 m clear on every side. I chose both dimensions for the comparison. The 30 m circle allows more room than the 24.88 m wingspan of the craft in the film. The narrowest common opening at the top is then <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>30</mn><mo>+</mo><mn>3</mn><mo>+</mo><mn>5.69</mn><mo>=</mo><mn>38.69</mn></mrow><annotation encoding=\"application/x-tex\">30 + 3 + 5.69 = 38.69</annotation></semantics></math></span> m. A straight vertical tube would need 48.64 m. Give the curved tube a clear diameter of 68 m and the wind can move its centre 14.65 m east or west at the top before it spends that allowance. Every section below has to clear the passing vehicle too. These calculations do not establish a safe clearance for flight.</p>\n<p><strong>A tower without stays.</strong> Try four great columns forming a square 1,200 m across at the summit and 120 m across at the crown. A lattice braces the four faces. Inside it hang sections of aluminium tube, each about 30 m long. The outer structure carries the weight. Rings around the tube help it resist the pressure of the air outside.</p>\n<p>For this trial the four main columns have a combined cross-sectional area of 600 m² at the foot, tapering to 108 m² at the top. I allowed another 95% of their mass for the lattice, joints and transverse structure. At 1,600 kg/m³ for the frame material, the frame, liner and support allowances come to 11.84 million tonnes, before foundations, end closures or construction works.</p>\n<p><strong>A minute of wind.</strong> I modelled the tower as a tapered beam that bends and shears under its own weight and the wind. Give it an effective axial modulus of 140 GPa, shear rigidity of about 3% of its axial rigidity and 2% modal damping. Let a crosswind rise from calm to 20 m/s and fall back to calm over sixty seconds, with the same wind speed at every height. I used a sine-squared pulse and a drag coefficient of 1.2 on the projected width of the liner and one and a half faces of the frame. Make one face ten degrees warmer than the opposite face, with a coefficient of thermal expansion of two parts per million per degree.</p>\n<p>I took the largest displacement over the whole event, including the motion after the wind dies away. The gust moves the top 4.76 m. Uneven heating bows it another 1.51 m in the same direction. At the closest approach there are 8.38 m left beyond the allowance.</p>\n<table>\n<thead>\n<tr>\n<th>Change to the trial</th>\n<th>Clearance left beyond the allowance</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Add four tiers of stays</td>\n<td>+9.07 m</td>\n</tr>\n<tr>\n<td>Leave the frame free of stays</td>\n<td>+8.38 m</td>\n</tr>\n<tr>\n<td>Increase drag on the unstayed structure by 25%</td>\n<td>+7.19 m</td>\n</tr>\n<tr>\n<td>Reduce the opening to 60 m at the original drag coefficient</td>\n<td>+4.48 m</td>\n</tr>\n<tr>\n<td>Combine 25% more drag with a softer frame</td>\n<td>+4.36 m</td>\n</tr>\n<tr>\n<td>Double the peak wind speed to 40 m/s</td>\n<td>−5.90 m</td>\n</tr>\n</tbody></table>\n<p>In the softer frame the axial modulus falls to 110 GPa and the ratio of shear to axial rigidity falls by a quarter. A negative number means the flight has used up its allowance. A shortfall greater than 1.5 m puts the vehicle envelope through the wall.</p>\n<p><strong>How stiff must the frame be?</strong> I varied the effective axial modulus in steps of 5 GPa, keeping the geometry and density fixed. The first value to retain the allowance was 60 GPa in the original wind test. With 25% more drag, a quarter less relative shear rigidity and twice the thermal expansion, it was 90 GPa. Change the width or the weight of the tower and those numbers change with it.</p>\n<p>Stiffness tells us how far a member deforms under load. Strength tells us when it fails. A separate steady wind calculation at 70 m/s puts about 239 MPa of compression into the most heavily loaded main column in the reference frame. One diagonal reaches 53% of its ideal buckling load. Let it go twice as far between effective supports and that fraction quadruples.</p>\n<p>My first proposal drew on the tensile strength of carbon nanotube fibres.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"21\">[21]</a></sup> For these columns I would start with high-modulus carbon fibre. Toray reports compressive moduli of 293–325 GPa along the fibres in one family of unidirectional laminates. NASA measured 21–34 GPa in compression in three nanotube-fibre composites.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"41\">[41]</a></sup> What matters here is how much stiffness survives the journey from a strip of material to a braced column with joints in it.</p>\n<p><strong>Could you book a flight in January?</strong> I applied 613 complete wind profiles from weather balloons launched at Lhasa in 2025, taking the wind speed and direction at each kilometre from 8 to 18 km.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"42\">[42]</a></sup> With the same adverse temperature difference, the unstayed frame retained the allowance in 495 of those static calculations. In June, July and August it did so in 154 out of 154. In December, January and February, 62 out of 152.</p>\n<p>The balloons drift as they climb. Of 730 nominal observations, 117 were missing or incomplete. One year over Lhasa tells us little about gusts, vortex shedding or the wind over a particular ridge. Before I promised a departure in January I would want several winters of measurements on the mountain itself. Even on a day when every flight is cancelled, the tower has to stand.</p>\n<p><strong>Where I would start.</strong> Take two adjoining sections of tube. Each puts about 20.5 MN of weight into its supports. A 40 °C temperature change makes each section grow about 25 mm relative to the frame. The joint has to let that happen and hold a vacuum. I would start by applying a 40 kPa pressure difference from the outside and moving one support relative to the other. Small imperfections in the welded shell can change the load at which it buckles.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"43\">[43]</a></sup></p>\n<p>Then there is the mountain. Put the centre of our square on the tip of a cone sloping at 22.5° and the ground under each corner is 351 m below the summit. The calculation assumes four fixed feet at the same height. A survey could end the proposal there. The film shows one way the feet might sit in the rock. Its curved outer ribs simplify the bracing of the straight taper used in this calculation.</p>\n<p>How useful is the mountain if we never build the tower?</p>"},{"id":"F2","title":"What If the Tube Ends at the Summit?","html":"<p>Take away the tower and leave the coils and their timing exactly as in <a href=\"#\" data-ref=\"E\">E</a>. Both ships meet the air travelling vertically at 8 km. They meet it a little faster, too, because they have yet to spend ten kilometres of climb slowing down.</p>\n<table>\n<thead>\n<tr>\n<th>Flight</th>\n<th align=\"right\">Speed at the summit</th>\n<th align=\"right\">Dynamic pressure there</th>\n<th align=\"right\">Dynamic pressure with the tower at 18 km</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Passenger</td>\n<td align=\"right\">897 m/s</td>\n<td align=\"right\">212 kPa</td>\n<td align=\"right\">37 kPa</td>\n</tr>\n<tr>\n<td>Fast freight</td>\n<td align=\"right\">3,033 m/s</td>\n<td align=\"right\">2,422 kPa</td>\n<td align=\"right\">549 kPa</td>\n</tr>\n</tbody></table>\n<p>I used <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>q</mi><mo>=</mo><mi>ρ</mi><msup><mi>v</mi><mn>2</mn></msup><mi mathvariant=\"normal\">/</mi><mn>2</mn></mrow><annotation encoding=\"application/x-tex\">q = \\rho v^2/2</annotation></semantics></math></span> and air densities of 0.52675 and 0.122 kg/m³. To hold the passenger flight to the 40 kPa comparison in <a href=\"#\" data-ref=\"A\">A</a>, the ship would have to leave the summit at about 390 m/s or less.</p>\n<p>Could water and shielding go first? At the same lift and drag coefficients as in <a href=\"#\" data-ref=\"C3\">C3</a>, the air alone would put about 151 g on the freight ship at the summit. That estimate lasts only an instant. The ship would begin losing speed and changing direction at once.</p>\n<p>The spacecraft would have to survive that load even if it carried only water.</p>"},{"id":"G","title":"From One Flight to a Timetable","html":"<p>A daily service has a day to collect its electricity and seconds to spend it.</p>\n<p><strong>Energy per departure.</strong> For a total launched mass <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>M</mi></mrow><annotation encoding=\"application/x-tex\">M</annotation></semantics></math></span>, including propellant, the kinetic energy at speed <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">v</annotation></semantics></math></span> is</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>E</mi><mrow><mi>l</mi><mi>a</mi><mi>u</mi><mi>n</mi><mi>c</mi><mi>h</mi></mrow></msub><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mi>M</mi><msup><mi>v</mi><mn>2</mn></msup></mrow><annotation encoding=\"application/x-tex\">E_{launch} = \\frac{1}{2}Mv^2</annotation></semantics></math></span></p>\n<table>\n<thead>\n<tr>\n<th>Post-burn mass</th>\n<th>Propellant loaded</th>\n<th>Total launched mass</th>\n<th>Exit speed</th>\n<th>Kinetic energy</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>100.95 t</td>\n<td>385 t (freight, 7.12 km/s)</td>\n<td>481.1 t</td>\n<td>3 km/s</td>\n<td>2.165 TJ (0.601 GWh)</td>\n</tr>\n<tr>\n<td>94.51 t</td>\n<td>453.17 t (passengers, 7.744 km/s)</td>\n<td>541.675 t</td>\n<td>780 m/s</td>\n<td>0.165 TJ (0.046 GWh)</td>\n</tr>\n</tbody></table>\n<p>Allow for losses in the coils, electronics and cooling. The climb from the entrance at 195 m to the exit at 18 km adds <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>M</mi><mi>g</mi><mi mathvariant=\"normal\">Δ</mi><mi>h</mi></mrow><annotation encoding=\"application/x-tex\">Mg\\Delta h</annotation></semantics></math></span>, bringing the totals to 2.249 TJ and 0.259 TJ respectively. The next table assumes 60% of the electricity becomes mechanical work. At 70% the electricity bill falls by a seventh.</p>\n<table>\n<thead>\n<tr>\n<th>Case</th>\n<th>Gross energy per shot</th>\n<th>At daily cadence</th>\n<th>At 6-hour cadence</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Freight</td>\n<td>~1.041 GWh</td>\n<td>~43.4 MW avg</td>\n<td>~174 MW avg</td>\n</tr>\n<tr>\n<td>Passengers</td>\n<td>~0.120 GWh</td>\n<td>~5.0 MW avg</td>\n<td>~20 MW avg</td>\n</tr>\n</tbody></table>\n<p><strong>Power during launch.</strong> Delivering 2.249 TJ in 14.29 seconds at 60% efficiency takes about 262 GW of electricity on average during that pulse, peaking near 1.58 TW. The passenger flight averages 9.2 GW and peaks near 53 GW. The daily average is small by comparison. The engineering question is how to store energy over hours and release it in seconds. Smaller systems establish the principle.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"22\">[22]</a></sup><sup><a href=\"#\" data-ref=\"Refs\" data-num=\"23\">[23]</a></sup><sup><a href=\"#\" data-ref=\"Refs\" data-num=\"24\">[24]</a></sup></p>\n<p><strong>Freight delivered.</strong> The table illustrates a service with 100.95 t reaching orbit on each trip, including 48.5 t of vehicle, 4.85 t of propellant and 47.6 t of cargo, running every day. In 2024 the world launched 2,171 t of spacecraft.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"8\">[8]</a></sup></p>\n<table>\n<thead>\n<tr>\n<th>Departures</th>\n<th>Vehicle plus cargo per year</th>\n<th>Cargo per year</th>\n<th>Cargo compared with 2024 spacecraft mass</th>\n<th>Share of world electricity</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Daily</td>\n<td>~35,077 t</td>\n<td>17,374 t</td>\n<td>8×</td>\n<td>~0.01%</td>\n</tr>\n<tr>\n<td>Every six hours</td>\n<td>140,306 t</td>\n<td>69,496 t</td>\n<td>32×</td>\n<td>~0.03–0.04%</td>\n</tr>\n<tr>\n<td>Hourly</td>\n<td>841,836 t</td>\n<td>416,976 t</td>\n<td>192×</td>\n<td>~0.2%</td>\n</tr>\n</tbody></table>\n<p>K allows 115–155 kWh per delivered kilogram, including propellant production. At hourly service that&#39;s 48–65 TWh a year, against world generation of roughly <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mn>10</mn><mn>20</mn></msup></mrow><annotation encoding=\"application/x-tex\">10^{20}</annotation></semantics></math></span> joules, or 28,000 TWh.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"25\">[25]</a></sup> L separately considers a larger service delivering 100 t of cargo per flight.</p>"},{"id":"H","title":"Why the Moon Supplies the Bricks","html":"<p>Compare what it takes to lift the same mass clear of each world.</p>\n<table>\n<thead>\n<tr>\n<th>Body</th>\n<th>Surface gravity</th>\n<th>Escape velocity</th>\n<th>Specific energy to escape (MJ/kg)</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Earth</td>\n<td>9.81 m/s²</td>\n<td>11.2 km/s</td>\n<td>62.7</td>\n</tr>\n<tr>\n<td>Moon</td>\n<td>1.62 m/s²</td>\n<td>2.38 km/s</td>\n<td>2.83</td>\n</tr>\n</tbody></table>\n<p>Escaping the Moon takes 4.5% of the energy per kilogram. For a different destination, high Earth orbit, the National Commission on Space estimated the lunar journey would take less than a twentieth of the energy from Earth.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"10\">[10]</a></sup></p>\n<p>O&#39;Neill proposed sending construction materials up from the Moon by mass driver.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"26\">[26]</a></sup> J estimates the cost.</p>\n<p><strong>What is in the soil?</strong> The rounded composition below illustrates one mix. Apollo samples vary by site.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"12\">[12]</a></sup></p>\n<table>\n<thead>\n<tr>\n<th>Element</th>\n<th>Mass fraction</th>\n<th>Primary use</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Oxygen</td>\n<td>~45%</td>\n<td>Propellant oxidiser, life support, water production</td>\n</tr>\n<tr>\n<td>Silicon</td>\n<td>~21%</td>\n<td>Solar cells, glass, ceramics</td>\n</tr>\n<tr>\n<td>Aluminium</td>\n<td>~11%</td>\n<td>Structural metal, conductors</td>\n</tr>\n<tr>\n<td>Iron</td>\n<td>~6%</td>\n<td>Structural steel, magnetic materials</td>\n</tr>\n<tr>\n<td>Calcium</td>\n<td>~11%</td>\n<td>Cement, ceramics</td>\n</tr>\n<tr>\n<td>Magnesium</td>\n<td>~5%</td>\n<td>Structural alloys</td>\n</tr>\n<tr>\n<td>Other elements, including titanium</td>\n<td>~1%</td>\n<td>Specialised alloys</td>\n</tr>\n</tbody></table>\n<p>Most of that oxygen is bound up in minerals. P asks what it costs to get it out.</p>"},{"id":"I","title":"What Reaches the Stratosphere?","html":"<p>Maloney and colleagues modelled the effect of increasing the soot from rocket launches to ten times their baseline. The stratosphere warmed and ozone fell.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"3\">[3]</a></sup> A NASA review also calls for better measurements of what comes back down.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"27\">[27]</a></sup></p>\n<p>Meridian removes combustion from the first stage. What happens higher up depends on the second. Here are three of D&#39;s cases, each ending with 100 t in orbit.</p>\n<table>\n<thead>\n<tr>\n<th>Flight</th>\n<th>Where the engine runs</th>\n<th>Principal exhaust concern</th>\n<th>Propellant used</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Kerosene rocket</td>\n<td>From the ground</td>\n<td>Soot in the stratosphere</td>\n<td>~1,081 t</td>\n</tr>\n<tr>\n<td>Meridian and hydrolox, freight</td>\n<td>About 276 s after exit, above 120 km</td>\n<td>Water vapour</td>\n<td>~377 t</td>\n</tr>\n<tr>\n<td>Meridian and hydrolox, passengers</td>\n<td>From 25.6 km, with a restart</td>\n<td>Water vapour</td>\n<td>~473 t</td>\n</tr>\n</tbody></table>\n<p>On the actual flights the freighter uses 380.15 t of its 385 t and the passenger ship uses 447.17 t of its 453.17 t.</p>\n<p>Propellant mass tells us how much the engine consumes. The fraction deposited at each altitude depends on the trajectory. In the stratosphere, water can linger and affect ozone through hydroxyl chemistry. Higher still, water can contribute to the formation of polar mesospheric clouds.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"27\">[27]</a></sup></p>\n<p>A smaller plume repeated often enough can add up to a larger annual burden. The test is what happens to the atmosphere over a year of flights, including returns. N considers the rest of the cost.</p>"},{"id":"J","title":"Four Cents to Leave the Moon","html":"<p>What does it cost in electricity to launch a kilogram already mined, refined and loaded? Use lunar escape speed, 2.38 km/s, as the reference.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"10\">[10]</a></sup><sup><a href=\"#\" data-ref=\"Refs\" data-num=\"11\">[11]</a></sup></p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>E</mi><mrow><mi>k</mi><mi>i</mi><mi>n</mi></mrow></msub><mo>=</mo><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>1</mn><mn>2</mn></mfrac></mstyle><mo stretchy=\"false\">(</mo><mn>2380</mn><msup><mo stretchy=\"false\">)</mo><mn>2</mn></msup><mo>=</mo><mn>2.83</mn><mtext> MJ/kg</mtext><mo>=</mo><mn>0.787</mn><mtext> kWh/kg</mtext></mrow><annotation encoding=\"application/x-tex\">E_{kin} = \\tfrac{1}{2}(2380)^2 = 2.83 \\text{ MJ/kg} = 0.787 \\text{ kWh/kg}</annotation></semantics></math></span></p>\n<p>At 60–70% efficiency that takes 1.12–1.31 kWh from the power supply. At three cents per kilowatt-hour the range is 3.4–3.9 cents. The table uses 70% efficiency.</p>\n<table>\n<thead>\n<tr>\n<th>Power price</th>\n<th>Energy cost per kg launched</th>\n<th>Cost per tonne</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>$0.05/kWh (grid industrial)</td>\n<td>$0.056/kg</td>\n<td>$56/t</td>\n</tr>\n<tr>\n<td>$0.03/kWh (cheap solar/nuclear)</td>\n<td>$0.034/kg</td>\n<td>$34/t</td>\n</tr>\n<tr>\n<td>$0.01/kWh (future lunar solar)</td>\n<td>$0.011/kg</td>\n<td>$11/t</td>\n</tr>\n</tbody></table>\n<p>The price of lunar electricity is an assumption. These figures leave out extraction, processing, capture at the destination and the cost of the equipment.</p>\n<p><strong>Track length for lunar mass driver.</strong></p>\n<p>Using <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>s</mi><mo>=</mo><msup><mi>v</mi><mn>2</mn></msup><mi mathvariant=\"normal\">/</mi><mo stretchy=\"false\">(</mo><mn>2</mn><mi>a</mi><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">s = v^2/(2a)</annotation></semantics></math></span> for <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>v</mi><mo>=</mo><mn>2.38</mn></mrow><annotation encoding=\"application/x-tex\">v = 2.38</annotation></semantics></math></span> km/s:</p>\n<table>\n<thead>\n<tr>\n<th>Acceleration</th>\n<th>Track length</th>\n<th>Duration</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>10 g</td>\n<td>28.9 km</td>\n<td>24.3 s</td>\n</tr>\n<tr>\n<td>20 g</td>\n<td>14.4 km</td>\n<td>12.1 s</td>\n</tr>\n<tr>\n<td>30 g</td>\n<td>9.6 km</td>\n<td>8.1 s</td>\n</tr>\n<tr>\n<td>50 g (bulk raw ore)</td>\n<td>5.8 km</td>\n<td>4.9 s</td>\n</tr>\n</tbody></table>\n<p>The lunar driver avoids a vacuum tube, terminal pylon, and atmospheric exit. Manufacturing, deployment, alignment, and teleoperated maintenance still have to be established at scale.</p>\n<p><strong>Polar solar power.</strong></p>\n<p>One spot near the lunar south pole received sunlight about 86% of the time in a study using Kaguya topography.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"28\">[28]</a></sup> A solar plant there would still need a plan for the dark hours.</p>\n<p><strong>The two mass drivers compared.</strong></p>\n<table>\n<thead>\n<tr>\n<th>System</th>\n<th>Exit velocity</th>\n<th>Track length</th>\n<th>Atmosphere</th>\n<th>Power source</th>\n<th>Energy cost/kg</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Terrestrial launcher</td>\n<td>3.0 km/s (assist)</td>\n<td>10.2 km powered, then 10 km of coast</td>\n<td>Dense—requires vacuum tube + terminal</td>\n<td>Grid + pulsed storage</td>\n<td>$3.45–7.75/kg to orbit (K, including propellant)</td>\n</tr>\n<tr>\n<td>Lunar mass driver</td>\n<td>2.38 km/s (escape)</td>\n<td>~14 km (20g)</td>\n<td>None</td>\n<td>Polar solar (site-dependent)</td>\n<td>~$0.03–0.07/kg to escape</td>\n</tr>\n</tbody></table>\n<p>At the same electricity price, 115–155 kWh/kg from Earth is about 90–140 times the Moon&#39;s 1.12–1.31 kWh/kg. The Moon&#39;s figure starts with refined cargo and stops at escape. Neither figure prices delivery to the building site.</p>"},{"id":"K","title":"What Would a Customer Pay?","html":"<p><em>With few flights per vehicle, the cost of the ship can dwarf the electricity bill.</em></p>\n<p><strong>How much vehicle travels with a tonne of cargo?</strong> Allow the hydrogen–oxygen engine 7.12 km/s. The mass ratio is <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>m</mi><mn>0</mn></msub><mi mathvariant=\"normal\">/</mi><msub><mi>m</mi><mi>f</mi></msub><mo>=</mo><mn>481.1</mn><mi mathvariant=\"normal\">/</mi><mn>100.95</mn><mo>≈</mo><mn>4.77</mn></mrow><annotation encoding=\"application/x-tex\">m_0/m_f = 481.1/100.95 \\approx 4.77</annotation></semantics></math></span>. Let <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>f</mi><mi>d</mi></msub></mrow><annotation encoding=\"application/x-tex\">f_d</annotation></semantics></math></span> be the dry vehicle mass divided by the total at launch, and <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>f</mi><mi>r</mi></msub><mo>=</mo><mn>4.85</mn><mi mathvariant=\"normal\">/</mi><mn>481.1</mn></mrow><annotation encoding=\"application/x-tex\">f_r = 4.85/481.1</annotation></semantics></math></span> the fraction left as propellant in orbit. As the vehicle gets heavier, the small fraction left for payload shrinks quickly. For a mass ratio <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>R</mi></mrow><annotation encoding=\"application/x-tex\">R</annotation></semantics></math></span>, each tonne of cargo requires <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi mathvariant=\"normal\">/</mi><mo stretchy=\"false\">(</mo><mn>1</mn><mi mathvariant=\"normal\">/</mi><mi>R</mi><mo>−</mo><msub><mi>f</mi><mi>d</mi></msub><mo>−</mo><msub><mi>f</mi><mi>r</mi></msub><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">1/(1/R-f_d-f_r)</annotation></semantics></math></span> tonnes at launch.</p>\n<table>\n<thead>\n<tr>\n<th>Dry fraction</th>\n<th>Mass ratio</th>\n<th>Launched mass per t delivered</th>\n<th>Notes</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>8% (aggressive drone-bus)</td>\n<td>4.77</td>\n<td>8.35 t/t</td>\n<td>Minimal structure, no crew systems</td>\n</tr>\n<tr>\n<td>10% (lean drone-bus)</td>\n<td>4.77</td>\n<td>10.03 t/t</td>\n<td>Lean cargo vehicle</td>\n</tr>\n<tr>\n<td>10.08% (48.5 t dry)</td>\n<td>4.77</td>\n<td>10.11 t/t</td>\n<td>Reference cargo vehicle</td>\n</tr>\n<tr>\n<td>12% (robust drone-bus)</td>\n<td>4.77</td>\n<td>12.54 t/t</td>\n<td>Heavier TPS, wider margins</td>\n</tr>\n<tr>\n<td>15% (shuttle dry fraction)</td>\n<td>4.77</td>\n<td>20.10 t/t</td>\n<td>Life support, redundancy, runway landing gear</td>\n</tr>\n</tbody></table>\n<p>At 15% dry mass, delivering one tonne takes just over 20 tonnes at launch. That is why the proposal separates crew and freight.</p>\n<p><strong>Energy per delivered tonne.</strong> Take the 10.08% row. Each kilogram of cargo needs 8.09 kg of propellant including the reserve. At 5.5 parts oxygen to one of hydrogen, that means 1.244 kg of hydrogen and 6.844 kg of oxygen. Apply M&#39;s launch efficiencies, 55.2–57.5 kWh/kg for electrolysis, 10–13 for liquefying hydrogen and an assumed 0.25 for oxygen.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"32\">[32]</a></sup></p>\n<table>\n<thead>\n<tr>\n<th>Component</th>\n<th>Energy (MWh/t)</th>\n<th>Cost at $0.05/kWh</th>\n<th>Cost at $0.03/kWh</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Launcher electricity</td>\n<td>18.7–21.9</td>\n<td>$0.94–1.09/kg</td>\n<td>$0.56–0.66/kg</td>\n</tr>\n<tr>\n<td>H₂ electrolysis<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"29\">[29]</a></sup></td>\n<td>68.7–71.5</td>\n<td>$3.43–3.58/kg</td>\n<td>$2.06–2.15/kg</td>\n</tr>\n<tr>\n<td>H₂ and O₂ liquefaction<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"30\">[30]</a></sup></td>\n<td>14.2–17.9</td>\n<td>$0.71–0.89/kg</td>\n<td>$0.42–0.54/kg</td>\n</tr>\n<tr>\n<td><strong>Calculated total</strong></td>\n<td><strong>101.6–111.3</strong></td>\n<td><strong>$5.08–5.57/kg</strong></td>\n<td><strong>$3.05–3.34/kg</strong></td>\n</tr>\n<tr>\n<td>Planning range for G and L</td>\n<td>115–155</td>\n<td>$5.75–7.75/kg</td>\n<td>$3.45–4.65/kg</td>\n</tr>\n</tbody></table>\n<p><strong>Infrastructure amortisation.</strong> Start with two assumed prices for a freight facility and spread each over thirty years, before interest. Neither price comes from costing the 11.84 million tonnes of structure in <a href=\"#\" data-ref=\"F\">F</a>, its foundations or its assembly on a mountain. StarTram is an earlier proposal with a different design.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"22\">[22]</a></sup></p>\n<table>\n<thead>\n<tr>\n<th>Annual throughput</th>\n<th>$20B facility (30-yr)</th>\n<th>$50B facility (30-yr)</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>100,000 t/yr</td>\n<td>$6.7/kg</td>\n<td>$16.7/kg</td>\n</tr>\n<tr>\n<td>300,000 t/yr</td>\n<td>$2.2/kg</td>\n<td>$5.6/kg</td>\n</tr>\n</tbody></table>\n<p><strong>How many times can we use a vehicle?</strong> Consider the freight vehicle delivering 47.6 t of cargo on every flight. Divide its purchase price by all the kilograms it delivers over its life, before financing or maintenance.</p>\n<table>\n<thead>\n<tr>\n<th>Vehicle build cost</th>\n<th>50 flights</th>\n<th>100 flights</th>\n<th>500 flights</th>\n<th>2,000 flights</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>$200M</td>\n<td>$84/kg</td>\n<td>$42/kg</td>\n<td>$8.40/kg</td>\n<td>$2.10/kg</td>\n</tr>\n<tr>\n<td>$500M</td>\n<td>$210/kg</td>\n<td>$105/kg</td>\n<td>$21/kg</td>\n<td>$5.25/kg</td>\n</tr>\n<tr>\n<td>$1B</td>\n<td>$420/kg</td>\n<td>$210/kg</td>\n<td>$42/kg</td>\n<td>$10.50/kg</td>\n</tr>\n</tbody></table>\n<p>A real fare must also cover inspection of the heat shield, engine overhaul, handling, loading and labour. I allow $50–250/kg for the vehicle and operations in the early years.</p>\n<p><strong>A fare to orbit.</strong> Adding the first three rows independently gives $60–295/kg. I would budget roughly $100–300/kg for the first generation. The later figures are targets for other fleets and reuse rates.</p>\n<table>\n<thead>\n<tr>\n<th>Component</th>\n<th>Estimated range ($/kg)</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Energy (electricity + propellant)</td>\n<td>$5–15</td>\n</tr>\n<tr>\n<td>Launcher amortisation</td>\n<td>$5–30</td>\n</tr>\n<tr>\n<td>Bridge vehicle + operations</td>\n<td>$50–250</td>\n</tr>\n<tr>\n<td><strong>Total to LEO (first generation)</strong></td>\n<td><strong>$100–300</strong></td>\n</tr>\n<tr>\n<td><strong>Mature operations (500+ reuses)</strong></td>\n<td><strong>$20–80</strong></td>\n</tr>\n<tr>\n<td><strong>Long-run asymptote (2,000+ reuses)</strong></td>\n<td><strong>$20–50</strong></td>\n</tr>\n</tbody></table>\n<p>The $100–300/kg estimate assumes small fleets and few reuses. The $20–50/kg target needs thousands of flights per vehicle, days between flights, vehicle capital costs around $2–10/kg and launcher costs below a dollar per kilogram. Those last figures depend on the volume of paying freight. Even at one flight an hour, 47.6 t per flight leaves $1.60/kg of launcher cost on the $20B assumption. Our weakest evidence is what it will cost to get a vehicle ready to fly again.</p>"},{"id":"L","title":"How Fast Could a City Fill?","html":"<p>There are three separate journeys here. Lunar material becomes housing. Earth supplies the things the new workshops cannot yet make. People need passage. A room can be ready years before anyone can afford to live in it.</p>\n<p>The UN&#39;s 2022 medium projection, with world population near 10.4 billion in the 2080s, provides a sense of scale.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"31\">[31]</a></sup> The following settlement scenario is mine.</p>\n<p><strong>Inputs.</strong></p>\n<ul>\n<li>Lunar escape velocity: 2,376 m/s; specific launch energy <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mfrac><mn>1</mn><mn>2</mn></mfrac><msubsup><mi>v</mi><mrow><mi>e</mi><mi>s</mi><mi>c</mi></mrow><mn>2</mn></msubsup><mo>=</mo><mn>2.82</mn></mrow><annotation encoding=\"application/x-tex\">\\tfrac{1}{2}v_{esc}^2 = 2.82</annotation></semantics></math></span> MJ/kg = 0.784 kWh/kg.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"9\">[9]</a></sup></li>\n<li>Earth solar intercept: ~173,000 TW continuously.</li>\n<li>Hydrolox freight model using a 465 s vacuum specific impulse<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"6\">[6]</a></sup> and an assumed 5.5 parts oxygen per part hydrogen by mass. See also the RL10.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"19\">[19]</a></sup></li>\n<li>DOE electrolysis: 55.2–57.5 kWh/kg H₂; liquefaction: 10–13 kWh/kg H₂.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"29\">[29]</a></sup><sup><a href=\"#\" data-ref=\"Refs\" data-num=\"30\">[30]</a></sup><sup><a href=\"#\" data-ref=\"Refs\" data-num=\"32\">[32]</a></sup></li>\n<li>Bridge planning range: ~115–155 kWh/kg delivered to LEO (launcher electricity + electrolysis + liquefaction + port allowance).</li>\n<li>NREL 2024 utility PV capacity factor: 21.4–34.0%.</li>\n</ul>\n<p><strong>Housing.</strong> A building in the essay uses 135,000 t of lunar material for ten thousand people. Here I allow 225,000 t for the same number, or 22.5 t per place. That heavier assumption gives the construction rates below. Start by holding imports from Earth at 1.5 t per person.</p>\n<table>\n<thead>\n<tr>\n<th>Year</th>\n<th>Lunar exports</th>\n<th>Habitats/yr</th>\n<th>New places/yr</th>\n<th>Cargo from Earth at 1.5 t per place</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>2070</td>\n<td>0.5 Mt/yr</td>\n<td>2.2</td>\n<td>22,000</td>\n<td>33,000 t/yr</td>\n</tr>\n<tr>\n<td>2090</td>\n<td>10 Mt/yr</td>\n<td>44</td>\n<td>444,000</td>\n<td>667,000 t/yr</td>\n</tr>\n<tr>\n<td>2100</td>\n<td>50 Mt/yr</td>\n<td>222</td>\n<td>2.22 M</td>\n<td>3.33 Mt/yr</td>\n</tr>\n<tr>\n<td>2120</td>\n<td>200 Mt/yr</td>\n<td>889</td>\n<td>8.89 M</td>\n<td>13.3 Mt/yr</td>\n</tr>\n<tr>\n<td>2150</td>\n<td>500 Mt/yr</td>\n<td>2,222</td>\n<td>22.2 M</td>\n<td>33.3 Mt/yr</td>\n</tr>\n</tbody></table>\n<p>At that rate the spacecraft leaving Earth would have to carry 33.3 million tonnes in 2150. The assumed service can carry ten million.</p>\n<p><strong>What can the city make for itself?</strong> Suppose the amount imported per new resident, <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>c</mi><mi>E</mi></msub></mrow><annotation encoding=\"application/x-tex\">c_E</annotation></semantics></math></span>, falls as annual lunar exports <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>L</mi></mrow><annotation encoding=\"application/x-tex\">L</annotation></semantics></math></span> rise. I use <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>c</mi><mn>0</mn></msub></mrow><annotation encoding=\"application/x-tex\">c_0</annotation></semantics></math></span> for the starting cargo per person, <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>c</mi><mi>min</mi><mo>⁡</mo></msub></mrow><annotation encoding=\"application/x-tex\">c_{\\min}</annotation></semantics></math></span> for the floor, <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>L</mi><mo>∗</mo></msup></mrow><annotation encoding=\"application/x-tex\">L^*</annotation></semantics></math></span> for the halfway point and <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>α</mi></mrow><annotation encoding=\"application/x-tex\">\\alpha</annotation></semantics></math></span> for the steepness of the decline.</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>c</mi><mi>E</mi></msub><mo stretchy=\"false\">(</mo><mi>L</mi><mo stretchy=\"false\">)</mo><mo>=</mo><msub><mi>c</mi><mi>min</mi><mo>⁡</mo></msub><mo>+</mo><mfrac><mrow><msub><mi>c</mi><mn>0</mn></msub><mo>−</mo><msub><mi>c</mi><mi>min</mi><mo>⁡</mo></msub></mrow><mrow><mn>1</mn><mo>+</mo><mo stretchy=\"false\">(</mo><mi>L</mi><mi mathvariant=\"normal\">/</mi><msup><mi>L</mi><mo>∗</mo></msup><msup><mo stretchy=\"false\">)</mo><mi>α</mi></msup></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">c_E(L) = c_{\\min} + \\frac{c_0 - c_{\\min}}{1 + (L/L^*)^\\alpha}</annotation></semantics></math></span></p>\n<p>with <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>c</mi><mn>0</mn></msub><mo>=</mo><mn>1.5</mn></mrow><annotation encoding=\"application/x-tex\">c_0 = 1.5</annotation></semantics></math></span> t/person, <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>c</mi><mi>min</mi><mo>⁡</mo></msub><mo>=</mo><mn>0.25</mn></mrow><annotation encoding=\"application/x-tex\">c_{\\min} = 0.25</annotation></semantics></math></span> t/person, <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>L</mi><mo>∗</mo></msup><mo>=</mo><mn>100</mn></mrow><annotation encoding=\"application/x-tex\">L^* = 100</annotation></semantics></math></span> Mt/yr, <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>α</mi><mo>=</mo><mn>1.5</mn></mrow><annotation encoding=\"application/x-tex\">\\alpha = 1.5</annotation></semantics></math></span>:</p>\n<table>\n<thead>\n<tr>\n<th>Lunar exports</th>\n<th>Cargo from Earth per new resident</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>10 Mt/yr</td>\n<td>1.46 t</td>\n</tr>\n<tr>\n<td>50 Mt/yr</td>\n<td>1.17 t</td>\n</tr>\n<tr>\n<td>200 Mt/yr</td>\n<td>0.58 t</td>\n</tr>\n<tr>\n<td>500 Mt/yr</td>\n<td>0.35 t</td>\n</tr>\n</tbody></table>\n<p><strong>Can the ships keep up?</strong> Multiply that cargo by the number of new places. A ratio of one means the service can just meet demand.</p>\n<table>\n<thead>\n<tr>\n<th>Year</th>\n<th>Cargo needed from Earth</th>\n<th>Assumed carrying capacity</th>\n<th>Capacity / demand</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>2090</td>\n<td>0.65 Mt/yr</td>\n<td>0.75 Mt/yr</td>\n<td>1.15× (over)</td>\n</tr>\n<tr>\n<td>2100</td>\n<td>2.61 Mt/yr</td>\n<td>2.0 Mt/yr</td>\n<td>0.77×</td>\n</tr>\n<tr>\n<td>2120</td>\n<td>5.12 Mt/yr</td>\n<td>5.0 Mt/yr</td>\n<td><strong>0.98×</strong> (near match)</td>\n</tr>\n<tr>\n<td>2150</td>\n<td>7.84 Mt/yr</td>\n<td>10.0 Mt/yr</td>\n<td>1.28× (over)</td>\n</tr>\n</tbody></table>\n<p>By 2120 the two flows nearly balance. In 2150 there is room to spare for goods, provided the workshops have learned to make as much as assumed.</p>\n<p><strong>How many launchers?</strong> Here a flight carries 47.6 t of <em>net cargo</em>, as in G. A departure every hour for a year means 416,976 t delivered at full availability.</p>\n<table>\n<thead>\n<tr>\n<th>Year</th>\n<th>Cargo from Earth</th>\n<th>Launchers at one flight per hour and 90% availability</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>2100</td>\n<td>2.61 Mt/yr</td>\n<td>7</td>\n</tr>\n<tr>\n<td>2120</td>\n<td>5.12 Mt/yr</td>\n<td>14</td>\n</tr>\n<tr>\n<td>2150</td>\n<td>7.84 Mt/yr</td>\n<td>21</td>\n</tr>\n</tbody></table>\n<p>These flights carry goods. Passenger flights come later in the calculation.</p>\n<p><strong>Power on Earth.</strong> Use K&#39;s 115–155 kWh/kg delivered. The last column compares that electricity with the sunlight reaching the whole planet.</p>\n<table>\n<thead>\n<tr>\n<th>Year</th>\n<th>Earth export</th>\n<th>Average power</th>\n<th>Share of Earth&#39;s intercepted solar</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>2100</td>\n<td>2.61 Mt/yr</td>\n<td>34–46 GW</td>\n<td>0.000020–0.000027%</td>\n</tr>\n<tr>\n<td>2120</td>\n<td>5.12 Mt/yr</td>\n<td>67–91 GW</td>\n<td>0.000039–0.000052%</td>\n</tr>\n<tr>\n<td>2150</td>\n<td>7.84 Mt/yr</td>\n<td>103–139 GW</td>\n<td>0.000059–0.000080%</td>\n</tr>\n</tbody></table>\n<p>O translates average power into installed PV capacity using site capacity factors. Conversion efficiency instead determines the collector area; the two quantities should remain separate.</p>\n<p><strong>Moon-side energy budget (launch only).</strong></p>\n<p>Using <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>E</mi><mrow><mi>l</mi><mi>a</mi><mi>u</mi><mi>n</mi><mi>c</mi><mi>h</mi></mrow></msub><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><msubsup><mi>v</mi><mrow><mi>e</mi><mi>s</mi><mi>c</mi></mrow><mn>2</mn></msubsup><mi mathvariant=\"normal\">/</mi><msub><mi>η</mi><mrow><mi>l</mi><mi>a</mi><mi>u</mi><mi>n</mi><mi>c</mi><mi>h</mi><mi>e</mi><mi>r</mi></mrow></msub></mrow><annotation encoding=\"application/x-tex\">E_{launch} = \\tfrac{1}{2}v_{esc}^2 / \\eta_{launcher}</annotation></semantics></math></span> at <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>η</mi><mo>=</mo><mn>70</mn><mi mathvariant=\"normal\">%</mi></mrow><annotation encoding=\"application/x-tex\">\\eta = 70\\%</annotation></semantics></math></span>:</p>\n<table>\n<thead>\n<tr>\n<th>Lunar export</th>\n<th>Launch power only</th>\n<th>Share of Moon&#39;s intercepted solar (~12.9 PW)</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>50 Mt/yr</td>\n<td>6.4 GW</td>\n<td>0.000050%</td>\n</tr>\n<tr>\n<td>200 Mt/yr</td>\n<td>25.6 GW</td>\n<td>0.000198%</td>\n</tr>\n<tr>\n<td>500 Mt/yr</td>\n<td>63.9 GW</td>\n<td>0.000496%</td>\n</tr>\n</tbody></table>\n<p>The launch costs less energy than making the material. <a href=\"#\" data-ref=\"P\">P</a> gives the processing estimates.</p>\n<p><strong>How many people might want a home?</strong> Take the following population targets as a test of the building programme. Natural growth of 1.5% a year alone would turn 16 million people in 2100 into about 71 million by 2200. The larger numbers require migration as well.</p>\n<table>\n<thead>\n<tr>\n<th>Year</th>\n<th>Illustrative population off Earth</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>2100</td>\n<td>~16 million</td>\n</tr>\n<tr>\n<td>2120</td>\n<td>~132 million</td>\n</tr>\n<tr>\n<td>2150</td>\n<td>~780 million</td>\n</tr>\n<tr>\n<td>~2157</td>\n<td>~1 billion</td>\n</tr>\n<tr>\n<td>2200</td>\n<td>~3.3 billion</td>\n</tr>\n</tbody></table>\n<p>Start with no homes in 2070 and let annual exports rise in straight lines between the dates above. Even with enough parts from Earth, that gives room for 18 million people by 2100, 129 million by 2120 and 596 million by 2150. Already we are short.</p>\n<p>Hold exports at 500 Mt/yr for the next fifty years and we can house another 1.11 billion. That brings us to 1.71 billion by 2200. The larger population needs more exports, lighter homes or other sources of material. Births save a fare. They still require a room.</p>\n<p><strong>What if every new resident had to travel?</strong> Take the 22.2 million places added in 2150. At twelve people per flight that takes 1.85 million flights a year, or 235 launchers at one flight per hour and 90% availability, in addition to the 21 for goods.</p>\n<p>For a larger vehicle, let <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>m</mi><mrow><mi>p</mi><mi>a</mi><mi>x</mi></mrow></msub></mrow><annotation encoding=\"application/x-tex\">m_{pax}</annotation></semantics></math></span> be the mass needed for each passenger, including a share of the vehicle, life support, supplies and luggage. Add the industrial cargo <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>c</mi><mi>E</mi></msub></mrow><annotation encoding=\"application/x-tex\">c_E</annotation></semantics></math></span> separately. The last column assumes 100 t per flight and 90% availability. I use unrounded masses and round the number of launchers up. Each can carry 0.7884 Mt/yr.</p>\n<table>\n<thead>\n<tr>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>m</mi><mrow><mi>p</mi><mi>a</mi><mi>x</mi></mrow></msub></mrow><annotation encoding=\"application/x-tex\">m_{pax}</annotation></semantics></math></span> (t/person)</th>\n<th>Passenger mass (Mt/yr)</th>\n<th>Goods (Mt/yr)</th>\n<th>Total from Earth (Mt/yr)</th>\n<th>Launchers required</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>0.2 (minimal ferry)</td>\n<td>4.44</td>\n<td>7.84</td>\n<td>12.28</td>\n<td>16</td>\n</tr>\n<tr>\n<td>0.5</td>\n<td>11.11</td>\n<td>7.84</td>\n<td>18.95</td>\n<td>25</td>\n</tr>\n<tr>\n<td>1.0</td>\n<td>22.22</td>\n<td>7.84</td>\n<td>30.06</td>\n<td>39</td>\n</tr>\n<tr>\n<td>2.0 (full shuttle overhead)</td>\n<td>44.44</td>\n<td>7.84</td>\n<td>52.28</td>\n<td>67</td>\n</tr>\n</tbody></table>\n<p>At the high end, passenger transport alone needs nearly six times as much lift as the workshops. Spread the total over twenty sites and each needs three to four launchers flying hourly. Even the lightest case exceeds the assumed capacity of ten million tonnes a year. Filling every new home immediately would take more flights or more residents born there.</p>"},{"id":"M","title":"The Weight of an Empty Ship","html":"<p><em>A heavier reusable vehicle needs more propellant, which adds weight of its own. This appendix follows that compounding cost through the energy budget.</em></p>\n<p><strong>Where does the electricity go?</strong> Work per kilogram launched and work per kilogram of cargo are different. The figures in the table below are per kilogram of cargo.</p>\n<ol>\n<li><strong>Launch.</strong> Kinetic energy plus the energy of the climb give <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>E</mi><mrow><mi>t</mi><mi>h</mi><mi>r</mi><mi>o</mi><mi>w</mi></mrow></msub><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><msup><mi>v</mi><mn>2</mn></msup><mo>+</mo><mi>g</mi><mi>h</mi></mrow><annotation encoding=\"application/x-tex\">E_{throw} = \\tfrac{1}{2}v^2 + gh</annotation></semantics></math></span>. At 3 km/s and a climb of 17.805 km to the 18 km exit, with 60–70% efficiency, the launcher draws 1.86–2.16 kWh for every kilogram it accelerates.</li>\n<li><strong>Making hydrogen.</strong> Electrolysis takes about 57.5 kWh per kilogram of hydrogen.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"29\">[29]</a></sup><sup><a href=\"#\" data-ref=\"Refs\" data-num=\"32\">[32]</a></sup></li>\n<li><strong>Liquefying the propellants.</strong> Allow 13 kWh per kilogram of hydrogen<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"30\">[30]</a></sup> and 0.25 kWh per kilogram of oxygen.</li>\n</ol>\n<p><strong>Sensitivity to dry mass.</strong> Here the engine supplies 7.12 km/s. Keep departure mass at 481.1 t and propellant at 385 t, including 4.85 t left in orbit. Assume a specific impulse of 465 s and 5.5 kg of oxygen per kilogram of hydrogen. The launcher runs at 70% efficiency. At 60% its column rises by a sixth and the totals by about 3%.</p>\n<table>\n<thead>\n<tr>\n<th>Reusable stage dry fraction</th>\n<th>Launched mass per kg payload</th>\n<th>Propellant per kg payload</th>\n<th>Launcher energy (kWh/kg)</th>\n<th>Propellant energy (kWh/kg)</th>\n<th><strong>Total (kWh/kg)</strong></th>\n</tr>\n</thead>\n<tbody><tr>\n<td>0.08 (aggressive drone-bus)</td>\n<td>8.35</td>\n<td>6.68</td>\n<td>15.5</td>\n<td>73.9</td>\n<td><strong>89.4</strong></td>\n</tr>\n<tr>\n<td>0.10 (lean drone-bus)</td>\n<td>10.03</td>\n<td>8.02</td>\n<td>18.6</td>\n<td>88.7</td>\n<td><strong>107.3</strong></td>\n</tr>\n<tr>\n<td>0.1008 (reference cargo vehicle)</td>\n<td>10.11</td>\n<td>8.09</td>\n<td>18.7</td>\n<td>89.4</td>\n<td><strong>108.2</strong></td>\n</tr>\n<tr>\n<td>0.12 (robust drone-bus)</td>\n<td>12.54</td>\n<td>10.03</td>\n<td>23.3</td>\n<td>111.0</td>\n<td><strong>134.2</strong></td>\n</tr>\n<tr>\n<td>0.15 (shuttle dry fraction)</td>\n<td>20.10</td>\n<td>16.09</td>\n<td>37.3</td>\n<td>177.9</td>\n<td><strong>215.2</strong></td>\n</tr>\n</tbody></table>\n<p>Near 20% dry mass the vehicle runs out of payload. Even the move from 10% to 15% roughly doubles the electricity per kilogram delivered. Most of it goes into propellant.</p>\n<p><strong>NTP comparison.</strong> For NTP (<span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>I</mi><mrow><mi>s</mi><mi>p</mi></mrow></msub></mrow><annotation encoding=\"application/x-tex\">I_{sp}</annotation></semantics></math></span> = 900 s, hydrogen monopropellant) at 7.12 km/s insertion, mass ratios fall sharply but hydrogen production remains large. Keep the same reserve fraction <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>4.85</mn><mi mathvariant=\"normal\">/</mi><mn>481.1</mn></mrow><annotation encoding=\"application/x-tex\">4.85/481.1</annotation></semantics></math></span>.</p>\n<table>\n<thead>\n<tr>\n<th>NTP dry fraction</th>\n<th>Launched mass per kg payload</th>\n<th>H₂ propellant per kg payload</th>\n<th>Total energy (kWh/kg)</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>0.10</td>\n<td>2.97</td>\n<td>1.68</td>\n<td>123.7</td>\n</tr>\n<tr>\n<td>0.15</td>\n<td>3.49</td>\n<td>1.97</td>\n<td>145.3</td>\n</tr>\n<tr>\n<td>0.20</td>\n<td>4.23</td>\n<td>2.39</td>\n<td>176.1</td>\n</tr>\n</tbody></table>\n<p>Both tables use gross-based dry fraction (structure divided by total launched mass). NTP reduces propellant mass, but producing hydrogen still costs energy. Its stated benefits concern mass and trip time.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"7\">[7]</a></sup></p>"},{"id":"N","title":"What Would Earth Still Carry?","html":"<p><strong>The sky.</strong> <a href=\"#\" data-ref=\"I\">Appendix I</a> compares the exhaust. The test is whether launches delay ozone recovery. The 2022 assessment projects a return to 1980 levels around 2040 for the near-global average, 2045 in the Arctic and 2066 in the Antarctic.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"3\">[3]</a></sup><sup><a href=\"#\" data-ref=\"Refs\" data-num=\"33\">[33]</a></sup></p>\n<p><em>Re-entry metals.</em> Measurements find spacecraft metals in stratospheric aerosols. Thousands of annual returns require atmospheric monitoring, materials selection, ablation management, and planned re-entry corridors.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"4\">[4]</a></sup></p>\n<p><em>Orbital traffic.</em> NASA and U.S. Government standards set disposal and debris-mitigation requirements. Hourly operations need traffic management and reliable disposal within the limited useful corridors.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"16\">[16]</a></sup></p>\n<p><em>Land and water.</em> At roughly 8 Mt/yr of complexity exports, O implies hundreds of gigawatts of installed PV. Solar land, electrolysis water, and cryogenic plants all require siting, investment, and permits. <a href=\"#\" data-ref=\"O\">Appendix O</a> <sup><a href=\"#\" data-ref=\"Refs\" data-num=\"17\">[17]</a></sup></p>\n<p><em>Nuclear propulsion.</em> Earth-adjacent fission operations require launch approval, operational safeguards, and an end-state disposal plan. The IAEA/UNCOPUOS framework provides the international baseline.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"7\">[7]</a></sup> <sup><a href=\"#\" data-ref=\"Refs\" data-num=\"34\">[34]</a></sup></p>\n<p>The comparison has to include the industry that would otherwise have been built here. Cleaner launches alone cannot establish the case for conservation.</p>"},{"id":"O","title":"Earth-Side PV Sizing at Industrial Peak","html":"<p><em>How much solar generation does Earth actually need to power the bridge at full scale?</em></p>\n<p>For the solar illustration, choose 116 kWh per kilogram delivered to low Earth orbit, near the low end of K&#39;s planning range. Use L&#39;s unrounded goods flows. Passenger flights and storage losses would add to this bill.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"32\">[32]</a></sup></p>\n<table>\n<thead>\n<tr>\n<th>Year</th>\n<th>Earth export (Mt/yr)</th>\n<th>Energy (TWh/yr)</th>\n<th>Avg power (GW)</th>\n<th>PV nameplate at CF=21.4% (GW)</th>\n<th>PV nameplate at CF=34.0% (GW)</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>2100</td>\n<td>2.61</td>\n<td>~303</td>\n<td>~35</td>\n<td>~161</td>\n<td>~102</td>\n</tr>\n<tr>\n<td>2120</td>\n<td>5.12</td>\n<td>~594</td>\n<td>~68</td>\n<td>~317</td>\n<td>~200</td>\n</tr>\n<tr>\n<td>2150</td>\n<td>7.84</td>\n<td>~909</td>\n<td>~104</td>\n<td>~485</td>\n<td>~305</td>\n</tr>\n</tbody></table>\n<p><strong>Scale.</strong> Earth intercepts about <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1.74</mn><mo>×</mo><msup><mn>10</mn><mn>17</mn></msup></mrow><annotation encoding=\"application/x-tex\">1.74\\times10^{17}</annotation></semantics></math></span> W of sunlight. The 2150 case uses 104 GW on average, roughly <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>6</mn><mo>×</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>5</mn></mrow></msup></mrow><annotation encoding=\"application/x-tex\">6\\times10^{-5}</annotation></semantics></math></span> per cent of that input. At the table&#39;s capacity factors it requires 305–485 GW of installed PV. For scale, global installed PV reached about 1.6 TW by the end of 2023<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"37\">[37]</a></sup>.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"35\">[35]</a></sup> <sup><a href=\"#\" data-ref=\"Refs\" data-num=\"36\">[36]</a></sup></p>\n<p>NREL ATB 2024 utility-scale PV capacity factors range from 21.4% (resource class 10) to 34.0% (resource class 1), used as bounding cases above.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"37\">[37]</a></sup></p>"},{"id":"P","title":"Lunar ISRU Energy Intensity","html":"<p><em>How much electricity does it take to get oxygen out of a rock?</em></p>\n<p>Lunar launch uses about 0.78 kWh/kg kinetically, or 1.12–1.31 kWh/kg at 60–70% efficiency. The more demanding task is producing metals, glass, and oxygen from regolith. See <a href=\"#\" data-ref=\"H\">Appendix H</a>.</p>\n<p>W. E. Larson reports a figure of about 400 kWh per kilogram of oxygen for early NASA prototypes.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"38\">[38]</a></sup> If 100 million tonnes of oxygen a year were produced at that intensity, the average power would be about 4.6 TW. That one process would use more than seventy times the power needed to launch the full 500 million tonnes in L.</p>\n<p>The outcome turns on the chemistry, how well the minerals can be separated and how much heat can be recovered. NASA&#39;s GaLORE work explores one route.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"39\">[39]</a></sup></p>\n<table>\n<thead>\n<tr>\n<th>Lunar process</th>\n<th>Energy intensity</th>\n<th>Notes</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Mass driver launch</td>\n<td>~1.1 kWh/kg</td>\n<td>Kinetic + efficiency losses; the easy part</td>\n</tr>\n<tr>\n<td>Oxygen extraction (early prototypes)</td>\n<td>~400 kWh/kg O₂</td>\n<td>Larson&#39;s annualised estimate</td>\n</tr>\n<tr>\n<td>Metal smelting (analogous)</td>\n<td>~15–25 kWh/kg</td>\n<td>Terrestrial aluminium smelting analogue</td>\n</tr>\n<tr>\n<td>Total processing (speculative mature)</td>\n<td>~30–100 kWh/kg</td>\n<td>High uncertainty; depends on beneficiation breakthroughs</td>\n</tr>\n</tbody></table>\n<p>At the speculative 30–100 kWh/kg for a mature mix of products, processing 500 million tonnes a year would still take about 1.7–5.7 TW on average.</p>"},{"id":"Q","title":"How the Bridge Changes the SSTO Mass Budget","html":"<p><em>The launcher is the first stage—made of bedrock and electricity instead of aluminium and kerosene, used thousands of times, never discarded.</em></p>\n<p>What remains for cargo after we have paid for the structure? This is the single-stage-to-orbit (SSTO) question.</p>\n<p><strong>The SSTO mass budget.</strong> For a reusable vehicle with dry fraction <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>f</mi><mi>d</mi></msub></mrow><annotation encoding=\"application/x-tex\">f_d</annotation></semantics></math></span> (structure as a fraction of gross liftoff mass), the payload fraction before reserves is</p>\n<p><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>f</mi><mrow><mi>p</mi><mi>a</mi><mi>y</mi><mi>l</mi><mi>o</mi><mi>a</mi><mi>d</mi></mrow></msub><mo>=</mo><mfrac><mn>1</mn><mi>R</mi></mfrac><mo>−</mo><msub><mi>f</mi><mi>d</mi></msub></mrow><annotation encoding=\"application/x-tex\">f_{payload} = \\frac{1}{R} - f_d</annotation></semantics></math></span></p>\n<p>where <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>R</mi><mo>=</mo><msup><mi>e</mi><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi><mi mathvariant=\"normal\">/</mi><msub><mi>v</mi><mi>e</mi></msub></mrow></msup></mrow><annotation encoding=\"application/x-tex\">R = e^{\\Delta v / v_e}</annotation></semantics></math></span> is the mass ratio. If <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>f</mi><mrow><mi>p</mi><mi>a</mi><mi>y</mi><mi>l</mi><mi>o</mi><mi>a</mi><mi>d</mi></mrow></msub><mo>≤</mo><mn>0</mn></mrow><annotation encoding=\"application/x-tex\">f_{payload} \\leq 0</annotation></semantics></math></span>, the vehicle cannot reach orbit with any useful cargo.</p>\n<table>\n<thead>\n<tr>\n<th>Scenario</th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi></mrow><annotation encoding=\"application/x-tex\">\\Delta v</annotation></semantics></math></span></th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>I</mi><mrow><mi>s</mi><mi>p</mi></mrow></msub></mrow><annotation encoding=\"application/x-tex\">I_{sp}</annotation></semantics></math></span></th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>v</mi><mi>e</mi></msub></mrow><annotation encoding=\"application/x-tex\">v_e</annotation></semantics></math></span></th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>R</mi></mrow><annotation encoding=\"application/x-tex\">R</annotation></semantics></math></span></th>\n<th><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi mathvariant=\"normal\">/</mi><mi>R</mi></mrow><annotation encoding=\"application/x-tex\">1/R</annotation></semantics></math></span></th>\n<th>Payload at 8% dry</th>\n<th>Payload at 10% dry</th>\n<th>Payload at 12% dry</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Ground SSTO, kerolox avg</td>\n<td>9.2 km/s</td>\n<td>330 s</td>\n<td>3.24 km/s</td>\n<td>17.2</td>\n<td>5.8%</td>\n<td><strong>−2.2%</strong></td>\n<td><strong>−4.2%</strong></td>\n<td><strong>−6.2%</strong></td>\n</tr>\n<tr>\n<td>Ground SSTO, hydrolox avg</td>\n<td>9.2 km/s</td>\n<td>420 s</td>\n<td>4.12 km/s</td>\n<td>9.3</td>\n<td>10.7%</td>\n<td>2.7%</td>\n<td>0.7%</td>\n<td><strong>−1.3%</strong></td>\n</tr>\n<tr>\n<td><strong>Bridge cargo, vacuum hydrolox</strong></td>\n<td><strong>7.12 km/s</strong></td>\n<td><strong>465 s</strong></td>\n<td><strong>4.56 km/s</strong></td>\n<td><strong>4.77</strong></td>\n<td><strong>21.0%</strong></td>\n<td><strong>13.0%</strong></td>\n<td><strong>11.0%</strong></td>\n<td><strong>9.0%</strong></td>\n</tr>\n<tr>\n<td>Bridge human, vacuum hydrolox</td>\n<td>7.744 km/s</td>\n<td>452.3 s</td>\n<td>4.44 km/s</td>\n<td>5.73</td>\n<td>17.4%</td>\n<td>9.4%</td>\n<td>7.4%</td>\n<td>5.4%</td>\n</tr>\n</tbody></table>\n<p>With a 10% dry vehicle, the ground hydrogen case leaves seven kilograms of cargo per tonne at launch. The assisted cargo case leaves 110 before reserves. Some of that gain comes from the lower engine duty and some from assuming a more efficient engine (D2). The ground cases here use performance averaged over the climb.</p>\n<p>The challenge is fitting a reusable vehicle into the remaining 10%. The X-33 programme&#39;s composite hydrogen tank shows how unforgiving that allowance can be.<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"5\">[5]</a></sup> Halcyon also has to survive the cargo exit in C3.</p>\n<p><strong>The two ships in the essay.</strong> Now fix the tank contents and the mass of the hardware in tonnes. The passenger manifest includes twelve people and their provisions. The freight calculation varies the load until the ship reaches a 200 km circular orbit with 4.85 t of propellant left.</p>\n<table>\n<thead>\n<tr>\n<th>Mass in tonnes</th>\n<th>Passenger</th>\n<th>Hardened freight</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Empty ship</td>\n<td>82.975</td>\n<td>48.50</td>\n</tr>\n<tr>\n<td>People and provisions or freight</td>\n<td>5.532</td>\n<td>47.60</td>\n</tr>\n<tr>\n<td>Propellant loaded</td>\n<td>453.168</td>\n<td>385.00</td>\n</tr>\n<tr>\n<td><strong>Departure</strong></td>\n<td><strong>541.675</strong></td>\n<td><strong>481.10</strong></td>\n</tr>\n<tr>\n<td>Propellant spent</td>\n<td>447.17</td>\n<td>380.15</td>\n</tr>\n<tr>\n<td>Propellant left</td>\n<td>6.00</td>\n<td>4.85</td>\n</tr>\n<tr>\n<td><strong>In orbit</strong></td>\n<td><strong>94.51</strong></td>\n<td><strong>100.95</strong></td>\n</tr>\n<tr>\n<td>Reserve required in the model</td>\n<td>5.53</td>\n<td>4.85</td>\n</tr>\n<tr>\n<td>Margin above reserve</td>\n<td>0.47</td>\n<td>0.00</td>\n</tr>\n</tbody></table>\n<p>The reserves are allowances. They have to cover manoeuvres, the burn to come home, unusable propellant and contingencies. The passenger flight also depends on a restart after sixteen minutes in free fall.</p>\n<p>I had originally allowed 51.5 tonnes of freight. That ship reaches orbit from 18 km with only 1.67 t left in the tanks. Reducing the cargo changes the way the ship climbs, so I flew the lighter loads through the model again.</p>\n<p><strong>Other starting points.</strong> A release from an aircraft at 250 m/s and 10 km already buys about 3% of orbital speed. A much faster release into dense air raises the pressure on the vehicle. Meridian&#39;s wager is that we can move both the starting height and the speed.</p>"},{"id":"R","title":"What Would Change My Mind?","html":"<p>Recorded July 2026. Some of these questions have dates. Others can be checked today.</p>\n<p><strong>R.1. Is the sky a limit? By 2035.</strong> If hydrocarbon launch activity grows tenfold from the study baseline and measurements show no detectable setback to ozone recovery attributable to launches, the environmental case weakens. Track the fuel mix and soot as well as the flight count (I, N). The bridge would still be the railroad. The horse would be healthier than claimed.</p>\n<p><strong>R.2. The fare, by 2040.</strong> If sustained commercial prices have yet to reach roughly $200/kg, the first lunar works fall behind schedule. If they fall well below $50/kg and the sky can bear the traffic, Meridian may have to wait until the world wants 400–1,000 times the spacecraft mass it launched in 2024. The case then rests on the volume of freight.</p>\n<p><strong>R.3. The pylon, by 2045.</strong> If commercial volumes of carbon nanotube fibre have yet to pass about 10 GPa in sustained tension, I would put the original twenty-kilometre exit back a generation and look to the original angled freight proposal. A dynamic laboratory result at 14 GPa answers a different question (<a href=\"#\" data-ref=\"F\">F</a>).<sup><a href=\"#\" data-ref=\"Refs\" data-num=\"21\">[21]</a></sup></p>\n<p><em>December 2026 update.</em> I was using the strength of a cable to decide the fate of the whole pylon. The freestanding design in <a href=\"#\" data-ref=\"F\">F</a> dispenses with those cables. I would now judge that design by a full-scale bay of the frame carrying two adjoining sections of tube. Can it hold a vacuum through repeated cycles of heating and movement, at the mass and stiffness the calculation allows? If it cannot, the eighteen-kilometre case needs a new structure. The July test above remains on the record for the guyed design.</p>\n<p><strong>R.4. The arithmetic, today.</strong> Check the 9.2 km/s launch budget against 7.8 km/s in orbit (<a href=\"#\" data-ref=\"B\">B</a>), the air below eighteen kilometres (A) and the two right triangles in C2. The passenger flight trades 6.4 m/s of climb for 100 m/s sideways. Freight trades 42 for 500. A reader with a spreadsheet can attack every number in this entry this afternoon. That is the point.</p>\n<p><strong>R.5. The price of the bricks.</strong> Four cents a kilogram pays for launch electricity at the assumed price (J). Watch the energy needed to extract oxygen from lunar soil (P). If that fails to fall by at least an order of magnitude from the early 400 kWh/kg figure, I expect the Moon to remain a laboratory and the cities to wait. I have no honest date for that test.</p>\n<p><strong>Declared interest, July 2026.</strong> The author holds no commercial stake in this architecture. He intends to build an Age of Wonders infrastructure group making access bets across the sectors this canon names. The register exists so that intention can never quietly grade its own homework.</p>"},{"id":"Refs","title":"References","html":"<p><span id=\"ref-1\">[1]</span> Sutton, G.P. &amp; Biblarz, O. (2017). <em>Rocket Propulsion Elements</em> (9th ed.). Wiley. Representative launch-to-orbit velocity budgets and loss breakdowns.</p>\n<p><span id=\"ref-2\">[2]</span> Tsiolkovsky, K.E. (1903). &quot;Exploration of Outer Space by Means of Rocket Devices.&quot; <em>Nauchnoye Obozreniye.</em> The exponential mass-ratio relation <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><mi>v</mi><mo>=</mo><msub><mi>v</mi><mi>e</mi></msub><mi>ln</mi><mo>⁡</mo><mo stretchy=\"false\">(</mo><msub><mi>m</mi><mn>0</mn></msub><mi mathvariant=\"normal\">/</mi><msub><mi>m</mi><mi>f</mi></msub><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">\\Delta v = v_e \\ln(m_0/m_f)</annotation></semantics></math></span>.</p>\n<p><span id=\"ref-3\">[3]</span> Maloney, C.M., Portmann, R.W., Ross, M.N. &amp; Rosenlof, K.H. (2022). <a href=\"https://doi.org/10.1029/2021JD036373\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;The Climate and Ozone Impacts of Black Carbon Emissions From Global Rocket Launches.&quot;</a> <em>Journal of Geophysical Research: Atmospheres</em> 127(12). The tenfold comparison concerns black carbon emissions relative to the study baseline.</p>\n<p><span id=\"ref-4\">[4]</span> Murphy, D.M. et al. (2023). <a href=\"https://pmc.ncbi.nlm.nih.gov/articles/PMC10614211/\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Metals from spacecraft reentry in stratospheric aerosol particles.&quot;</a> <em>Proceedings of the National Academy of Sciences</em> 120(43), e2313374120. Direct measurement of spacecraft-origin metals in stratospheric aerosol; ~10% of sampled particles carried aerospace alloy signatures.</p>\n<p><span id=\"ref-5\">[5]</span> Sierra Space. <a href=\"https://www.sierraspace.com/dream-chaser/\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Dream Chaser.&quot;</a> A lifting body designed for runway return. For the X-33 tank failure see NASA, <a href=\"https://www.nasa.gov/wp-content/uploads/2023/10/fy-2000-performance-report.pdf#page=153\" target=\"_blank\" rel=\"noopener noreferrer\"><em>FY 2000 Performance Report</em></a>, X-33 section.</p>\n<p><span id=\"ref-6\">[6]</span> European Space Agency (2005). <a href=\"https://www.esa.int/Enabling_Support/Space_Transportation/Testing_the_new_Vinci_engine\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Testing the new Vinci engine.&quot;</a> A design specific impulse of 465 s in vacuum for a cryogenic upper stage.</p>\n<p><span id=\"ref-7\">[7]</span> NASA Technical Reports Server. Houts, M.G., Mitchell, D.P. &amp; Kim, T. (2015). <a href=\"https://ntrs.nasa.gov/api/citations/20150006879/downloads/20150006879.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Guidance, Navigation, and Control Considerations for Nuclear Thermal Propulsion.&quot;</a>\nFirst-generation NTP systems could provide high thrust at specific impulse above / on the order of 900 s using hydrogen propellant heated by a fission reactor.</p>\n<p><span id=\"ref-8\">[8]</span> BryceTech. <a href=\"https://brycetech.com/reports/report-documents/global-space-launch-activity-2024/Bryce_Global_Space_Launch_Activity_2024.pdf\" target=\"_blank\" rel=\"noopener noreferrer\"><em>Global Space Launch Activity, 2024.</em></a> The breakdown by spacecraft mass class gives 2,171,391 kg for the year.</p>\n<p><span id=\"ref-9\">[9]</span> NASA Science. <a href=\"https://science.nasa.gov/moon/facts/\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Moon Facts.&quot;</a>\nSee also JPL Solar System Dynamics: <a href=\"https://ssd.jpl.nasa.gov/sats/phys_par/\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Planetary Satellite Physical Parameters.&quot;</a>\nLunar surface gravity ≈ 1.62 m/s²; lunar escape velocity ≈ 2.38 km/s.</p>\n<p><span id=\"ref-10\">[10]</span> National Commission on Space (1986). <a href=\"https://www.nasa.gov/wp-content/uploads/2023/03/383341main_6020-2020090814.5.The20Report20of20the20National20Commission20on20Space.pdf#page=17\" target=\"_blank\" rel=\"noopener noreferrer\"><em>Pioneering the Space Frontier.</em></a> Introduction, “Lunar distance”. Compares the energy of moving equal masses from Earth and the Moon to high Earth orbit.</p>\n<p><span id=\"ref-11\">[11]</span> Lunar mass driver energy cost is original modelling: kinetic energy <span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>E</mi><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><msubsup><mi>v</mi><mrow><mi>e</mi><mi>s</mi><mi>c</mi></mrow><mn>2</mn></msubsup></mrow><annotation encoding=\"application/x-tex\">E = \\tfrac{1}{2}v_{esc}^2</annotation></semantics></math></span> at lunar escape velocity 2.38 km/s (NASA NSSDCA), 60–70% launcher efficiency, IEA/EIA industrial power price ranges. Polar solar illumination data: Noda, H. et al. (2008). <a href=\"https://doi.org/10.1029/2008GL035692\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Illumination Conditions at the Lunar Polar Regions by KAGUYA (SELENE) Laser Altimeter.&quot;</a> <em>Geophysical Research Letters</em> 35(24).</p>\n<p><span id=\"ref-12\">[12]</span> Heiken, G.H., Vaniman, D.T. &amp; French, B.M. (1991). <em>Lunar Sourcebook: A User&#39;s Guide to the Moon.</em> Cambridge University Press. For the composition in H, see Fox, E.T. et al. (2018), <a href=\"https://ntrs.nasa.gov/api/citations/20180006404/downloads/20180006404.pdf#page=2\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Ionic Liquid Facilitated Recovery of Metals and Oxygen from Regolith,&quot;</a> NASA Marshall Space Flight Center, slide 2.</p>\n<p><span id=\"ref-13\">[13]</span> Lester, D.F. &amp; Thronson, H. (2011). <a href=\"https://doi.org/10.1016/j.spacepol.2011.02.002\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Human Space Exploration and Human Spaceflight: Latency and the Cognitive Scale of the Universe.&quot;</a> <em>Space Policy</em> 27(2), 89–93. Teleoperation viability as a function of communication latency; Earth-Moon round-trip latency ~2.6 s.</p>\n<p><span id=\"ref-14\">[14]</span> Crawford, I.A. (2015). &quot;Lunar Resources: A Review.&quot; <em>Progress in Physical Geography</em> 39(2), 137–167. Overview of cis-lunar economic geography and resource accessibility.</p>\n<p><span id=\"ref-15\">[15]</span> Ross, M.N. et al. (2009). <a href=\"https://doi.org/10.1080/14777620902768867\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Limits on the Space Launch Market Related to Stratospheric Ozone Depletion.&quot;</a> <em>Astropolitics</em> 7(1), 50–82. Early quantitative framing of launch-rate ceilings from atmospheric chemistry.</p>\n<p><span id=\"ref-16\">[16]</span> U.S. Government (2019). <a href=\"https://orbitaldebris.jsc.nasa.gov/library/usg_orbital_debris_mitigation_standard_practices_november_2019.pdf\" target=\"_blank\" rel=\"noopener noreferrer\"><em>U.S. Government Orbital Debris Mitigation Standard Practices (ODMSP), November 2019 Update.</em></a> See also <a href=\"https://standards.nasa.gov/standard/NASA/NASA-STD-871914\" target=\"_blank\" rel=\"noopener noreferrer\">NASA-STD-8719.14, <em>Process for Limiting Orbital Debris.</em></a></p>\n<p><span id=\"ref-17\">[17]</span> Ong, S. et al. (2013). <a href=\"https://doi.org/10.2172/1086349\" target=\"_blank\" rel=\"noopener noreferrer\"><em>Land-Use Requirements for Solar Power Plants in the United States.</em></a> NREL/TP-6A20-56290.</p>\n<p><span id=\"ref-18\">[18]</span> NOAA/NASA/USAF (1976). <a href=\"https://ntrs.nasa.gov/citations/19770009539\" target=\"_blank\" rel=\"noopener noreferrer\"><em>U.S. Standard Atmosphere, 1976.</em></a> Atmospheric density, pressure, and temperature as functions of altitude.</p>\n<p><span id=\"ref-19\">[19]</span> L3Harris Technologies. <a href=\"https://www.l3harris.com/all-capabilities/rl10-engine\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;RL10 Engine.&quot;</a> A family of hydrogen–oxygen upper-stage engines.</p>\n<p><span id=\"ref-20\">[20]</span> NASA. <a href=\"https://standards.nasa.gov/standard/NASA/NASA-STD-3001-VOL-2\" target=\"_blank\" rel=\"noopener noreferrer\"><em>NASA Space Flight Human-System Standard, Volume 2.</em></a> NASA-STD-3001, section 6.5.1, sustained translational acceleration limits.</p>\n<p><span id=\"ref-21\">[21]</span> For the distinction between tubes, bundles and fibres see Peng, B. et al. (2008), <a href=\"https://doi.org/10.1038/nnano.2008.211\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Measurements of near-ultimate strength for multiwalled carbon nanotubes and irradiation-induced crosslinking improvements,&quot;</a> and Bai, Y. et al. (2018), <a href=\"https://doi.org/10.1038/s41565-018-0141-z\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Carbon nanotube bundles with tensile strength over 80 GPa.&quot;</a> Both in <em>Nature Nanotechnology</em>. For compression see Zu, M. et al. (2012), <a href=\"https://doi.org/10.1021/nn300857d\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Characterization of carbon nanotube fiber compressive properties using tensile recoil measurement,&quot;</a> <em>ACS Nano</em> 6(5). For dynamic tension see Zhang, X. et al. (2024), <a href=\"https://doi.org/10.1126/science.adj1082\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Carbon nanotube fibers with dynamic strength up to 14 GPa,&quot;</a> <em>Science</em>.</p>\n<p><span id=\"ref-22\">[22]</span> McNab, I.R. (2003). <a href=\"https://doi.org/10.1109/TMAG.2002.805923\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Launch to Space with an Electromagnetic Railgun.&quot;</a> <em>IEEE Transactions on Magnetics</em> 39(1), 295–304. Pulsed-power requirements for electromagnetic launch to orbit. See also Powell, J., Maise, G. &amp; Rather, J., <a href=\"https://startram.com/wp-content/uploads/2020/12/StarTram2010.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">StarTram proposal for SPESIF 2010</a>. Its Gen-1 concept uses a 110 km tunnel.</p>\n<p><span id=\"ref-23\">[23]</span> NASA Technical Reports Server. Two early accounts of magnetic launch assist by <a href=\"https://ntrs.nasa.gov/citations/20010071139\" target=\"_blank\" rel=\"noopener noreferrer\">J. Perez</a> and <a href=\"https://ntrs.nasa.gov/citations/20000068443\" target=\"_blank\" rel=\"noopener noreferrer\">W. A. Jacobs</a>.</p>\n<p><span id=\"ref-24\">[24]</span> General Atomics. <a href=\"https://www.ga.com/alre\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;EMALS &amp; AAG.&quot;</a>\nAn existing use of electromagnetic acceleration at a much smaller scale.</p>\n<p><span id=\"ref-25\">[25]</span> International Energy Agency. <a href=\"https://www.iea.org/reports/world-energy-outlook-2023\" target=\"_blank\" rel=\"noopener noreferrer\"><em>World Energy Outlook.</em></a> Global electricity production ~<span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mn>10</mn><mn>20</mn></msup></mrow><annotation encoding=\"application/x-tex\">10^{20}</annotation></semantics></math></span> J/year.</p>\n<p><span id=\"ref-26\">[26]</span> O&#39;Neill, G.K. (1977). <em>The High Frontier: Human Colonies in Space.</em> William Morrow. Lunar mass drivers for export of processed materials to L5 construction sites.</p>\n<p><span id=\"ref-27\">[27]</span> Sharma, S.P. (2024). <a href=\"https://ntrs.nasa.gov/citations/20240013276\" target=\"_blank\" rel=\"noopener noreferrer\"><em>Impact of Spaceflight on Earth&#39;s Atmosphere: Climate, Ozone, and the Upper Atmosphere.</em></a> NASA/TM-20240013276. Research needed to quantify launch and re-entry emissions.</p>\n<p><span id=\"ref-28\">[28]</span> Bussey, D.B.J. et al. (2010). <a href=\"https://doi.org/10.1016/j.icarus.2010.03.028\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Illumination Conditions of the South Pole of the Moon Derived Using Kaguya Topography.&quot;</a> <em>Icarus</em> 208(2), 558–564. See the <a href=\"https://spudislunarresources.nss.org/Bibliography/p/98.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">illumination map and site estimates</a>.</p>\n<p><span id=\"ref-29\">[29]</span> U.S. Department of Energy <a href=\"https://www.energy.gov/eere/fuelcells/hydrogen-production-electrolysis\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Hydrogen Production: Electrolysis.&quot;</a> See <a href=\"#\" data-ref=\"Refs\" data-num=\"32\">[32]</a> for the electricity assumptions.</p>\n<p><span id=\"ref-30\">[30]</span> U.S. Department of Energy. <a href=\"https://www.hydrogen.energy.gov/pdfs/9013_energy_requirements_for_hydrogen_gas_compression.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Energy Requirements for Hydrogen Gas Compression and Liquefaction.&quot;</a> DOE Hydrogen Program Record 9013. Liquefaction typically 10–13 kWh/kg LH₂; theoretical minimum 3.3–3.9 kWh/kg.</p>\n<p><span id=\"ref-31\">[31]</span> United Nations, Department of Economic and Social Affairs, Population Division (2022). <a href=\"https://population.un.org/wpp/\" target=\"_blank\" rel=\"noopener noreferrer\"><em>World Population Prospects 2022.</em></a> Medium variant: global population peaks in the 2080s at roughly 10.4 billion, then declines.</p>\n<p><span id=\"ref-32\">[32]</span> U.S. Department of Energy (2024). <a href=\"https://www.hydrogen.energy.gov/docs/hydrogenprogramlibraries/pdfs/24005-clean-hydrogen-production-cost-pem-electrolyzer.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Clean Hydrogen Production Cost—PEM Electrolyzer.&quot;</a> DOE Hydrogen Program Record 24005. Beginning-of-life system electricity ~55.2 kWh/kg H₂; lifetime average ~57.5 kWh/kg H₂.</p>\n<p><span id=\"ref-33\">[33]</span> WMO/UNEP (2022). <a href=\"https://csl.noaa.gov/assessments/ozone/2022/executivesummary/\" target=\"_blank\" rel=\"noopener noreferrer\"><em>Scientific Assessment of Ozone Depletion: 2022.</em></a> Executive summary. The projections distinguish polar recovery from the average between 60° S and 60° N.</p>\n<p><span id=\"ref-34\">[34]</span> IAEA/UNCOPUOS (2009). <a href=\"https://www.iaea.org/sites/default/files/safetyframework1009.pdf\" target=\"_blank\" rel=\"noopener noreferrer\"><em>Safety Framework for Nuclear Power Source Applications in Outer Space.</em></a> International governance baseline for nuclear systems in space, including NTP launch approval and disposal.</p>\n<p><span id=\"ref-35\">[35]</span> NASA Goddard Space Flight Center. <a href=\"https://earth.gsfc.nasa.gov/climate/projects/solar-irradiance\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Solar Irradiance.&quot;</a>\nTotal solar irradiance ≈ 1361 W/m²; global average incident solar input ≈ 340 W/m².</p>\n<p><span id=\"ref-36\">[36]</span> NASA Earth Observatory. <a href=\"https://science.nasa.gov/earth/earth-observatory/climate-and-earths-energy-budget\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Climate and Earth&#39;s Energy Budget.&quot;</a> Absorbed solar ~240 W/m² global average; reflected ~100 W/m².</p>\n<p><span id=\"ref-37\">[37]</span> NREL (2024). <a href=\"https://atb.nlr.gov/electricity/2024/2023/utility-scale_pv\" target=\"_blank\" rel=\"noopener noreferrer\"><em>Annual Technology Baseline—Utility-Scale PV.</em></a> Capacity factor resource classes: 21.4% (class 10) to 34.0% (class 1). For 2023 worldwide capacity see IEA PVPS, <a href=\"https://iea-pvps.org/wp-content/uploads/2024/04/Snapshot-of-Global-PV-Markets_2024.pdf#page=12\" target=\"_blank\" rel=\"noopener noreferrer\"><em>Snapshot of Global PV Markets 2024</em></a>.</p>\n<p><span id=\"ref-38\">[38]</span> Larson, W.E. <a href=\"https://www.nasa.gov/wp-content/uploads/2019/04/larson_isru_expreq.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;In-Situ Resource Utilization Human Exploration Requirements.&quot;</a> NASA Kennedy Space Center, “Extracting Resources of Interest”. The 400 kWh/kg figure is for oxygen produced by prototype systems.</p>\n<p><span id=\"ref-39\">[39]</span> NASA Kennedy Space Center. <a href=\"https://www.nasa.gov/centers-and-facilities/kennedy/nasa-kennedy-breathes-life-into-moon-soil-testing/\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;NASA Kennedy Breathes Life into Moon Soil Testing.&quot;</a>\nTechnology development for molten regolith electrolysis and oxygen extraction from simulated lunar regolith. See also: Grossman, K.D. et al. (2021). <a href=\"https://arc.aiaa.org/doi/10.2514/6.2021-4019\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;GaLORE (Gaseous Lunar Oxygen from Regolith Electrolysis): Technology Advances for a Cold-Walled Molten Regolith Electrolysis Reactor.&quot;</a></p>\n<p><span id=\"ref-40\">[40]</span> Fitzpatrick, R., University of Texas at Austin. <a href=\"https://farside.ph.utexas.edu/teaching/336k/lectures/node58.html\" target=\"_blank\" rel=\"noopener noreferrer\">“Coriolis Force.”</a> The displacement in F integrates the westward acceleration of a vertically rising body in a rotating frame.</p>\n<p><span id=\"ref-41\">[41]</span> Toray Advanced Composites. <a href=\"https://www.toraytac.com/media/cc13e808-7ca4-46e0-b9ba-e821255540ee/qMTcLA/TAC/Documents/Data_sheets/Thermoset/UD%20tapes%20and%20prepregs/RS-17B_Epoxy_PDS.pdf#page=2\" target=\"_blank\" rel=\"noopener noreferrer\">RS-17B epoxy data sheet, p. 2.</a> M55J unidirectional laminate, 0° compressive modulus across three cure cycles. NASA. <a href=\"https://ntrs.nasa.gov/citations/20250008896\" target=\"_blank\" rel=\"noopener noreferrer\">“Multiple Mechanical Behaviors of Carbon Nanotube Fiber Reinforced Epoxy Composites.”</a> Table 2, pp. 31–32. The values in F are the three mean moduli in combined loading compression measured with a laser extensometer.</p>\n<p><span id=\"ref-42\">[42]</span> NOAA National Centers for Environmental Information. <a href=\"https://www.ncei.noaa.gov/products/weather-balloon/integrated-global-radiosonde-archive\" target=\"_blank\" rel=\"noopener noreferrer\">Integrated Global Radiosonde Archive</a>, version 2.2. Lhasa, station CHM00055591, 2025, 00 and 12 UTC. I interpolated the two horizontal components of wind to eleven heights, retaining profiles with observations no more than a kilometre apart bracketing each height. Excluding incomplete profiles can bias the sample towards calmer winds.</p>\n<p><span id=\"ref-43\">[43]</span> NASA. <a href=\"https://ntrs.nasa.gov/citations/20205011530\" target=\"_blank\" rel=\"noopener noreferrer\">“Buckling of Thin-Walled Circular Cylinders.”</a> NASA SP-8007, revision 2. The pressure in F is a proposed test condition.</p>\n<p><span id=\"ref-44\">[44]</span> L3Harris. <a href=\"https://www.l3harris.com/sites/default/files/2024-07/l3harris-ar-rs-25-spec-sheet.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">RS-25 engine specifications.</a> I used the maximum vacuum thrust and vacuum specific impulse as performance references. The restart, throttle schedule and installation mass are separate assumptions.</p>\n<h3>Background References</h3>\n<p>NASA Technical Reports Server. Herman, D.A. et al. (2022). <a href=\"https://ntrs.nasa.gov/citations/20220009251\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Development and Qualification Status of the Electric Propulsion Systems for the NASA PPE Mission and Gateway Program.&quot;</a> NASA Gateway Power and Propulsion Element: 50 kW-class solar electric propulsion spacecraft for cis-lunar logistics.</p>\n<p>Landis, G.A. (2005). &quot;Reactionless Orbital Propulsion Using Tether Deployment.&quot; <em>AIAA/ASME/SAE/ASEE Joint Propulsion Conference.</em> NASA Glenn Research Center. High-altitude launch analysis.</p>\n<p>Lofstrom, K. (1985). &quot;The Launch Loop: A Low Cost Earth-to-High Orbit Launch System.&quot; <em>AIAA Space Programs and Technologies Conference.</em> Active dynamic structure for launch assist.</p>\n<p>Birch, P. (1982). &quot;Orbital Ring Systems and Jacob&#39;s Ladders.&quot; <em>Journal of the British Interplanetary Society</em> 35. Orbital ring concept for Earth-to-space transport at high throughput.</p>\n<p>National Research Council (2012). <em>NASA Space Technology Roadmaps and Priorities.</em> The National Academies Press. <a href=\"https://doi.org/10.17226/13354\" target=\"_blank\" rel=\"noopener noreferrer\">https://doi.org/10.17226/13354</a></p>\n<p>Smil, V. (2017). <em>Energy and Civilization: A History.</em> MIT Press.</p>\n<p>NASA (2026). <a href=\"https://www.nasa.gov/image-article/earthset/\" target=\"_blank\" rel=\"noopener noreferrer\">&quot;Earthset.&quot;</a> Photograph taken by the Artemis II crew on 6 April.</p>\n<p>NASA In-Situ Resource Utilisation (ISRU) Strategy. <a href=\"https://www.nasa.gov/isru\" target=\"_blank\" rel=\"noopener noreferrer\">https://www.nasa.gov/isru</a></p>\n<p>Jenett, B. et al. (2017). &quot;Digital Morphing Wing: Active Wing Shaping Concept Using Composite Lattice-Based Cellular Structures.&quot; <em>Soft Robotics</em> 4(1). Architected lattice materials for ultra-light aerospace structures.</p>"}];
/* The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
 */
"use strict";(()=>{var np=4435.5477949999995,op=6371,ap=398600.44,Ke=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),cp=Math.sqrt(ap/(op+200)),su=(i,e=465)=>Math.exp(i/(e*9.80665)),MS=(su(9200,380)-1)*100,bc=[["Passenger",780,6.88,7744.475177090164],["Fast freight",3e3,67.68,7120.451532828354]],ip=[{mass:541.6749731882151,dry:82.97521205020023,payload:5.531680803346681,reserve:5.531680803346681,area:490.3325,isp:452.3},{mass:481.0971306903838,dry:48.5,payload:47.59713069038378,reserve:4.85,area:490,isp:465}],jo=[[0,1.225,101325],[8,.52675,35600],[10,.414,26500],[15,.195,12110],[18,.122,7565],[20,.089,5475],[22,.065,4e3],[23,.055,3467],[25,.039,2511],[28,.024,1616],[30,.018,1172],[35,.0082,559],[40,.003996,287],[45,.001966,149],[50,.001027,79.8],[55,568e-6,42.5],[60,3097e-7,22],[65,164e-6,10.9],[70,8283e-8,5.22],[75,3992e-8,2.39],[80,1846e-8,1.05],[85,822e-8,.446],[90,342e-8,.184],[100,56e-8,.032],[110,971e-10,.007],[120,222e-10,.0025],[140,383e-11,72e-5],[160,123e-11,3e-4],[200,254e-12,85e-6]];function lp(i,e){let t=jo.findIndex(r=>r[0]>=i);if(t<=0)return jo[t===0?0:jo.length-1][e];let n=jo[t-1],s=jo[t];return n[e]*Math.pow(s[e]/n[e],(i-n[0])/(s[0]-n[0]))}var ru=i=>lp(i,1),Sc=(i=0,e=18,t=2e3,n=.5,s=1.5,r=1)=>{if(!ip[i]||!(e>=8&&t>0&&s>0&&r>0))throw new RangeError("Invalid release case");let[o,a,l,c]=bc[i],u=ru(e),h=.5*u*a*a,{mass:d,area:f,dry:g,payload:v,reserve:m,isp:p}=ip[i],x=f*2e3/t,_=su(c,p),y=d/_,A=d-g-v,S=h*x*n,w=S/s,R=S/(d*1e3),M=7500/a,b=R*M,C=183e-6*Math.sqrt(u/r)*a**3;return{name:o,v:a,limit:l,dv:c,rho:u,q:h,S:x,R:_,mass:d,prop:A,arrival:y,dry:g,payload:v,reserve:m,isp:p,F:S,D:w,lateral:R,tau:M,side:b,heat:C,combined:Math.hypot(S,w)/d/1e3/9.80665,heatTotal:C*2*M,stress:S*2/(16*1.12*.25*.56),gain:D=>b*(1-Math.exp(-D/M)),speedSummit:Math.sqrt(a*a+2*9.80665*(e-8)*1e3)}},Ut=Sc(),Qo=Ut.speedSummit,na=11,Xr=2e3,di=1e3,tr=7200,Ii=150,js=2*Xr/Ii,hp=di/Ii,lv=2*tr/(Ii+Qo),up=2e4/(Qo+Ut.v),As=i=>Math.PI/2*i*i*(3-2*i),bS=Ii**2*Math.PI/(2*di*9.80665);function Tc(i,e=Ii){let t=3*Math.PI*i*(1-i)/di;return Math.hypot(Math.sin(As(i)),e*e*t/9.80665+Math.cos(As(i)))}function dp(i){let e=0;for(let t=0;t<16;t++){let n=t*i/16,s=(t+1)*i/16;e+=Math.sin(As(n))+4*Math.sin(As((n+s)/2))+Math.sin(As(s))}return di*i*e/96}var tu=dp(1),ou=8e3-tr,nu=ou-tu,fp=()=>({r:4*di/(3*Math.PI),rise:tu,run:tu,lower:ou,entrance:nu,peak:Tc(.46890383)});function sp(i,e,t,n,s){let r=2*e/(t+n);if(!(s>0&&2*s<=r&&n>=t))throw new RangeError("Invalid acceleration ramp");let o=(n-t)/(r-s),a=Math.PI/s,l=Ke(i,0,r),c=l>r/2,u=c?r-l:l,h=Math.min(u,s),d=u-h,f=o*(1-Math.cos(a*h))/2,g=o*((h-Math.sin(a*h)/a)/2+d),v=o*(h*h/4+(Math.cos(a*h)-1)/(2*a*a)+d*(h+d)/2);return{a:f,v:c?n-g:t+g,d:c?e-n*u+v:t*u+v,T:r}}var ji={v:2380,a:9.80665*20,time:2380/(9.80665*20),length:2380**2/(40*9.80665)},er={r:500,omega:Math.sqrt(9.80665/500)};function au(i){let e=Ke(i-1.5,0,ji.time),t=ji.a*e;return{v:t,d:e*t/2,s:e}}function Gr(i){return{angle:i*er.omega,period:Math.PI*2/er.omega}}var kt=294.5512785677442,Es=977.9806087925253,ia=2.67943427077567,$n=kt+Es+ia,Wr=kt+Es,Hr=js+hp,ea=Hr+lv,yc=ea+up,$o=yc+na,vc=4.880409936464,pp=[0,14,20,31,47,53,59,60.75,61.5],mp=[0,js,Hr,ea,yc,$o,$o+kt,$o+Wr,$o+$n];function gp(i,e,t,n){let s=e.findLastIndex(o=>o<=i);if(s<0)return i;if(s===e.length-1)return t[s]+(i-e[s]);let r=(i-e[s])/(e[s+1]-e[s]);return s===5&&(r=n?Math.log1p(r*Math.expm1(vc))/vc:Math.expm1(vc*r)/Math.expm1(vc)),t[s]+r*(t[s+1]-t[s])}var qr=i=>gp(i,pp,mp,!1),vp=i=>gp(i,mp,pp,!0),Mc=1.2869823195814707,rp=Ut.isp*(1/Mc-1/5);function Yr(i){let e=Ke(i,0,kt),t=Ke(i-Wr,0,ia),n=(1-Mc*Math.min(e,rp)/Ut.isp)*Math.exp(-(5*Math.max(0,e-rp)+3*t)/Ut.isp),s=Ut.mass*n,r=i<0?"Bank":i<kt?"Main":i<Wr?"Coast":i<$n?"Restart":"Orbit",o=r==="Main"?Math.min(5,Mc/n):r==="Restart"?3:0,a=s*o/Ut.isp;return{phase:r,mass:s,flow:a,accel:o,delta:-np*Math.log(n),thrust:a*np/1e3}}var _c=op*1e3,hv=ap*1e9,iu=7292115e-11*Math.cos(28.5*Math.PI/180),Qs=[0,.035,.1,.22,.38,.56,.74,.89,1],ta=[67.3928326086363,30.370153614036557,34.374263135231836,28.28690511047219,22.2958913172696,15.65085306915567,8.936235494677698,3.697446386901128,.279087044404635].map(i=>i*Math.PI/180);function uv(){let i=[],e=[18e3,Ut.v,iu*(_c+18e3),0];function t(n,s,r,o,a=0,l=0){let c=(d,f)=>{let[g,v,m]=f,p=_c+g,x=m-iu*p,_=Math.hypot(v,x),y=.5*ru(g/1e3)*_*_,A=Math.atan2(v,x),S=a+(l-a)*(d-n)/(s-n),w=o==="bank"?-.5:o==="main"?Ke((S-A)*6/Math.PI,-.5,.5):0,R=.045+4*(.5/1.5-.045)*w*w,{mass:M}=Yr(d),b=o==="main"?9.80665*Math.min(5,Mc*Ut.mass/M)*(1-(1-369.04430997462424/Ut.isp)*lp(g/1e3,2)/101325):o==="restart"?3*9.80665:0,C=y*Ut.S/(M*1e3)*w,D=y*Ut.S/(M*1e3)*R;return[v,(m*m-hv/p)/p+b*Math.sin(S)+C*Math.cos(A)-D*Math.sin(A),-v*m/p+b*Math.cos(S)-C*Math.sin(A)-D*Math.cos(A),x*_c/p]},u=(s-n)/r,h=(d,f)=>e.map((g,v)=>g+d[v]*f);for(let d=0;d<r;d++){let f=n+d*u,g=c(f,e),v=c(f+u/2,h(g,u/2)),m=c(f+u/2,h(v,u/2)),p=c(f+u,h(m,u));e=e.map((x,_)=>x+u*(g[_]+2*v[_]+2*m[_]+p[_])/6),i.push([d===r-1?s:f+u,...e])}}i.push([-na,...e]),t(-na,0,700,"bank");for(let n=1;n<Qs.length;n++){let s=Qs[n-1],r=Qs[n];t(kt*s,kt*r,Math.ceil(4200*(r-s)),"main",ta[n-1],ta[n])}return t(kt,Wr,512,"coast"),t(Wr,$n,64,"restart"),i}var xc=uv();function wc(i){let e=Ke(i,-na,$n),t=0,n=xc.length-1;for(;n-t>1;){let p=t+n>>1;xc[p][0]<=e?t=p:n=p}let s=xc[t],r=xc[n],o=(e-s[0])/(r[0]-s[0]),a=p=>s[p]+o*(r[p]-s[p]),l=a(1),c=a(2),u=a(3),h=a(4),d=u-iu*(_c+l),f=.5*ru(l/1e3)*(c**2+d**2),g=Ke(e/kt),v=Math.max(1,Qs.findIndex(p=>p>=g)),m=i<0?Math.atan2(c,d)-Math.PI/12:i>=kt?0:ta[v-1]+(ta[v]-ta[v-1])*(g-Qs[v-1])/(Qs[v]-Qs[v-1]);return{altitude:l,radial:c,tangent:u,airEast:d,distance:h,q:f,pitch:m,...Yr(i)}}var dv=wc(0);function Qn(i){let e=qr(i),t=Ke(e/js),n=Ke((e-js)/hp),s=sp(e,Xr,0,Ii,2),r=sp(e-Hr,tr,Ii,Qo,.8),o=Ke(e-ea,0,up),a=Ke(e-yc,0,na),l=i===59?kt:i===60.75?Wr:i>=61.5?$n:e-$o,c=wc(l),u=8e3+Qo*o-.5*9.80665*o*o,h=l<0?c:dv,d=s.d+di*n+r.d,f=e<js?s.v:e<Hr?Ii:r.v,g=e<js?Math.hypot(1,s.a/9.80665):e<Hr?Tc(n):e<ea?1+r.a/9.80665:0,v=e<js?nu:e<Hr?nu+dp(n):e<ea?ou+r.d:e<yc?u:c.altitude;return{...c,t:e,a:t,u:n,s:o,bank:a,b:Math.max(0,l),track:d,boreSpeed:f,load:g,push:s.a,height:u,coastV:Qo-9.80665*o,vy:h.radial,side:h.airEast,bankAlt:h.altitude,altitude:v}}function xp(i=7120.452,e=48.5/481.1,t=.7,n=57.5,s=13){if(!(t>0&&t<=1&&e>=0&&e<=1&&i>0))throw new RangeError("Mass or efficiency outside physical bounds");let r=i===7120.452?481.1/100.95:su(i),o=1/r-e-4.85/481.1;if(o<=0)return{R:r,fraction:o,viable:!1};let a=1/o,l=a*(1-o-e),c=l/6.5,u=5.5*c,h=a*2248.954/481.1/3.6/t,d=c*(n+s)+u*.25;return{R:r,fraction:o,viable:!0,gross:a,prop:l,hydrogen:c,oxygen:u,launch:h,fuel:d,total:h+d}}var $s=[[2070,.5,null],[2090,10,.75],[2100,50,2],[2120,200,5],[2150,500,10],[2200,500,null]];function cu(i=4,e=.5,t=.9,n=22.5,s=!0){if(!(t>0&&t<=1&&e>=0&&n>0))throw new RangeError("Invalid transport assumptions");let[r,o,a]=$s[i],l=o/n,c=s?.25+1.25/(1+(o/100)**1.5):1.5,u=0;for(let g=1;g<=i;g++)u+=($s[g][0]-$s[g-1][0])*($s[g][1]+$s[g-1][1])*.5/n;let h=l*c,d=l*e,f=h+d;return{year:r,L:o,capacity:a,places:l,parts:c,goods:h,passengers:d,demand:f,built:u,launchers:Math.ceil(f/(.876*t)),goodsOnly:Math.ceil(h/(.876*t)),average:h*116/8.76,moon:o*2376**2/2/36e5/.7/8.76}}var K=(i,e=1)=>{let t=i.toLocaleString("en-US",{minimumFractionDigits:e,maximumFractionDigits:e});return/^-[0.]*$/.test(t)?t.slice(1):t.replace("-","\u2212")};function _p(i,e){let t=Qn(e),n=au(e-79),s=()=>["Mission","T+"+K(t.t,1)+" s"];switch(i){case 0:case 1:return[s(),["Track",K(t.track/1e3,2)+" km"],["Load",K(t.load,2)+" g"],["Bore speed",K(t.boreSpeed,0)+" m/s"]];case 2:return[s(),["Altitude",K(t.height/1e3,1)+" km"],["Coast",K(t.s,1)+" s"],["Vertical",K(t.coastV,0)+" m/s"]];case 3:return[s(),["Altitude",K(t.altitude/1e3,1)+" km"],["Mass",K(t.mass,1)+" t"],["Thrust",K(t.accel,2)+" g"]];case 4:return[["Summit","8 km"],["Pylon","10 km"],["Exit","18 km"],["Overhead air","7.5%"]];case 5:return[["Push",e<80.5||e>=80.5+ji.time?"0 g":"20 g"],["Elapsed",K(n.s,2)+" s"],["Rail",K(n.d/1e3,2)+" km"],["Speed",K(n.v,0)+" m/s"]];case 6:return[["Lunar share","135,000 t"],["From Earth","15,000 t"],["Turn",K(Gr(e-94).angle*180/Math.PI,1)+"\xB0"],["Period",K(Gr(0).period)+" s"]];case 7:return[["Capacity","10,000"],["Radius","500 m"],["Rotation",K(er.omega*60/(2*Math.PI),3)+" rpm"],["Deck","1.00 g"]];case 8:return[["Goods \xB7 2150","7.84 Mt/yr"],["Average","104 GW"],["PV at 34%","305 GW"],["PV at 21.4%","485 GW"]];case 9:return[["Earth\u2013Moon","384,400 km"],["Round trip","2.6 s"]]}}var hu=1e3*Math.PI,yp=hu/8,Mp=[-88,-182,-149,-158,-163,-182,-169,-179],lu=[[-.28,.18,0],[.09,.17,9],[.11,-.035,-5],[-.16,.03,18],[.39,-.23,-13],[.56,-.105,-8],[-.26,-.115,8],[-.08,.15,3],[.2,.018,-8],[-.35,.014,-7],[-.036,-.025,3],[.09,.41,-9],[-.22,.125,-6],[.15,.185,-18],[-.32,-.16,-5],[-.065,.16,8]],bp=(i,e=0,t=0,n=0)=>{let s=(i+2*hu+yp*.53)%hu/yp,r=Math.floor(s),a=(s-r)*2,l=2*r+Math.floor(a),c=a%1,u=c*c*(3-2*c),h=lu[l],d=lu[(l+1)%lu.length],f=g=>h[g]+u*(d[g]-h[g]);return{walk:i,lift:n+f(2),slide:0,a:e+f(0),e:Ke(t+f(1),-1.44,1.44)}};var am=0,Qu=1,cm=2;var Ha=1,lm=2,zi=3,kn=0,Bt=1,Ct=2,gs=0,ar=1,Cn=2,ed=3,td=4,hm=5,Ns=100,um=101,dm=102,fm=103,pm=104,mm=200,gm=201,vm=202,xm=203,tl=204,nl=205,_m=206,ym=207,Mm=208,bm=209,Sm=210,Tm=211,wm=212,Am=213,Em=214,Ml=0,bl=1,Sl=2,cr=3,Tl=4,wl=5,Al=6,El=7,Rl=0,Rm=1,Cm=2,vs=0,Pm=1,Im=2,Lm=3,Dm=4,Nm=5,Um=6,Fm=7,Hu="attached",Om="detached",nd=300,_r=301,yr=302,wo=303,Cl=304,Ga=306,un=1e3,Li=1001,po=1002,nn=1003,Pl=1004;var Mr=1005;var Tt=1006,Ao=1007;var xn=1008;var yi=1009,id=1010,sd=1011,Eo=1012,Il=1013,Mi=1014,ri=1015,_n=1016,Ll=1017,Dl=1018,Ro=1020,rd=35902,od=35899,ad=1021,cd=1022,Yt=1023,mo=1026,Co=1027,br=1028,Nl=1029,ld=1030,Ul=1031;var Fl=1033,Wa=33776,Xa=33777,qa=33778,Ya=33779,Ol=35840,Bl=35841,kl=35842,zl=35843,Vl=36196,Hl=37492,Gl=37496,Wl=37808,Xl=37809,ql=37810,Yl=37811,Zl=37812,Kl=37813,Jl=37814,jl=37815,$l=37816,Ql=37817,eh=37818,th=37819,nh=37820,ih=37821,sh=36492,rh=36494,oh=36495,ah=36283,ch=36284,lh=36285,hh=36286;var lr=2300,hr=2301,el=2302,Gu=2400,Wu=2401,Xu=2402,Bm=2500;var hd=0,Za=1,Po=2,km=3200,zm=3201;var uh=0,Vm=1,xs="",qt="srgb",sn="srgb-linear",va="linear",ft="srgb";var or=7680;var qu=519,Hm=512,Gm=513,Wm=514,ud=515,Xm=516,qm=517,Ym=518,Zm=519,il=35044,dd=35048;var fd="300 es",vi=2e3,xa=2001;var as=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sp=1234567,ma=Math.PI/180,ur=180/Math.PI;function xi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function pd(i,e){return(i%e+e)%e}function fv(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function pv(i,e,t){return i!==e?(t-i)/(e-i):0}function ga(i,e,t){return(1-t)*i+t*e}function mv(i,e,t,n){return ga(i,e,1-Math.exp(-t*n))}function gv(i,e=1){return e-Math.abs(pd(i,e*2)-e)}function vv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function xv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function _v(i,e){return i+Math.floor(Math.random()*(e-i+1))}function yv(i,e){return i+Math.random()*(e-i)}function Mv(i){return i*(.5-Math.random())}function bv(i){i!==void 0&&(Sp=i);let e=Sp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Sv(i){return i*ma}function Tv(i){return i*ur}function wv(i){return(i&i-1)===0&&i!==0}function Av(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ev(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Rv(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var md={DEG2RAD:ma,RAD2DEG:ur,generateUUID:xi,clamp:Ze,euclideanModulo:pd,mapLinear:fv,inverseLerp:pv,lerp:ga,damp:mv,pingpong:gv,smoothstep:vv,smootherstep:xv,randInt:_v,randFloat:yv,randFloatSpread:Mv,seededRandom:bv,degToRad:Sv,radToDeg:Tv,isPowerOfTwo:wv,ceilPowerOfTwo:Av,floorPowerOfTwo:Ev,setQuaternionFromProperEuler:Rv,normalize:dt,denormalize:gi},Le=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(h!==v||l!==d||c!==f||u!==g){let m=1-a,p=l*d+c*f+u*g+h*v,x=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let A=Math.sqrt(_),S=Math.atan2(A,p*x);m=Math.sin(m*S)/A,a=Math.sin(a*S)/A}let y=a*x;if(l=l*m+d*y,c=c*m+f*y,u=u*m+g*y,h=h*m+v*y,m===1-a){let A=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=A,c*=A,u*=A,h*=A}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*h+l*f-c*d,e[t+1]=l*g+u*d+c*h-a*f,e[t+2]=c*g+u*f+a*d-l*h,e[t+3]=u*g-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return uu.copy(this).projectOnVector(e),this.sub(uu)}reflect(e){return this.sub(uu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uu=new L,Tp=new wn,Xe=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],x=s[1],_=s[4],y=s[7],A=s[2],S=s[5],w=s[8];return r[0]=o*v+a*x+l*A,r[3]=o*m+a*_+l*S,r[6]=o*p+a*y+l*w,r[1]=c*v+u*x+h*A,r[4]=c*m+u*_+h*S,r[7]=c*p+u*y+h*w,r[2]=d*v+f*x+g*A,r[5]=d*m+f*_+g*S,r[8]=d*p+f*y+g*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,g=t*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=h*v,e[1]=(s*c-u*n)*v,e[2]=(a*n-s*o)*v,e[3]=d*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(du.makeScale(e,t)),this}rotate(e){return this.premultiply(du.makeRotation(-e)),this}translate(e,t){return this.premultiply(du.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},du=new Xe;function gd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function go(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Km(){let i=go("canvas");return i.style.display="block",i}var wp={};function vo(i){i in wp||(wp[i]=!0,console.warn(i))}function Jm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ap=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ep=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cv(){let i={enabled:!0,workingColorSpace:sn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ft&&(s.r=os(s.r),s.g=os(s.g),s.b=os(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ft&&(s.r=fo(s.r),s.g=fo(s.g),s.b=fo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xs?va:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return vo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return vo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[sn]:{primaries:e,whitePoint:n,transfer:va,toXYZ:Ap,fromXYZ:Ep,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:Ap,fromXYZ:Ep,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}}),i}var it=Cv();function os(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zr,sl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Zr===void 0&&(Zr=go("canvas")),Zr.width=e.width,Zr.height=e.height;let s=Zr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Zr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=go("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=os(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(os(t[n]/255)*255):t[n]=os(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Pv=0,xo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pv++}),this.uuid=xi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(fu(s[o].image)):r.push(fu(s[o]))}else r=fu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function fu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Iv=0,pu=new L,$t=class i extends as{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Li,s=Li,r=Tt,o=xn,a=Yt,l=yi,c=i.DEFAULT_ANISOTROPY,u=xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Iv++}),this.uuid=xi(),this.name="",this.source=new xo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(pu).x}get height(){return this.source.getSize(pu).y}get depth(){return this.source.getSize(pu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case un:e.x=e.x-Math.floor(e.x);break;case Li:e.x=e.x<0?0:1;break;case po:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case un:e.y=e.y-Math.floor(e.y);break;case Li:e.y=e.y<0?0:1;break;case po:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=nd;$t.DEFAULT_ANISOTROPY=1;var Qe=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,y=(f+1)/2,A=(p+1)/2,S=(u+d)/4,w=(h+v)/4,R=(g+m)/4;return _>y&&_>A?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=S/n,r=w/n):y>A?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=R/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=w/r,s=R/r),this.set(n,s,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(h-v)/x,this.z=(d-u)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rl=class extends as{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Qe(0,0,e,t),this.scissorTest=!1,this.viewport=new Qe(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new $t(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Tt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new xo(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends rl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_a=class extends $t{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ol=class extends $t{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,fi):fi.fromBufferAttribute(r,o),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ac.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ac.copy(n.boundingBox)),Ac.applyMatrix4(e.matrixWorld),this.union(Ac)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(sa),Ec.subVectors(this.max,sa),Kr.subVectors(e.a,sa),Jr.subVectors(e.b,sa),jr.subVectors(e.c,sa),Rs.subVectors(Jr,Kr),Cs.subVectors(jr,Jr),nr.subVectors(Kr,jr);let t=[0,-Rs.z,Rs.y,0,-Cs.z,Cs.y,0,-nr.z,nr.y,Rs.z,0,-Rs.x,Cs.z,0,-Cs.x,nr.z,0,-nr.x,-Rs.y,Rs.x,0,-Cs.y,Cs.x,0,-nr.y,nr.x,0];return!mu(t,Kr,Jr,jr,Ec)||(t=[1,0,0,0,1,0,0,0,1],!mu(t,Kr,Jr,jr,Ec))?!1:(Rc.crossVectors(Rs,Cs),t=[Rc.x,Rc.y,Rc.z],mu(t,Kr,Jr,jr,Ec))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$i=[new L,new L,new L,new L,new L,new L,new L,new L],fi=new L,Ac=new zn,Kr=new L,Jr=new L,jr=new L,Rs=new L,Cs=new L,nr=new L,sa=new L,Ec=new L,Rc=new L,ir=new L;function mu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ir.fromArray(i,r);let a=s.x*Math.abs(ir.x)+s.y*Math.abs(ir.y)+s.z*Math.abs(ir.z),l=e.dot(ir),c=t.dot(ir),u=n.dot(ir);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Lv=new zn,ra=new L,gu=new L,An=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Lv.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ra.subVectors(e,this.center);let t=ra.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ra,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ra.copy(e.center).add(gu)),this.expandByPoint(ra.copy(e.center).sub(gu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Qi=new L,vu=new L,Cc=new L,Ps=new L,xu=new L,Pc=new L,_u=new L,dr=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qi.copy(this.origin).addScaledVector(this.direction,t),Qi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){vu.copy(e).add(t).multiplyScalar(.5),Cc.copy(t).sub(e).normalize(),Ps.copy(this.origin).sub(vu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Cc),a=Ps.dot(this.direction),l=-Ps.dot(Cc),c=Ps.lengthSq(),u=Math.abs(1-o*o),h,d,f,g;if(u>0)if(h=o*l-a,d=o*a-l,g=r*u,h>=0)if(d>=-g)if(d<=g){let v=1/u;h*=v,d*=v,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(vu).addScaledVector(Cc,d),f}intersectSphere(e,t){Qi.subVectors(e.center,this.origin);let n=Qi.dot(this.direction),s=Qi.dot(Qi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Qi)!==null}intersectTriangle(e,t,n,s,r){xu.subVectors(t,e),Pc.subVectors(n,e),_u.crossVectors(xu,Pc);let o=this.direction.dot(_u),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ps.subVectors(this.origin,e);let l=a*this.direction.dot(Pc.crossVectors(Ps,Pc));if(l<0)return null;let c=a*this.direction.dot(xu.cross(Ps));if(c<0||l+c>o)return null;let u=-a*Ps.dot(_u);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pe=class i{constructor(e,t,n,s,r,o,a,l,c,u,h,d,f,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,d,f,g,v,m)}set(e,t,n,s,r,o,a,l,c,u,h,d,f,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/$r.setFromMatrixColumn(e,0).length(),r=1/$r.setFromMatrixColumn(e,1).length(),o=1/$r.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,g=a*u,v=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,g=c*u,v=c*h;t[0]=d+v*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,g=c*u,v=c*h;t[0]=d-v*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,g=a*u,v=a*h;t[0]=l*u,t[4]=g*c-f,t[8]=d*c+v,t[1]=l*h,t[5]=v*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=v-d*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+g,t[10]=d-v*h}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+v,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*u,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dv,e,Nv)}lookAt(e,t,n){let s=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),Is.crossVectors(n,On),Is.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),Is.crossVectors(n,On)),Is.normalize(),Ic.crossVectors(On,Is),s[0]=Is.x,s[4]=Ic.x,s[8]=On.x,s[1]=Is.y,s[5]=Ic.y,s[9]=On.y,s[2]=Is.z,s[6]=Ic.z,s[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],x=n[3],_=n[7],y=n[11],A=n[15],S=s[0],w=s[4],R=s[8],M=s[12],b=s[1],C=s[5],D=s[9],U=s[13],B=s[2],V=s[6],F=s[10],Z=s[14],H=s[3],ee=s[7],ae=s[11],ge=s[15];return r[0]=o*S+a*b+l*B+c*H,r[4]=o*w+a*C+l*V+c*ee,r[8]=o*R+a*D+l*F+c*ae,r[12]=o*M+a*U+l*Z+c*ge,r[1]=u*S+h*b+d*B+f*H,r[5]=u*w+h*C+d*V+f*ee,r[9]=u*R+h*D+d*F+f*ae,r[13]=u*M+h*U+d*Z+f*ge,r[2]=g*S+v*b+m*B+p*H,r[6]=g*w+v*C+m*V+p*ee,r[10]=g*R+v*D+m*F+p*ae,r[14]=g*M+v*U+m*Z+p*ge,r[3]=x*S+_*b+y*B+A*H,r[7]=x*w+_*C+y*V+A*ee,r[11]=x*R+_*D+y*F+A*ae,r[15]=x*M+_*U+y*Z+A*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*l*h-s*c*h-r*a*d+n*c*d+s*a*f-n*l*f)+v*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*u-r*l*u)+m*(+t*c*h-t*a*f-r*o*h+n*o*f+r*a*u-n*c*u)+p*(-s*a*u-t*l*h+t*a*d+s*o*h-n*o*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],x=h*m*c-v*d*c+v*l*f-a*m*f-h*l*p+a*d*p,_=g*d*c-u*m*c-g*l*f+o*m*f+u*l*p-o*d*p,y=u*v*c-g*h*c+g*a*f-o*v*f-u*a*p+o*h*p,A=g*h*l-u*v*l-g*a*d+o*v*d+u*a*m-o*h*m,S=t*x+n*_+s*y+r*A;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/S;return e[0]=x*w,e[1]=(v*d*r-h*m*r-v*s*f+n*m*f+h*s*p-n*d*p)*w,e[2]=(a*m*r-v*l*r+v*s*c-n*m*c-a*s*p+n*l*p)*w,e[3]=(h*l*r-a*d*r-h*s*c+n*d*c+a*s*f-n*l*f)*w,e[4]=_*w,e[5]=(u*m*r-g*d*r+g*s*f-t*m*f-u*s*p+t*d*p)*w,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*w,e[7]=(o*d*r-u*l*r+u*s*c-t*d*c-o*s*f+t*l*f)*w,e[8]=y*w,e[9]=(g*h*r-u*v*r-g*n*f+t*v*f+u*n*p-t*h*p)*w,e[10]=(o*v*r-g*a*r+g*n*c-t*v*c-o*n*p+t*a*p)*w,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*f-t*a*f)*w,e[12]=A*w,e[13]=(u*v*s-g*h*s+g*n*d-t*v*d-u*n*m+t*h*m)*w,e[14]=(g*a*s-o*v*s-g*n*l+t*v*l+o*n*m-t*a*m)*w,e[15]=(o*h*s-u*a*s+u*n*l-t*h*l-o*n*d+t*a*d)*w,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,g=r*h,v=o*u,m=o*h,p=a*h,x=l*c,_=l*u,y=l*h,A=n.x,S=n.y,w=n.z;return s[0]=(1-(v+p))*A,s[1]=(f+y)*A,s[2]=(g-_)*A,s[3]=0,s[4]=(f-y)*S,s[5]=(1-(d+p))*S,s[6]=(m+x)*S,s[7]=0,s[8]=(g+_)*w,s[9]=(m-x)*w,s[10]=(1-(d+v))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=$r.set(s[0],s[1],s[2]).length(),o=$r.set(s[4],s[5],s[6]).length(),a=$r.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],pi.copy(this);let c=1/r,u=1/o,h=1/a;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=u,pi.elements[5]*=u,pi.elements[6]*=u,pi.elements[8]*=h,pi.elements[9]*=h,pi.elements[10]*=h,t.setFromRotationMatrix(pi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=vi,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===vi)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===xa)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=vi,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===vi)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===xa)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},$r=new L,pi=new Pe,Dv=new L(0,0,0),Nv=new L(1,1,1),Is=new L,Ic=new L,On=new L,Rp=new Pe,Cp=new wn,ni=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Rp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cp.setFromEuler(this),this.setFromQuaternion(Cp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var ya=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Uv=0,Pp=new L,Qr=new wn,es=new Pe,Lc=new L,oa=new L,Fv=new L,Ov=new wn,Ip=new L(1,0,0),Lp=new L(0,1,0),Dp=new L(0,0,1),Np={type:"added"},Bv={type:"removed"},eo={type:"childadded",child:null},yu={type:"childremoved",child:null},pt=class i extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Uv++}),this.uuid=xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new ni,n=new wn,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pe},normalMatrix:{value:new Xe}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qr.setFromAxisAngle(e,t),this.quaternion.multiply(Qr),this}rotateOnWorldAxis(e,t){return Qr.setFromAxisAngle(e,t),this.quaternion.premultiply(Qr),this}rotateX(e){return this.rotateOnAxis(Ip,e)}rotateY(e){return this.rotateOnAxis(Lp,e)}rotateZ(e){return this.rotateOnAxis(Dp,e)}translateOnAxis(e,t){return Pp.copy(e).applyQuaternion(this.quaternion),this.position.add(Pp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ip,e)}translateY(e){return this.translateOnAxis(Lp,e)}translateZ(e){return this.translateOnAxis(Dp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(es.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Lc.copy(e):Lc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?es.lookAt(oa,Lc,this.up):es.lookAt(Lc,oa,this.up),this.quaternion.setFromRotationMatrix(es),s&&(es.extractRotation(s.matrixWorld),Qr.setFromRotationMatrix(es),this.quaternion.premultiply(Qr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Np),eo.child=e,this.dispatchEvent(eo),eo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bv),yu.child=e,this.dispatchEvent(yu),yu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),es.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),es.multiply(e.parent.matrixWorld)),e.applyMatrix4(es),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Np),eo.child=e,this.dispatchEvent(eo),eo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,e,Fv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,Ov,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};pt.DEFAULT_UP=new L(0,1,0);pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mi=new L,ts=new L,Mu=new L,ns=new L,to=new L,no=new L,Up=new L,bu=new L,Su=new L,Tu=new L,wu=new Qe,Au=new Qe,Eu=new Qe,ss=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),mi.subVectors(e,t),s.cross(mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){mi.subVectors(s,t),ts.subVectors(n,t),Mu.subVectors(e,t);let o=mi.dot(mi),a=mi.dot(ts),l=mi.dot(Mu),c=ts.dot(ts),u=ts.dot(Mu),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,g=(o*u-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ns)===null?!1:ns.x>=0&&ns.y>=0&&ns.x+ns.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ns)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ns.x),l.addScaledVector(o,ns.y),l.addScaledVector(a,ns.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return wu.setScalar(0),Au.setScalar(0),Eu.setScalar(0),wu.fromBufferAttribute(e,t),Au.fromBufferAttribute(e,n),Eu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(wu,r.x),o.addScaledVector(Au,r.y),o.addScaledVector(Eu,r.z),o}static isFrontFacing(e,t,n,s){return mi.subVectors(n,t),ts.subVectors(e,t),mi.cross(ts).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),mi.cross(ts).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;to.subVectors(s,n),no.subVectors(r,n),bu.subVectors(e,n);let l=to.dot(bu),c=no.dot(bu);if(l<=0&&c<=0)return t.copy(n);Su.subVectors(e,s);let u=to.dot(Su),h=no.dot(Su);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(to,o);Tu.subVectors(e,r);let f=to.dot(Tu),g=no.dot(Tu);if(g>=0&&f<=g)return t.copy(r);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(no,a);let m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return Up.subVectors(r,s),a=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(Up,a);let p=1/(m+v+d);return o=v*p,a=d*p,t.copy(n).addScaledVector(to,o).addScaledVector(no,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},jm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ls={h:0,s:0,l:0},Dc={h:0,s:0,l:0};function Ru(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=pd(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ru(o,r,e+1/3),this.g=Ru(o,r,e),this.b=Ru(o,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=qt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){let n=jm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=os(e.r),this.g=os(e.g),this.b=os(e.b),this}copyLinearToSRGB(e){return this.r=fo(e.r),this.g=fo(e.g),this.b=fo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return it.workingToColorSpace(hn.copy(this),e),Math.round(Ze(hn.r*255,0,255))*65536+Math.round(Ze(hn.g*255,0,255))*256+Math.round(Ze(hn.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(hn.copy(this),t);let n=hn.r,s=hn.g,r=hn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=qt){it.workingToColorSpace(hn.copy(this),e);let t=hn.r,n=hn.g,s=hn.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ls),this.setHSL(Ls.h+e,Ls.s+t,Ls.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ls),e.getHSL(Dc);let n=ga(Ls.h,Dc.h,t),s=ga(Ls.s,Dc.s,t),r=ga(Ls.l,Dc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new pe;pe.NAMES=jm;var kv=0,Qt=class extends as{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kv++}),this.uuid=xi(),this.name="",this.type="Material",this.blending=ar,this.side=kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tl,this.blendDst=nl,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=or,this.stencilZFail=or,this.stencilZPass=or,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ar&&(n.blending=this.blending),this.side!==kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==tl&&(n.blendSrc=this.blendSrc),this.blendDst!==nl&&(n.blendDst=this.blendDst),this.blendEquation!==Ns&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==cr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==or&&(n.stencilFail=this.stencilFail),this.stencilZFail!==or&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==or&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Vt=class extends Qt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=Rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rs=zv();function zv(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Vv(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Ze(i,-65504,65504),rs.floatView[0]=i;let e=rs.uint32View[0],t=e>>23&511;return rs.baseTable[t]+((e&8388607)>>rs.shiftTable[t])}function Hv(i){let e=i>>10;return rs.uint32View[0]=rs.mantissaTable[rs.offsetTable[e]+(i&1023)]+rs.exponentTable[e],rs.floatView[0]}var Ma=class{static toHalfFloat(e){return Vv(e)}static fromHalfFloat(e){return Hv(e)}},zt=new L,Nc=new Le,Gv=0,Rt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=il,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Nc.fromBufferAttribute(this,t),Nc.applyMatrix3(e),this.setXY(t,Nc.x,Nc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=gi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gi(t,this.array)),t}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gi(t,this.array)),t}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gi(t,this.array)),t}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array),r=dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==il&&(e.usage=this.usage),e}};var ba=class extends Rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Sa=class extends Rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ve=class extends Rt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Wv=0,ei=new Pe,Cu=new pt,io=new L,Bn=new zn,aa=new zn,jt=new L,ot=class i extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wv++}),this.uuid=xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gd(e)?Sa:ba)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,n){return ei.makeTranslation(e,t,n),this.applyMatrix4(ei),this}scale(e,t,n){return ei.makeScale(e,t,n),this.applyMatrix4(ei),this}lookAt(e){return Cu.lookAt(e),Cu.updateMatrix(),this.applyMatrix4(Cu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(io).negate(),this.translate(io.x,io.y,io.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ve(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];aa.setFromBufferAttribute(a),this.morphTargetsRelative?(jt.addVectors(Bn.min,aa.min),Bn.expandByPoint(jt),jt.addVectors(Bn.max,aa.max),Bn.expandByPoint(jt)):(Bn.expandByPoint(aa.min),Bn.expandByPoint(aa.max))}Bn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)jt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(jt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)jt.fromBufferAttribute(a,c),l&&(io.fromBufferAttribute(e,c),jt.add(io)),s=Math.max(s,n.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Rt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new L,l[R]=new L;let c=new L,u=new L,h=new L,d=new Le,f=new Le,g=new Le,v=new L,m=new L;function p(R,M,b){c.fromBufferAttribute(n,R),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,b),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,b),u.sub(c),h.sub(c),f.sub(d),g.sub(d);let C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(C),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(C),a[R].add(v),a[M].add(v),a[b].add(v),l[R].add(m),l[M].add(m),l[b].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let R=0,M=x.length;R<M;++R){let b=x[R],C=b.start,D=b.count;for(let U=C,B=C+D;U<B;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let _=new L,y=new L,A=new L,S=new L;function w(R){A.fromBufferAttribute(s,R),S.copy(A);let M=a[R];_.copy(M),_.sub(A.multiplyScalar(A.dot(M))).normalize(),y.crossVectors(S,M);let C=y.dot(l[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,C)}for(let R=0,M=x.length;R<M;++R){let b=x[R],C=b.start,D=b.count;for(let U=C,B=C+D;U<B;U+=3)w(e.getX(U+0)),w(e.getX(U+1)),w(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Rt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,u=new L,h=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*u;for(let p=0;p<u;p++)d[g++]=c[f++]}return new Rt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fp=new Pe,sr=new dr,Uc=new An,Op=new L,Fc=new L,Oc=new L,Bc=new L,Pu=new L,kc=new L,Bp=new L,zc=new L,Ge=class extends pt{constructor(e=new ot,t=new Vt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){kc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Pu.fromBufferAttribute(h,e),o?kc.addScaledVector(Pu,u):kc.addScaledVector(Pu.sub(t),u))}t.add(kc)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Uc.copy(n.boundingSphere),Uc.applyMatrix4(r),sr.copy(e.ray).recast(e.near),!(Uc.containsPoint(sr.origin)===!1&&(sr.intersectSphere(Uc,Op)===null||sr.origin.distanceToSquared(Op)>(e.far-e.near)**2))&&(Fp.copy(r).invert(),sr.copy(e.ray).applyMatrix4(Fp),!(n.boundingBox!==null&&sr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,sr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],x=Math.max(m.start,f.start),_=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,A=_;y<A;y+=3){let S=a.getX(y),w=a.getX(y+1),R=a.getX(y+2);s=Vc(this,p,e,n,c,u,h,S,w,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let x=a.getX(m),_=a.getX(m+1),y=a.getX(m+2);s=Vc(this,o,e,n,c,u,h,x,_,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],x=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,A=_;y<A;y+=3){let S=y,w=y+1,R=y+2;s=Vc(this,p,e,n,c,u,h,S,w,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let x=m,_=m+1,y=m+2;s=Vc(this,o,e,n,c,u,h,x,_,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Xv(i,e,t,n,s,r,o,a){let l;if(e.side===Bt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===kn,a),l===null)return null;zc.copy(a),zc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(zc);return c<t.near||c>t.far?null:{distance:c,point:zc.clone(),object:i}}function Vc(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Fc),i.getVertexPosition(l,Oc),i.getVertexPosition(c,Bc);let u=Xv(i,e,t,n,Fc,Oc,Bc,Bp);if(u){let h=new L;ss.getBarycoord(Bp,Fc,Oc,Bc,h),s&&(u.uv=ss.getInterpolatedAttribute(s,a,l,c,h,new Le)),r&&(u.uv1=ss.getInterpolatedAttribute(r,a,l,c,h,new Le)),o&&(u.normal=ss.getInterpolatedAttribute(o,a,l,c,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new L,materialIndex:0};ss.getNormal(Fc,Oc,Bc,d.normal),u.face=d,u.barycoord=h}return u}var ii=class i extends ot{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(u,3)),this.setAttribute("uv",new Ve(h,2));function g(v,m,p,x,_,y,A,S,w,R,M){let b=y/w,C=A/R,D=y/2,U=A/2,B=S/2,V=w+1,F=R+1,Z=0,H=0,ee=new L;for(let ae=0;ae<F;ae++){let ge=ae*C-U;for(let Be=0;Be<V;Be++){let rt=Be*b-D;ee[v]=rt*x,ee[m]=ge*_,ee[p]=B,c.push(ee.x,ee.y,ee.z),ee[v]=0,ee[m]=0,ee[p]=S>0?1:-1,u.push(ee.x,ee.y,ee.z),h.push(Be/w),h.push(1-ae/R),Z+=1}}for(let ae=0;ae<R;ae++)for(let ge=0;ge<w;ge++){let Be=d+ge+V*ae,rt=d+ge+V*(ae+1),at=d+(ge+1)+V*(ae+1),je=d+(ge+1)+V*ae;l.push(Be,rt,je),l.push(rt,at,je),H+=6}a.addGroup(f,H,M),f+=H,d+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Sr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function dn(i){let e={};for(let t=0;t<i.length;t++){let n=Sr(i[t]);for(let s in n)e[s]=n[s]}return e}function qv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function vd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var dh={clone:Sr,merge:dn},Yv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Je=class extends Qt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yv,this.fragmentShader=Zv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Sr(e.uniforms),this.uniformsGroups=qv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ta=class extends pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ds=new L,kp=new Le,zp=new Le,lt=class extends Ta{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ur*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ma*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ur*2*Math.atan(Math.tan(ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ds.x,Ds.y).multiplyScalar(-e/Ds.z),Ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ds.x,Ds.y).multiplyScalar(-e/Ds.z)}getViewSize(e,t){return this.getViewBounds(e,kp,zp),t.subVectors(zp,kp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ma*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},so=-90,ro=1,al=class extends pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new lt(so,ro,e,t);s.layers=this.layers,this.add(s);let r=new lt(so,ro,e,t);r.layers=this.layers,this.add(r);let o=new lt(so,ro,e,t);o.layers=this.layers,this.add(o);let a=new lt(so,ro,e,t);a.layers=this.layers,this.add(a);let l=new lt(so,ro,e,t);l.layers=this.layers,this.add(l);let c=new lt(so,ro,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===vi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===xa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},wa=class extends $t{constructor(e=[],t=_r,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},cl=class extends rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new wa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ii(5,5,5),r=new Je({name:"CubemapFromEquirect",uniforms:Sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bt,blending:gs});r.uniforms.tEquirect.value=t;let o=new Ge(s,r),a=t.minFilter;return t.minFilter===xn&&(t.minFilter=Tt),new al(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Ft=class extends pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kv={type:"move"},_o=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Kv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},cs=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new pe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var on=class extends pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},fr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=il,this.updateRanges=[],this.version=0,this.uuid=xi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},gn=new L,Us=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=gi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=gi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=gi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=gi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=gi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array),r=dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Rt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},yo=class extends Qt{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},oo,ca=new L,ao=new L,co=new L,lo=new Le,la=new Le,$m=new Pe,Hc=new L,ha=new L,Gc=new L,Vp=new Le,Iu=new Le,Hp=new Le,Aa=class extends pt{constructor(e=new yo){if(super(),this.isSprite=!0,this.type="Sprite",oo===void 0){oo=new ot;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new fr(t,5);oo.setIndex([0,1,2,0,2,3]),oo.setAttribute("position",new Us(n,3,0,!1)),oo.setAttribute("uv",new Us(n,2,3,!1))}this.geometry=oo,this.material=e,this.center=new Le(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ao.setFromMatrixScale(this.matrixWorld),$m.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),co.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ao.multiplyScalar(-co.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Wc(Hc.set(-.5,-.5,0),co,o,ao,s,r),Wc(ha.set(.5,-.5,0),co,o,ao,s,r),Wc(Gc.set(.5,.5,0),co,o,ao,s,r),Vp.set(0,0),Iu.set(1,0),Hp.set(1,1);let a=e.ray.intersectTriangle(Hc,ha,Gc,!1,ca);if(a===null&&(Wc(ha.set(-.5,.5,0),co,o,ao,s,r),Iu.set(0,1),a=e.ray.intersectTriangle(Hc,Gc,ha,!1,ca),a===null))return;let l=e.ray.origin.distanceTo(ca);l<e.near||l>e.far||t.push({distance:l,point:ca.clone(),uv:ss.getInterpolation(ca,Hc,ha,Gc,Vp,Iu,Hp,new Le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Wc(i,e,t,n,s,r){lo.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(la.x=r*lo.x-s*lo.y,la.y=s*lo.x+r*lo.y):la.copy(lo),i.copy(e),i.x+=la.x,i.y+=la.y,i.applyMatrix4($m)}var Gp=new L,Wp=new Qe,Xp=new Qe,Jv=new L,qp=new Pe,Xc=new L,Lu=new An,Yp=new Pe,Du=new dr,Ea=class extends Ge{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Hu,this.bindMatrix=new Pe,this.bindMatrixInverse=new Pe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new zn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Xc),this.boundingBox.expandByPoint(Xc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new An),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Xc),this.boundingSphere.expandByPoint(Xc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lu.copy(this.boundingSphere),Lu.applyMatrix4(s),e.ray.intersectsSphere(Lu)!==!1&&(Yp.copy(s).invert(),Du.copy(e.ray).applyMatrix4(Yp),!(this.boundingBox!==null&&Du.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Du)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Qe,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Hu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Om?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Wp.fromBufferAttribute(s.attributes.skinIndex,e),Xp.fromBufferAttribute(s.attributes.skinWeight,e),Gp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Xp.getComponent(r);if(o!==0){let a=Wp.getComponent(r);qp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Jv.copy(Gp).applyMatrix4(qp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Mo=class extends pt{constructor(){super(),this.isBone=!0,this.type="Bone"}},an=class extends $t{constructor(e=null,t=1,n=1,s,r,o,a,l,c=nn,u=nn,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Zp=new Pe,jv=new Pe,Ra=class i{constructor(e=[],t=[]){this.uuid=xi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Pe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Pe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:jv;Zp.multiplyMatrices(a,t[r]),Zp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new an(t,e,e,Yt,ri);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Mo),this.bones.push(o),this.boneInverses.push(new Pe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},_i=class extends Rt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ho=new Pe,Kp=new Pe,qc=[],Jp=new zn,$v=new Pe,ua=new Ge,da=new An,vn=class extends Ge{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _i(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$v)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ho),Jp.copy(e.boundingBox).applyMatrix4(ho),this.boundingBox.union(Jp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new An),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ho),da.copy(e.boundingSphere).applyMatrix4(ho),this.boundingSphere.union(da)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ua.geometry=this.geometry,ua.material=this.material,ua.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),da.copy(this.boundingSphere),da.applyMatrix4(n),e.ray.intersectsSphere(da)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ho),Kp.multiplyMatrices(n,ho),ua.matrixWorld=Kp,ua.raycast(e,qc);for(let o=0,a=qc.length;o<a;o++){let l=qc[o];l.instanceId=r,l.object=this,t.push(l)}qc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new _i(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new an(new Float32Array(s*this.count),s,this.count,br,ri));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Nu=new L,Qv=new L,ex=new Xe,ti=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Nu.subVectors(n,t).cross(Qv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Nu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ex.getNormalMatrix(e),s=this.coplanarPoint(Nu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},rr=new An,tx=new Le(.5,.5),Yc=new L,bo=class{constructor(e=new ti,t=new ti,n=new ti,s=new ti,r=new ti,o=new ti){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],v=r[9],m=r[10],p=r[11],x=r[12],_=r[13],y=r[14],A=r[15];if(s[0].setComponents(c-o,f-u,p-g,A-x).normalize(),s[1].setComponents(c+o,f+u,p+g,A+x).normalize(),s[2].setComponents(c+a,f+h,p+v,A+_).normalize(),s[3].setComponents(c-a,f-h,p-v,A-_).normalize(),n)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,f-d,p-m,A-y).normalize();else if(s[4].setComponents(c-l,f-d,p-m,A-y).normalize(),t===vi)s[5].setComponents(c+l,f+d,p+m,A+y).normalize();else if(t===xa)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rr)}intersectsSprite(e){rr.center.set(0,0,0);let t=tx.distanceTo(e.center);return rr.radius=.7071067811865476+t,rr.applyMatrix4(e.matrixWorld),this.intersectsSphere(rr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Yc.x=s.normal.x>0?e.max.x:e.min.x,Yc.y=s.normal.y>0?e.max.y:e.min.y,Yc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Yc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var So=class extends Qt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ll=new L,hl=new L,jp=new Pe,fa=new dr,Zc=new An,Uu=new L,$p=new L,pr=class extends pt{constructor(e=new ot,t=new So){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ll.fromBufferAttribute(t,s-1),hl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ll.distanceTo(hl);e.setAttribute("lineDistance",new Ve(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zc.copy(n.boundingSphere),Zc.applyMatrix4(s),Zc.radius+=r,e.ray.intersectsSphere(Zc)===!1)return;jp.copy(s).invert(),fa.copy(e.ray).applyMatrix4(jp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=c){let p=u.getX(v),x=u.getX(v+1),_=Kc(this,e,fa,l,p,x,v);_&&t.push(_)}if(this.isLineLoop){let v=u.getX(g-1),m=u.getX(f),p=Kc(this,e,fa,l,v,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=c){let p=Kc(this,e,fa,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=Kc(this,e,fa,l,g-1,f,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Kc(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(ll.fromBufferAttribute(a,s),hl.fromBufferAttribute(a,r),t.distanceSqToSegment(ll,hl,Uu,$p)>n)return;Uu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Uu);if(!(c<e.near||c>e.far))return{distance:c,point:$p.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Qp=new L,em=new L,Ca=class extends pr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Qp.fromBufferAttribute(t,s),em.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Qp.distanceTo(em);e.setAttribute("lineDistance",new Ve(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Pa=class extends pr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Fs=class extends Qt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},tm=new Pe,Yu=new dr,Jc=new An,jc=new L,si=class extends pt{constructor(e=new ot,t=new Fs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jc.copy(n.boundingSphere),Jc.applyMatrix4(s),Jc.radius+=r,e.ray.intersectsSphere(Jc)===!1)return;tm.copy(s).invert(),Yu.copy(e.ray).applyMatrix4(tm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,v=f;g<v;g++){let m=c.getX(g);jc.fromBufferAttribute(h,m),nm(jc,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,v=f;g<v;g++)jc.fromBufferAttribute(h,g),nm(jc,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function nm(i,e,t,n,s,r,o){let a=Yu.distanceSqToPoint(i);if(a<t){let l=new L;Yu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Os=class extends $t{constructor(e,t,n=Mi,s,r,o,a=nn,l=nn,c,u=mo,h=1){if(u!==mo&&u!==Co)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ia=class extends $t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var La=class i extends ot{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new L,u=new Le;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ve(o,3)),this.setAttribute("normal",new Ve(a,3)),this.setAttribute("uv",new Ve(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ls=class i extends ot{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],g=0,v=[],m=n/2,p=0;x(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Ve(h,3)),this.setAttribute("normal",new Ve(d,3)),this.setAttribute("uv",new Ve(f,2));function x(){let y=new L,A=new L,S=0,w=(t-e)/n;for(let R=0;R<=r;R++){let M=[],b=R/r,C=b*(t-e)+e;for(let D=0;D<=s;D++){let U=D/s,B=U*l+a,V=Math.sin(B),F=Math.cos(B);A.x=C*V,A.y=-b*n+m,A.z=C*F,h.push(A.x,A.y,A.z),y.set(V,w,F).normalize(),d.push(y.x,y.y,y.z),f.push(U,1-b),M.push(g++)}v.push(M)}for(let R=0;R<s;R++)for(let M=0;M<r;M++){let b=v[M][R],C=v[M+1][R],D=v[M+1][R+1],U=v[M][R+1];(e>0||M!==0)&&(u.push(b,C,U),S+=3),(t>0||M!==r-1)&&(u.push(C,D,U),S+=3)}c.addGroup(p,S,0),p+=S}function _(y){let A=g,S=new Le,w=new L,R=0,M=y===!0?e:t,b=y===!0?1:-1;for(let D=1;D<=s;D++)h.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),g++;let C=g;for(let D=0;D<=s;D++){let B=D/s*l+a,V=Math.cos(B),F=Math.sin(B);w.x=M*F,w.y=m*b,w.z=M*V,h.push(w.x,w.y,w.z),d.push(0,b,0),S.x=V*.5+.5,S.y=F*.5*b+.5,f.push(S.x,S.y),g++}for(let D=0;D<s;D++){let U=A+D,B=C+D;y===!0?u.push(B,B+1,U):u.push(B+1,B,U),R+=3}c.addGroup(p,R,y===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Da=class i extends ot{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new Ve(r,3)),this.setAttribute("normal",new Ve(r.slice(),3)),this.setAttribute("uv",new Ve(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let _=new L,y=new L,A=new L;for(let S=0;S<t.length;S+=3)f(t[S+0],_),f(t[S+1],y),f(t[S+2],A),l(_,y,A,x)}function l(x,_,y,A){let S=A+1,w=[];for(let R=0;R<=S;R++){w[R]=[];let M=x.clone().lerp(y,R/S),b=_.clone().lerp(y,R/S),C=S-R;for(let D=0;D<=C;D++)D===0&&R===S?w[R][D]=M:w[R][D]=M.clone().lerp(b,D/C)}for(let R=0;R<S;R++)for(let M=0;M<2*(S-R)-1;M++){let b=Math.floor(M/2);M%2===0?(d(w[R][b+1]),d(w[R+1][b]),d(w[R][b])):(d(w[R][b+1]),d(w[R+1][b+1]),d(w[R+1][b]))}}function c(x){let _=new L;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(x),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function u(){let x=new L;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];let y=m(x)/2/Math.PI+.5,A=p(x)/Math.PI+.5;o.push(y,1-A)}g(),h()}function h(){for(let x=0;x<o.length;x+=6){let _=o[x+0],y=o[x+2],A=o[x+4],S=Math.max(_,y,A),w=Math.min(_,y,A);S>.9&&w<.1&&(_<.2&&(o[x+0]+=1),y<.2&&(o[x+2]+=1),A<.2&&(o[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,_){let y=x*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function g(){let x=new L,_=new L,y=new L,A=new L,S=new Le,w=new Le,R=new Le;for(let M=0,b=0;M<r.length;M+=9,b+=6){x.set(r[M+0],r[M+1],r[M+2]),_.set(r[M+3],r[M+4],r[M+5]),y.set(r[M+6],r[M+7],r[M+8]),S.set(o[b+0],o[b+1]),w.set(o[b+2],o[b+3]),R.set(o[b+4],o[b+5]),A.copy(x).add(_).add(y).divideScalar(3);let C=m(A);v(S,b+0,x,C),v(w,b+2,_,C),v(R,b+4,y,C)}}function v(x,_,y,A){A<0&&x.x===1&&(o[_]=x.x-1),y.x===0&&y.z===0&&(o[_]=A/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Na=class i extends Da{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ul=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Le:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],o=[],a=new L,l=new Pe;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ze(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ze(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function xd(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var $c=new L,Fu=new xd,Ou=new xd,Bu=new xd,mr=class extends ul{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:($c.subVectors(s[0],s[1]).add(s[0]),c=$c);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:($c.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=$c),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Fu.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,g,v,m),Ou.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,g,v,m),Bu.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(Fu.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Ou.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Bu.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Fu.calc(l),Ou.calc(l),Bu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Ua=class i extends Da{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ot=class i extends ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,f=[],g=[],v=[],m=[];for(let p=0;p<u;p++){let x=p*d-o;for(let _=0;_<c;_++){let y=_*h-r;g.push(y,-x,0),v.push(0,0,1),m.push(_/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){let _=x+c*p,y=x+c*(p+1),A=x+1+c*(p+1),S=x+1+c*p;f.push(_,y,S),f.push(y,A,S)}this.setIndex(f),this.setAttribute("position",new Ve(g,3)),this.setAttribute("normal",new Ve(v,3)),this.setAttribute("uv",new Ve(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ht=class i extends ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new L,d=new L,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let x=[],_=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let A=0;A<=t;A++){let S=A/t;h.x=-e*Math.cos(s+S*r)*Math.sin(o+_*a),h.y=e*Math.cos(o+_*a),h.z=e*Math.sin(s+S*r)*Math.sin(o+_*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),m.push(S+y,1-_),x.push(c++)}u.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let _=u[p][x+1],y=u[p][x],A=u[p+1][x],S=u[p+1][x+1];(p!==0||o>0)&&f.push(_,y,S),(p!==n-1||l<Math.PI)&&f.push(y,A,S)}this.setIndex(f),this.setAttribute("position",new Ve(g,3)),this.setAttribute("normal",new Ve(v,3)),this.setAttribute("uv",new Ve(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var gr=class i extends ot{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new L,h=new L,d=new L;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let v=g/s*r,m=f/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(v),h.y=(e+t*Math.cos(m))*Math.sin(v),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,x=(s+1)*f+g;o.push(v,m,x),o.push(m,p,x)}this.setIndex(o),this.setAttribute("position",new Ve(a,3)),this.setAttribute("normal",new Ve(l,3)),this.setAttribute("uv",new Ve(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ni=class extends Qt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uh,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},En=class extends Ni{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},hs=class extends Qt{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new pe(16777215),this.specular=new pe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uh,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=Rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var dl=class extends Qt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=km,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fl=class extends Qt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Qc(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function nx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ix(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function im(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function Qm(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var us=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},pl=class extends us{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gu,endingEnd:Gu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Wu:r=e,a=2*t-n;break;case Xu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wu:o=e,l=2*n-t;break;case Xu:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,x=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,_=(-1-f)*m+(1.5+f)*v+.5*g,y=f*m-f*v;for(let A=0;A!==a;++A)r[A]=p*o[u+A]+x*o[c+A]+_*o[l+A]+y*o[h+A];return r}},ml=class extends us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},gl=class extends us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Rn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qc(t,this.TimeBufferType),this.values=Qc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Qc(e.times,Array),values:Qc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case lr:t=this.InterpolantFactoryMethodDiscrete;break;case hr:t=this.InterpolantFactoryMethodLinear;break;case el:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lr;case this.InterpolantFactoryMethodLinear:return hr;case this.InterpolantFactoryMethodSmooth:return el}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&nx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===el,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){let v=t[h+g];if(v!==t[d+g]||v!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=hr;var ds=class extends Rn{constructor(e,t,n){super(e,t,n)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=lr;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};Fa.prototype.ValueTypeName="color";var Ui=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};Ui.prototype.ValueTypeName="number";var vl=class extends us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)wn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Fi=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new vl(this.times,this.values,this.getValueSize(),e)}};Fi.prototype.ValueTypeName="quaternion";Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends Rn{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=lr;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};Oi.prototype.ValueTypeName="vector";var Oa=class{constructor(e="",t=-1,n=[],s=Bm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=xi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(rx(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Rn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=ix(l);l=im(l,1,u),c=im(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ui(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,f,g,v){if(f.length!==0){let m=[],p=[];Qm(f,m,p,g),m.length!==0&&v.push(new h(d,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let v=0;v<d[g].morphTargets.length;v++)f[d[g].morphTargets[v]]=-1;for(let v in f){let m=[],p=[];for(let x=0;x!==d[g].morphTargets.length;++x){let _=d[g];m.push(_.time),p.push(_.morphTarget===v?1:0)}s.push(new Ui(".morphTargetInfluence["+v+"]",m,p))}l=f.length*o}else{let f=".bones["+t[h].name+"]";n(Oi,f+".position",d,"pos",s),n(Fi,f+".quaternion",d,"rot",s),n(Oi,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function sx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ui;case"vector":case"vector2":case"vector3":case"vector4":return Oi;case"color":return Fa;case"quaternion":return Fi;case"bool":case"boolean":return ds;case"string":return fs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function rx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=sx(i.type);if(i.times===void 0){let t=[],n=[];Qm(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Di={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},xl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},eg=new xl,Bi=class{constructor(e){this.manager=e!==void 0?e:eg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Bi.DEFAULT_MATERIAL_NAME="__DEFAULT";var is={},Zu=class extends Error{constructor(e,t){super(e),this.response=t}},To=class extends Bi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Di.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(is[e]!==void 0){is[e].push({onLoad:t,onProgress:n,onError:s});return}is[e]=[],is[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=is[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,v=0,m=new ReadableStream({start(p){x();function x(){h.read().then(({done:_,value:y})=>{if(_)p.close();else{v+=y.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:f});for(let S=0,w=u.length;S<w;S++){let R=u[S];R.onProgress&&R.onProgress(A)}p.enqueue(y),x()}},_=>{p.error(_)})}}});return new Response(m)}else throw new Zu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Di.add(`file:${e}`,c);let u=is[e];delete is[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=is[e];if(u===void 0)throw this.manager.itemError(e),c;delete is[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var uo=new WeakMap,_l=class extends Bi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Di.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=uo.get(o);h===void 0&&(h=[],uo.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=go("img");function l(){u(),t&&t(this);let h=uo.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}uo.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),Di.remove(`image:${e}`);let d=uo.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(h)}uo.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Di.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Ba=class extends Bi{constructor(e){super(e)}load(e,t,n,s){let r=new $t,o=new _l(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},vr=class extends pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Vn=class extends vr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ku=new Pe,sm=new L,rm=new L,ka=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=yi,this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bo,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;sm.setFromMatrixPosition(e.matrixWorld),t.position.copy(sm),rm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rm),t.updateMatrixWorld(),ku.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ku,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ku)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ku=class extends ka{constructor(){super(new lt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ur*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},xr=class extends vr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ku}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},om=new Pe,pa=new L,zu=new L,Ju=class extends ka{constructor(){super(new lt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Le(4,2),this._viewportCount=6,this._viewports=[new Qe(2,1,1,1),new Qe(0,1,1,1),new Qe(3,1,1,1),new Qe(1,1,1,1),new Qe(3,0,1,1),new Qe(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),pa.setFromMatrixPosition(e.matrixWorld),n.position.copy(pa),zu.copy(n.position),zu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(zu),n.updateMatrixWorld(),s.makeTranslation(-pa.x,-pa.y,-pa.z),om.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(om,n.coordinateSystem,n.reversedDepth)}},ki=class extends vr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ju}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ps=class extends Ta{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ju=class extends ka{constructor(){super(new ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gt=class extends vr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.shadow=new ju}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ms=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},za=class extends ot{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Vu=new WeakMap,Va=class extends Bi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Di.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(Vu.has(o)===!0)s&&s(Vu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Di.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Vu.set(l,c),Di.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Di.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var yl=class extends lt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var _d="\\[\\]\\.:\\/",ox=new RegExp("["+_d+"]","g"),yd="[^"+_d+"]",ax="[^"+_d.replace("\\.","")+"]",cx=/((?:WC+[\/:])*)/.source.replace("WC",yd),lx=/(WCOD+)?/.source.replace("WCOD",ax),hx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yd),ux=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yd),dx=new RegExp("^"+cx+lx+hx+ux+"$"),fx=["material","materials","bones","map"],$u=class{constructor(e,t,n){let s=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ox,"")}static parseTrackName(e){let t=dx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);fx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=$u;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var AS=new Float32Array(1);function Md(i,e,t,n){let s=px(n);switch(t){case ad:return i*e;case br:return i*e/s.components*s.byteLength;case Nl:return i*e/s.components*s.byteLength;case ld:return i*e*2/s.components*s.byteLength;case Ul:return i*e*2/s.components*s.byteLength;case cd:return i*e*3/s.components*s.byteLength;case Yt:return i*e*4/s.components*s.byteLength;case Fl:return i*e*4/s.components*s.byteLength;case Wa:case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qa:case Ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bl:case zl:return Math.max(i,16)*Math.max(e,8)/4;case Ol:case kl:return Math.max(i,8)*Math.max(e,8)/2;case Vl:case Hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ql:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Kl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case jl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case $l:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case eh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case th:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case nh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ih:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case sh:case rh:case oh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ah:case ch:return Math.ceil(i/4)*Math.ceil(e/4)*8;case lh:case hh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function px(i){switch(i){case yi:case id:return{byteLength:1,components:1};case Eo:case sd:case _n:return{byteLength:2,components:1};case Ll:case Dl:return{byteLength:2,components:4};case Mi:case Il:case ri:return{byteLength:4,components:1};case rd:case od:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Tg(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function gx(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],v=h[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,h[d]=v)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let v=h[f];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var vx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xx=`#ifdef USE_ALPHAHASH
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
#endif`,_x=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sx=`#ifdef USE_AOMAP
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
#endif`,Tx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wx=`#ifdef USE_BATCHING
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
#endif`,Ax=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ex=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Px=`#ifdef USE_IRIDESCENCE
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
#endif`,Ix=`#ifdef USE_BUMPMAP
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
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ox=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,zx=`#define PI 3.141592653589793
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
} // validated`,Vx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hx=`vec3 transformedNormal = objectNormal;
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
#endif`,Gx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kx=`#ifdef USE_ENVMAP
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
#endif`,Jx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jx=`#ifdef USE_ENVMAP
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
#endif`,$x=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qx=`#ifdef USE_ENVMAP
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
#endif`,e1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,t1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,n1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,i1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,s1=`#ifdef USE_GRADIENTMAP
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
}`,r1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,o1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,a1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,c1=`uniform bool receiveShadow;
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
#endif`,l1=`#ifdef USE_ENVMAP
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
#endif`,h1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,u1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,f1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,p1=`PhysicalMaterial material;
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
#endif`,m1=`struct PhysicalMaterial {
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
}`,g1=`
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
#endif`,v1=`#if defined( RE_IndirectDiffuse )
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
#endif`,x1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,y1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,T1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,w1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,A1=`#if defined( USE_POINTS_UV )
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
#endif`,E1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,R1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,P1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,I1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L1=`#ifdef USE_MORPHTARGETS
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
#endif`,D1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,U1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,F1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,k1=`#ifdef USE_NORMALMAP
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
#endif`,z1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,H1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,W1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,X1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,q1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,J1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,j1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,t_=`float getShadowMask() {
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
}`,n_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i_=`#ifdef USE_SKINNING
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
#endif`,s_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r_=`#ifdef USE_SKINNING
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
#endif`,o_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,a_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,c_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,l_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,h_=`#ifdef USE_TRANSMISSION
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
#endif`,u_=`#ifdef USE_TRANSMISSION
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
#endif`,d_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,g_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,v_=`uniform sampler2D t2D;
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
}`,x_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,__=`#ifdef ENVMAP_TYPE_CUBE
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
}`,y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b_=`#include <common>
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
}`,S_=`#if DEPTH_PACKING == 3200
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
}`,T_=`#define DISTANCE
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
}`,w_=`#define DISTANCE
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
}`,A_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,E_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R_=`uniform float scale;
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
}`,C_=`uniform vec3 diffuse;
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
}`,P_=`#include <common>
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
}`,I_=`uniform vec3 diffuse;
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
}`,L_=`#define LAMBERT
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
}`,D_=`#define LAMBERT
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
}`,N_=`#define MATCAP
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
}`,U_=`#define MATCAP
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
}`,F_=`#define NORMAL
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
}`,O_=`#define NORMAL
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
}`,B_=`#define PHONG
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
}`,k_=`#define PHONG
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
}`,z_=`#define STANDARD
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
}`,V_=`#define STANDARD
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
}`,H_=`#define TOON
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
}`,G_=`#define TOON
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
}`,W_=`uniform float size;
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
}`,X_=`uniform vec3 diffuse;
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
}`,q_=`#include <common>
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
}`,Y_=`uniform vec3 color;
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
}`,Z_=`uniform float rotation;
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
}`,K_=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:vx,alphahash_pars_fragment:xx,alphamap_fragment:_x,alphamap_pars_fragment:yx,alphatest_fragment:Mx,alphatest_pars_fragment:bx,aomap_fragment:Sx,aomap_pars_fragment:Tx,batching_pars_vertex:wx,batching_vertex:Ax,begin_vertex:Ex,beginnormal_vertex:Rx,bsdfs:Cx,iridescence_fragment:Px,bumpmap_pars_fragment:Ix,clipping_planes_fragment:Lx,clipping_planes_pars_fragment:Dx,clipping_planes_pars_vertex:Nx,clipping_planes_vertex:Ux,color_fragment:Fx,color_pars_fragment:Ox,color_pars_vertex:Bx,color_vertex:kx,common:zx,cube_uv_reflection_fragment:Vx,defaultnormal_vertex:Hx,displacementmap_pars_vertex:Gx,displacementmap_vertex:Wx,emissivemap_fragment:Xx,emissivemap_pars_fragment:qx,colorspace_fragment:Yx,colorspace_pars_fragment:Zx,envmap_fragment:Kx,envmap_common_pars_fragment:Jx,envmap_pars_fragment:jx,envmap_pars_vertex:$x,envmap_physical_pars_fragment:l1,envmap_vertex:Qx,fog_vertex:e1,fog_pars_vertex:t1,fog_fragment:n1,fog_pars_fragment:i1,gradientmap_pars_fragment:s1,lightmap_pars_fragment:r1,lights_lambert_fragment:o1,lights_lambert_pars_fragment:a1,lights_pars_begin:c1,lights_toon_fragment:h1,lights_toon_pars_fragment:u1,lights_phong_fragment:d1,lights_phong_pars_fragment:f1,lights_physical_fragment:p1,lights_physical_pars_fragment:m1,lights_fragment_begin:g1,lights_fragment_maps:v1,lights_fragment_end:x1,logdepthbuf_fragment:_1,logdepthbuf_pars_fragment:y1,logdepthbuf_pars_vertex:M1,logdepthbuf_vertex:b1,map_fragment:S1,map_pars_fragment:T1,map_particle_fragment:w1,map_particle_pars_fragment:A1,metalnessmap_fragment:E1,metalnessmap_pars_fragment:R1,morphinstance_vertex:C1,morphcolor_vertex:P1,morphnormal_vertex:I1,morphtarget_pars_vertex:L1,morphtarget_vertex:D1,normal_fragment_begin:N1,normal_fragment_maps:U1,normal_pars_fragment:F1,normal_pars_vertex:O1,normal_vertex:B1,normalmap_pars_fragment:k1,clearcoat_normal_fragment_begin:z1,clearcoat_normal_fragment_maps:V1,clearcoat_pars_fragment:H1,iridescence_pars_fragment:G1,opaque_fragment:W1,packing:X1,premultiplied_alpha_fragment:q1,project_vertex:Y1,dithering_fragment:Z1,dithering_pars_fragment:K1,roughnessmap_fragment:J1,roughnessmap_pars_fragment:j1,shadowmap_pars_fragment:$1,shadowmap_pars_vertex:Q1,shadowmap_vertex:e_,shadowmask_pars_fragment:t_,skinbase_vertex:n_,skinning_pars_vertex:i_,skinning_vertex:s_,skinnormal_vertex:r_,specularmap_fragment:o_,specularmap_pars_fragment:a_,tonemapping_fragment:c_,tonemapping_pars_fragment:l_,transmission_fragment:h_,transmission_pars_fragment:u_,uv_pars_fragment:d_,uv_pars_vertex:f_,uv_vertex:p_,worldpos_vertex:m_,background_vert:g_,background_frag:v_,backgroundCube_vert:x_,backgroundCube_frag:__,cube_vert:y_,cube_frag:M_,depth_vert:b_,depth_frag:S_,distanceRGBA_vert:T_,distanceRGBA_frag:w_,equirect_vert:A_,equirect_frag:E_,linedashed_vert:R_,linedashed_frag:C_,meshbasic_vert:P_,meshbasic_frag:I_,meshlambert_vert:L_,meshlambert_frag:D_,meshmatcap_vert:N_,meshmatcap_frag:U_,meshnormal_vert:F_,meshnormal_frag:O_,meshphong_vert:B_,meshphong_frag:k_,meshphysical_vert:z_,meshphysical_frag:V_,meshtoon_vert:H_,meshtoon_frag:G_,points_vert:W_,points_frag:X_,shadow_vert:q_,shadow_frag:Y_,sprite_vert:Z_,sprite_frag:K_},he={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Vi={basic:{uniforms:dn([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:dn([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new pe(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:dn([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:dn([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:dn([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new pe(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:dn([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:dn([he.points,he.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:dn([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:dn([he.common,he.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:dn([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:dn([he.sprite,he.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:dn([he.common,he.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:dn([he.lights,he.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Vi.physical={uniforms:dn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var fh={r:0,b:0,g:0},Tr=new ni,J_=new Pe;function j_(i,e,t,n,s,r,o){let a=new pe(0),l=r===!0?0:1,c,u,h=null,d=0,f=null;function g(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function v(_){let y=!1,A=g(_);A===null?p(a,l):A&&A.isColor&&(p(A,1),y=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,y){let A=g(y);A&&(A.isCubeTexture||A.mapping===Ga)?(u===void 0&&(u=new Ge(new ii(1,1,1),new Je({name:"BackgroundCubeMaterial",uniforms:Sr(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Tr.copy(y.backgroundRotation),Tr.x*=-1,Tr.y*=-1,Tr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Tr.y*=-1,Tr.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(J_.makeRotationFromEuler(Tr)),u.material.toneMapped=it.getTransfer(A.colorSpace)!==ft,(h!==A||d!==A.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=A,d=A.version,f=i.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new Ge(new Ot(2,2),new Je({name:"BackgroundMaterial",uniforms:Sr(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=it.getTransfer(A.colorSpace)!==ft,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||d!==A.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=A,d=A.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,y){_.getRGB(fh,vd(i)),n.buffers.color.setClear(fh.r,fh.g,fh.b,y,o)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:v,addToRenderList:m,dispose:x}}function $_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(b,C,D,U,B){let V=!1,F=h(U,D,C);r!==F&&(r=F,c(r.object)),V=f(b,U,D,B),V&&g(b,U,D,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,y(b,C,D,U),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function h(b,C,D){let U=D.wireframe===!0,B=n[b.id];B===void 0&&(B={},n[b.id]=B);let V=B[C.id];V===void 0&&(V={},B[C.id]=V);let F=V[U];return F===void 0&&(F=d(l()),V[U]=F),F}function d(b){let C=[],D=[],U=[];for(let B=0;B<t;B++)C[B]=0,D[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:U,object:b,attributes:{},index:null}}function f(b,C,D,U){let B=r.attributes,V=C.attributes,F=0,Z=D.getAttributes();for(let H in Z)if(Z[H].location>=0){let ae=B[H],ge=V[H];if(ge===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(ge=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(ge=b.instanceColor)),ae===void 0||ae.attribute!==ge||ge&&ae.data!==ge.data)return!0;F++}return r.attributesNum!==F||r.index!==U}function g(b,C,D,U){let B={},V=C.attributes,F=0,Z=D.getAttributes();for(let H in Z)if(Z[H].location>=0){let ae=V[H];ae===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(ae=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(ae=b.instanceColor));let ge={};ge.attribute=ae,ae&&ae.data&&(ge.data=ae.data),B[H]=ge,F++}r.attributes=B,r.attributesNum=F,r.index=U}function v(){let b=r.newAttributes;for(let C=0,D=b.length;C<D;C++)b[C]=0}function m(b){p(b,0)}function p(b,C){let D=r.newAttributes,U=r.enabledAttributes,B=r.attributeDivisors;D[b]=1,U[b]===0&&(i.enableVertexAttribArray(b),U[b]=1),B[b]!==C&&(i.vertexAttribDivisor(b,C),B[b]=C)}function x(){let b=r.newAttributes,C=r.enabledAttributes;for(let D=0,U=C.length;D<U;D++)C[D]!==b[D]&&(i.disableVertexAttribArray(D),C[D]=0)}function _(b,C,D,U,B,V,F){F===!0?i.vertexAttribIPointer(b,C,D,B,V):i.vertexAttribPointer(b,C,D,U,B,V)}function y(b,C,D,U){v();let B=U.attributes,V=D.getAttributes(),F=C.defaultAttributeValues;for(let Z in V){let H=V[Z];if(H.location>=0){let ee=B[Z];if(ee===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(ee=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(ee=b.instanceColor)),ee!==void 0){let ae=ee.normalized,ge=ee.itemSize,Be=e.get(ee);if(Be===void 0)continue;let rt=Be.buffer,at=Be.type,je=Be.bytesPerElement,Y=at===i.INT||at===i.UNSIGNED_INT||ee.gpuType===Il;if(ee.isInterleavedBufferAttribute){let J=ee.data,re=J.stride,Ue=ee.offset;if(J.isInstancedInterleavedBuffer){for(let Ee=0;Ee<H.locationSize;Ee++)p(H.location+Ee,J.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Ee=0;Ee<H.locationSize;Ee++)m(H.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let Ee=0;Ee<H.locationSize;Ee++)_(H.location+Ee,ge/H.locationSize,at,ae,re*je,(Ue+ge/H.locationSize*Ee)*je,Y)}else{if(ee.isInstancedBufferAttribute){for(let J=0;J<H.locationSize;J++)p(H.location+J,ee.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let J=0;J<H.locationSize;J++)m(H.location+J);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let J=0;J<H.locationSize;J++)_(H.location+J,ge/H.locationSize,at,ae,ge*je,ge/H.locationSize*J*je,Y)}}else if(F!==void 0){let ae=F[Z];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(H.location,ae);break;case 3:i.vertexAttrib3fv(H.location,ae);break;case 4:i.vertexAttrib4fv(H.location,ae);break;default:i.vertexAttrib1fv(H.location,ae)}}}}x()}function A(){R();for(let b in n){let C=n[b];for(let D in C){let U=C[D];for(let B in U)u(U[B].object),delete U[B];delete C[D]}delete n[b]}}function S(b){if(n[b.id]===void 0)return;let C=n[b.id];for(let D in C){let U=C[D];for(let B in U)u(U[B].object),delete U[B];delete C[D]}delete n[b.id]}function w(b){for(let C in n){let D=n[C];if(D[b.id]===void 0)continue;let U=D[b.id];for(let B in U)u(U[B].object),delete U[B];delete D[b.id]}}function R(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function Q_(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,n,1)}function l(c,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*d[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function ey(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Yt&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let R=w===_n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==yi&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==ri&&!R)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:A,maxSamples:S}}function ty(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ti,a=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let x=r?0:n,_=x*4,y=p.clippingState||null;l.value=y,y=u(g,d,_,f);for(let A=0;A!==_;++A)y[A]=t[A];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=f+v*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,y=f;_!==v;++_,y+=4)o.copy(h[_]).applyMatrix4(x,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function ny(i){let e=new WeakMap;function t(o,a){return a===wo?o.mapping=_r:a===Cl&&(o.mapping=yr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===wo||a===Cl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new cl(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Lo=4,tg=[.125,.215,.35,.446,.526,.582],Er=20,bd=new ps,ng=new pe,Sd=null,Td=0,wd=0,Ad=!1,Ar=(1+Math.sqrt(5))/2,Io=1/Ar,ig=[new L(-Ar,Io,0),new L(Ar,Io,0),new L(-Io,0,Ar),new L(Io,0,Ar),new L(0,Ar,-Io),new L(0,Ar,Io),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],iy=new L,No=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=iy}=r;Sd=this._renderer.getRenderTarget(),Td=this._renderer.getActiveCubeFace(),wd=this._renderer.getActiveMipmapLevel(),Ad=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=og(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Sd,Td,wd),this._renderer.xr.enabled=Ad,e.scissorTest=!1,ph(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===_r||e.mapping===yr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Sd=this._renderer.getRenderTarget(),Td=this._renderer.getActiveCubeFace(),wd=this._renderer.getActiveMipmapLevel(),Ad=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Tt,minFilter:Tt,generateMipmaps:!1,type:_n,format:Yt,colorSpace:sn,depthBuffer:!1},s=sg(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sg(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sy(r)),this._blurMaterial=ry(r,e,t)}return s}_compileMaterial(e){let t=new Ge(this._lodPlanes[0],e);this._renderer.compile(t,bd)}_sceneToCubeUV(e,t,n,s,r){let l=new lt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(ng),h.toneMapping=vs,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let v=new Vt({name:"PMREM.Background",side:Bt,depthWrite:!1,depthTest:!1}),m=new Ge(new ii,v),p=!1,x=e.background;x?x.isColor&&(v.color.copy(x),e.background=null,p=!0):(v.color.copy(ng),p=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[_],r.y,r.z)):y===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[_]));let A=this._cubeSize;ph(s,y*A,_>2?A:0,A,A),h.setRenderTarget(s),p&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===_r||e.mapping===yr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=og()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rg());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ge(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;ph(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,bd)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ig[(s-r-1)%ig.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ge(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Er-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):Er;m>Er&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Er}`);let p=[],x=0;for(let w=0;w<Er;++w){let R=w/v,M=Math.exp(-R*R/2);p.push(M),w===0?x+=M:w<m&&(x+=2*M)}for(let w=0;w<p.length;w++)p[w]=p[w]/x;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;let y=this._sizeLods[s],A=3*y*(s>_-Lo?s-_+Lo:0),S=4*(this._cubeSize-y);ph(t,A,S,3*y,2*y),l.setRenderTarget(t),l.render(h,bd)}};function sy(i){let e=[],t=[],n=[],s=i,r=i-Lo+1+tg.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Lo?l=tg[o-i+Lo-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,v=3,m=2,p=1,x=new Float32Array(v*g*f),_=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let S=0;S<f;S++){let w=S%3*2/3-1,R=S>2?0:-1,M=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];x.set(M,v*g*S),_.set(d,m*g*S);let b=[S,S,S,S,S,S];y.set(b,p*g*S)}let A=new ot;A.setAttribute("position",new Rt(x,v)),A.setAttribute("uv",new Rt(_,m)),A.setAttribute("faceIndex",new Rt(y,p)),e.push(A),s>Lo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function sg(i,e,t){let n=new rn(i,e,t);return n.texture.mapping=Ga,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ph(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function ry(i,e,t){let n=new Float32Array(Er),s=new L(0,1,0);return new Je({name:"SphericalGaussianBlur",defines:{n:Er,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Fd(),fragmentShader:`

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
		`,blending:gs,depthTest:!1,depthWrite:!1})}function rg(){return new Je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fd(),fragmentShader:`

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
		`,blending:gs,depthTest:!1,depthWrite:!1})}function og(){return new Je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gs,depthTest:!1,depthWrite:!1})}function Fd(){return`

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
	`}function oy(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===wo||l===Cl,u=l===_r||l===yr;if(c||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new No(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new No(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function ay(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&vo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function cy(i,e,t,n){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(h){let d=[],f=h.index,g=h.attributes.position,v=0;if(f!==null){let x=f.array;v=f.version;for(let _=0,y=x.length;_<y;_+=3){let A=x[_+0],S=x[_+1],w=x[_+2];d.push(A,S,S,w,w,A)}}else if(g!==void 0){let x=g.array;v=g.version;for(let _=0,y=x.length/3-1;_<y;_+=3){let A=_+0,S=_+1,w=_+2;d.push(A,S,S,w,w,A)}}else return;let m=new(gd(d)?Sa:ba)(d,1);m.version=v;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function ly(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function h(d,f,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,g);let p=0;for(let x=0;x<g;x++)p+=f[x]*v[x];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function hy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function uy(i,e,t){let n=new WeakMap,s=new Qe;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let M=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let y=a.attributes.position.count*_,A=1;y>e.maxTextureSize&&(A=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*A*4*h),w=new _a(S,y,A,h);w.type=ri,w.needsUpdate=!0;let R=_*4;for(let b=0;b<h;b++){let C=m[b],D=p[b],U=x[b],B=y*A*4*b;for(let V=0;V<C.count;V++){let F=V*R;f===!0&&(s.fromBufferAttribute(C,V),S[B+F+0]=s.x,S[B+F+1]=s.y,S[B+F+2]=s.z,S[B+F+3]=0),g===!0&&(s.fromBufferAttribute(D,V),S[B+F+4]=s.x,S[B+F+5]=s.y,S[B+F+6]=s.z,S[B+F+7]=0),v===!0&&(s.fromBufferAttribute(U,V),S[B+F+8]=s.x,S[B+F+9]=s.y,S[B+F+10]=s.z,S[B+F+11]=U.itemSize===4?s.w:1)}}d={count:h,texture:w,size:new Le(y,A)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function dy(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var wg=new $t,ag=new Os(1,1),Ag=new _a,Eg=new ol,Rg=new wa,cg=[],lg=[],hg=new Float32Array(16),ug=new Float32Array(9),dg=new Float32Array(4);function Uo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=cg[s];if(r===void 0&&(r=new Float32Array(s),cg[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function vh(i,e){let t=lg[e];t===void 0&&(t=new Int32Array(e),lg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function fy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2fv(this.addr,e),Kt(t,e)}}function my(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;i.uniform3fv(this.addr,e),Kt(t,e)}}function gy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4fv(this.addr,e),Kt(t,e)}}function vy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(Zt(t,n))return;dg.set(n),i.uniformMatrix2fv(this.addr,!1,dg),Kt(t,n)}}function xy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(Zt(t,n))return;ug.set(n),i.uniformMatrix3fv(this.addr,!1,ug),Kt(t,n)}}function _y(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(Zt(t,n))return;hg.set(n),i.uniformMatrix4fv(this.addr,!1,hg),Kt(t,n)}}function yy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function My(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2iv(this.addr,e),Kt(t,e)}}function by(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3iv(this.addr,e),Kt(t,e)}}function Sy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4iv(this.addr,e),Kt(t,e)}}function Ty(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function wy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2uiv(this.addr,e),Kt(t,e)}}function Ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3uiv(this.addr,e),Kt(t,e)}}function Ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4uiv(this.addr,e),Kt(t,e)}}function Ry(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ag.compareFunction=ud,r=ag):r=wg,t.setTexture2D(e||r,s)}function Cy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Eg,s)}function Py(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Rg,s)}function Iy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ag,s)}function Ly(i){switch(i){case 5126:return fy;case 35664:return py;case 35665:return my;case 35666:return gy;case 35674:return vy;case 35675:return xy;case 35676:return _y;case 5124:case 35670:return yy;case 35667:case 35671:return My;case 35668:case 35672:return by;case 35669:case 35673:return Sy;case 5125:return Ty;case 36294:return wy;case 36295:return Ay;case 36296:return Ey;case 35678:case 36198:case 36298:case 36306:case 35682:return Ry;case 35679:case 36299:case 36307:return Cy;case 35680:case 36300:case 36308:case 36293:return Py;case 36289:case 36303:case 36311:case 36292:return Iy}}function Dy(i,e){i.uniform1fv(this.addr,e)}function Ny(i,e){let t=Uo(e,this.size,2);i.uniform2fv(this.addr,t)}function Uy(i,e){let t=Uo(e,this.size,3);i.uniform3fv(this.addr,t)}function Fy(i,e){let t=Uo(e,this.size,4);i.uniform4fv(this.addr,t)}function Oy(i,e){let t=Uo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function By(i,e){let t=Uo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ky(i,e){let t=Uo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function zy(i,e){i.uniform1iv(this.addr,e)}function Vy(i,e){i.uniform2iv(this.addr,e)}function Hy(i,e){i.uniform3iv(this.addr,e)}function Gy(i,e){i.uniform4iv(this.addr,e)}function Wy(i,e){i.uniform1uiv(this.addr,e)}function Xy(i,e){i.uniform2uiv(this.addr,e)}function qy(i,e){i.uniform3uiv(this.addr,e)}function Yy(i,e){i.uniform4uiv(this.addr,e)}function Zy(i,e,t){let n=this.cache,s=e.length,r=vh(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||wg,r[o])}function Ky(i,e,t){let n=this.cache,s=e.length,r=vh(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Eg,r[o])}function Jy(i,e,t){let n=this.cache,s=e.length,r=vh(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Rg,r[o])}function jy(i,e,t){let n=this.cache,s=e.length,r=vh(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Ag,r[o])}function $y(i){switch(i){case 5126:return Dy;case 35664:return Ny;case 35665:return Uy;case 35666:return Fy;case 35674:return Oy;case 35675:return By;case 35676:return ky;case 5124:case 35670:return zy;case 35667:case 35671:return Vy;case 35668:case 35672:return Hy;case 35669:case 35673:return Gy;case 5125:return Wy;case 36294:return Xy;case 36295:return qy;case 36296:return Yy;case 35678:case 36198:case 36298:case 36306:case 35682:return Zy;case 35679:case 36299:case 36307:return Ky;case 35680:case 36300:case 36308:case 36293:return Jy;case 36289:case 36303:case 36311:case 36292:return jy}}var Rd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ly(t.type)}},Cd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$y(t.type)}},Pd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Ed=/(\w+)(\])?(\[|\.)?/g;function fg(i,e){i.seq.push(e),i.map[e.id]=e}function Qy(i,e,t){let n=i.name,s=n.length;for(Ed.lastIndex=0;;){let r=Ed.exec(n),o=Ed.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){fg(t,c===void 0?new Rd(a,i,e):new Cd(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Pd(a),fg(t,h)),t=h}}}var Do=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Qy(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function pg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var eM=37297,tM=0;function nM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var mg=new Xe;function iM(i){it._getMatrix(mg,it.workingColorSpace,i);let e=`mat3( ${mg.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case va:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function gg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+nM(i.getShaderSource(e),a)}else return r}function sM(i,e){let t=iM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function rM(i,e){let t;switch(e){case Pm:t="Linear";break;case Im:t="Reinhard";break;case Lm:t="Cineon";break;case Dm:t="ACESFilmic";break;case Um:t="AgX";break;case Fm:t="Neutral";break;case Nm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var mh=new L;function oM(){it.getLuminanceCoefficients(mh);let i=mh.x.toFixed(4),e=mh.y.toFixed(4),t=mh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function aM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ka).join(`
`)}function cM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function lM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ka(i){return i!==""}function vg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var hM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Id(i){return i.replace(hM,dM)}var uM=new Map;function dM(i,e){let t=qe[e];if(t===void 0){let n=uM.get(e);if(n!==void 0)t=qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Id(t)}var fM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _g(i){return i.replace(fM,pM)}function pM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function mM(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ha?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===lm?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===zi&&(e="SHADOWMAP_TYPE_VSM"),e}function gM(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case _r:case yr:e="ENVMAP_TYPE_CUBE";break;case Ga:e="ENVMAP_TYPE_CUBE_UV";break}return e}function vM(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case yr:e="ENVMAP_MODE_REFRACTION";break}return e}function xM(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Rl:e="ENVMAP_BLENDING_MULTIPLY";break;case Rm:e="ENVMAP_BLENDING_MIX";break;case Cm:e="ENVMAP_BLENDING_ADD";break}return e}function _M(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function yM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=mM(t),c=gM(t),u=vM(t),h=xM(t),d=_M(t),f=aM(t),g=cM(r),v=s.createProgram(),m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ka).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ka).join(`
`),p.length>0&&(p+=`
`)):(m=[yg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ka).join(`
`),p=[yg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vs?"#define TONE_MAPPING":"",t.toneMapping!==vs?qe.tonemapping_pars_fragment:"",t.toneMapping!==vs?rM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,sM("linearToOutputTexel",t.outputColorSpace),oM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ka).join(`
`)),o=Id(o),o=vg(o,t),o=xg(o,t),a=Id(a),a=vg(a,t),a=xg(a,t),o=_g(o),a=_g(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===fd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=x+m+o,y=x+p+a,A=pg(s,s.VERTEX_SHADER,_),S=pg(s,s.FRAGMENT_SHADER,y);s.attachShader(v,A),s.attachShader(v,S),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function w(C){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(v)||"",U=s.getShaderInfoLog(A)||"",B=s.getShaderInfoLog(S)||"",V=D.trim(),F=U.trim(),Z=B.trim(),H=!0,ee=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,A,S);else{let ae=gg(s,A,"vertex"),ge=gg(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+V+`
`+ae+`
`+ge)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(F===""||Z==="")&&(ee=!1);ee&&(C.diagnostics={runnable:H,programLog:V,vertexShader:{log:F,prefix:m},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(A),s.deleteShader(S),R=new Do(s,v),M=lM(s,v)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,eM)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tM++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=S,this}var MM=0,Ld=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Dd(e),t.set(e,n)),n}},Dd=class{constructor(e){this.id=MM++,this.code=e,this.usedTimes=0}};function bM(i,e,t,n,s,r,o){let a=new ya,l=new Ld,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,b,C,D,U){let B=D.fog,V=U.geometry,F=M.isMeshStandardMaterial?D.environment:null,Z=(M.isMeshStandardMaterial?t:e).get(M.envMap||F),H=Z&&Z.mapping===Ga?Z.image.height:null,ee=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let ae=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ge=ae!==void 0?ae.length:0,Be=0;V.morphAttributes.position!==void 0&&(Be=1),V.morphAttributes.normal!==void 0&&(Be=2),V.morphAttributes.color!==void 0&&(Be=3);let rt,at,je,Y;if(ee){let ht=Vi[ee];rt=ht.vertexShader,at=ht.fragmentShader}else rt=M.vertexShader,at=M.fragmentShader,l.update(M),je=l.getVertexShaderID(M),Y=l.getFragmentShaderID(M);let J=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),Ue=U.isInstancedMesh===!0,Ee=U.isBatchedMesh===!0,$=!!M.map,De=!!M.matcap,I=!!Z,Re=!!M.aoMap,_e=!!M.lightMap,Se=!!M.bumpMap,le=!!M.normalMap,$e=!!M.displacementMap,ve=!!M.emissiveMap,ze=!!M.metalnessMap,Pt=!!M.roughnessMap,st=M.anisotropy>0,P=M.clearcoat>0,T=M.dispersion>0,z=M.iridescence>0,q=M.sheen>0,Q=M.transmission>0,X=st&&!!M.anisotropyMap,Me=P&&!!M.clearcoatMap,oe=P&&!!M.clearcoatNormalMap,Te=P&&!!M.clearcoatRoughnessMap,Ae=z&&!!M.iridescenceMap,te=z&&!!M.iridescenceThicknessMap,fe=q&&!!M.sheenColorMap,Oe=q&&!!M.sheenRoughnessMap,Ce=!!M.specularMap,ue=!!M.specularColorMap,Ye=!!M.specularIntensityMap,N=Q&&!!M.transmissionMap,se=Q&&!!M.thicknessMap,ce=!!M.gradientMap,ye=!!M.alphaMap,ne=M.alphaTest>0,j=!!M.alphaHash,we=!!M.extensions,We=vs;M.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(We=i.toneMapping);let _t={shaderID:ee,shaderType:M.type,shaderName:M.name,vertexShader:rt,fragmentShader:at,defines:M.defines,customVertexShaderID:je,customFragmentShaderID:Y,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Ee,batchingColor:Ee&&U._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&U.instanceColor!==null,instancingMorph:Ue&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:sn,alphaToCoverage:!!M.alphaToCoverage,map:$,matcap:De,envMap:I,envMapMode:I&&Z.mapping,envMapCubeUVHeight:H,aoMap:Re,lightMap:_e,bumpMap:Se,normalMap:le,displacementMap:d&&$e,emissiveMap:ve,normalMapObjectSpace:le&&M.normalMapType===Vm,normalMapTangentSpace:le&&M.normalMapType===uh,metalnessMap:ze,roughnessMap:Pt,anisotropy:st,anisotropyMap:X,clearcoat:P,clearcoatMap:Me,clearcoatNormalMap:oe,clearcoatRoughnessMap:Te,dispersion:T,iridescence:z,iridescenceMap:Ae,iridescenceThicknessMap:te,sheen:q,sheenColorMap:fe,sheenRoughnessMap:Oe,specularMap:Ce,specularColorMap:ue,specularIntensityMap:Ye,transmission:Q,transmissionMap:N,thicknessMap:se,gradientMap:ce,opaque:M.transparent===!1&&M.blending===ar&&M.alphaToCoverage===!1,alphaMap:ye,alphaTest:ne,alphaHash:j,combine:M.combine,mapUv:$&&v(M.map.channel),aoMapUv:Re&&v(M.aoMap.channel),lightMapUv:_e&&v(M.lightMap.channel),bumpMapUv:Se&&v(M.bumpMap.channel),normalMapUv:le&&v(M.normalMap.channel),displacementMapUv:$e&&v(M.displacementMap.channel),emissiveMapUv:ve&&v(M.emissiveMap.channel),metalnessMapUv:ze&&v(M.metalnessMap.channel),roughnessMapUv:Pt&&v(M.roughnessMap.channel),anisotropyMapUv:X&&v(M.anisotropyMap.channel),clearcoatMapUv:Me&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:oe&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:te&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&v(M.sheenRoughnessMap.channel),specularMapUv:Ce&&v(M.specularMap.channel),specularColorMapUv:ue&&v(M.specularColorMap.channel),specularIntensityMapUv:Ye&&v(M.specularIntensityMap.channel),transmissionMapUv:N&&v(M.transmissionMap.channel),thicknessMapUv:se&&v(M.thicknessMap.channel),alphaMapUv:ye&&v(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(le||st),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!V.attributes.uv&&($||ye),fog:!!B,useFog:M.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:re,skinning:U.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:Be,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:We,decodeVideoTexture:$&&M.map.isVideoTexture===!0&&it.getTransfer(M.map.colorSpace)===ft,decodeVideoTextureEmissive:ve&&M.emissiveMap.isVideoTexture===!0&&it.getTransfer(M.emissiveMap.colorSpace)===ft,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ct,flipSided:M.side===Bt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:we&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&M.extensions.multiDraw===!0||Ee)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return _t.vertexUv1s=c.has(1),_t.vertexUv2s=c.has(2),_t.vertexUv3s=c.has(3),c.clear(),_t}function p(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)b.push(C),b.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(x(b,M),_(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function x(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function _(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){let b=g[M.type],C;if(b){let D=Vi[b];C=dh.clone(D.uniforms)}else C=M.uniforms;return C}function A(M,b){let C;for(let D=0,U=u.length;D<U;D++){let B=u[D];if(B.cacheKey===b){C=B,++C.usedTimes;break}}return C===void 0&&(C=new yM(i,b,M,r),u.push(C)),C}function S(M){if(--M.usedTimes===0){let b=u.indexOf(M);u[b]=u[u.length-1],u.pop(),M.destroy()}}function w(M){l.remove(M)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:A,releaseProgram:S,releaseShaderCache:w,programs:u,dispose:R}}function SM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function TM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Mg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function bg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,d,f,g,v,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=v,p.group=m),e++,p}function a(h,d,f,g,v,m){let p=o(h,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(h,d,f,g,v,m){let p=o(h,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,d){t.length>1&&t.sort(h||TM),n.length>1&&n.sort(d||Mg),s.length>1&&s.sort(d||Mg)}function u(){for(let h=e,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function wM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new bg,i.set(n,[o])):s>=r.length?(o=new bg,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function AM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new pe};break;case"SpotLight":t={position:new L,direction:new L,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":t={color:new pe,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function EM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var RM=0;function CM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function PM(i){let e=new AM,t=EM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new Pe,o=new Pe;function a(c){let u=0,h=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,x=0,_=0,y=0,A=0,S=0,w=0;c.sort(CM);for(let M=0,b=c.length;M<b;M++){let C=c[M],D=C.color,U=C.intensity,B=C.distance,V=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=D.r*U,h+=D.g*U,d+=D.b*U;else if(C.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(C.sh.coefficients[F],U);w++}else if(C.isDirectionalLight){let F=e.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Z=C.shadow,H=t.get(C);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=C.shadow.matrix,x++}n.directional[f]=F,f++}else if(C.isSpotLight){let F=e.get(C);F.position.setFromMatrixPosition(C.matrixWorld),F.color.copy(D).multiplyScalar(U),F.distance=B,F.coneCos=Math.cos(C.angle),F.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),F.decay=C.decay,n.spot[v]=F;let Z=C.shadow;if(C.map&&(n.spotLightMap[A]=C.map,A++,Z.updateMatrices(C),C.castShadow&&S++),n.spotLightMatrix[v]=Z.matrix,C.castShadow){let H=t.get(C);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,n.spotShadow[v]=H,n.spotShadowMap[v]=V,y++}v++}else if(C.isRectAreaLight){let F=e.get(C);F.color.copy(D).multiplyScalar(U),F.halfWidth.set(C.width*.5,0,0),F.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=F,m++}else if(C.isPointLight){let F=e.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),F.distance=C.distance,F.decay=C.decay,C.castShadow){let Z=C.shadow,H=t.get(C);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,H.shadowCameraNear=Z.camera.near,H.shadowCameraFar=Z.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=C.shadow.matrix,_++}n.point[g]=F,g++}else if(C.isHemisphereLight){let F=e.get(C);F.skyColor.copy(C.color).multiplyScalar(U),F.groundColor.copy(C.groundColor).multiplyScalar(U),n.hemi[p]=F,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==x||R.numPointShadows!==_||R.numSpotShadows!==y||R.numSpotMaps!==A||R.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+A-S,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=w,R.directionalLength=f,R.pointLength=g,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=x,R.numPointShadows=_,R.numSpotShadows=y,R.numSpotMaps=A,R.numLightProbes=w,n.version=RM++)}function l(c,u){let h=0,d=0,f=0,g=0,v=0,m=u.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){let _=c[p];if(_.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),h++}else if(_.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(_.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function Sg(i){let e=new PM(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function IM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Sg(i),e.set(s,[a])):r>=o.length?(a=new Sg(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var LM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,DM=`uniform sampler2D shadow_pass;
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
}`;function NM(i,e,t){let n=new bo,s=new Le,r=new Le,o=new Qe,a=new dl({depthPacking:zm}),l=new fl,c={},u=t.maxTextureSize,h={[kn]:Bt,[Bt]:kn,[Ct]:Ct},d=new Je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:LM,fragmentShader:DM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new ot;g.setAttribute("position",new Rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ge(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ha;let p=this.type;this.render=function(S,w,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let M=i.getRenderTarget(),b=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),D=i.state;D.setBlending(gs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let U=p!==zi&&this.type===zi,B=p===zi&&this.type!==zi;for(let V=0,F=S.length;V<F;V++){let Z=S[V],H=Z.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let ee=H.getFrameExtents();if(s.multiply(ee),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ee.x),s.x=r.x*ee.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ee.y),s.y=r.y*ee.y,H.mapSize.y=r.y)),H.map===null||U===!0||B===!0){let ge=this.type!==zi?{minFilter:nn,magFilter:nn}:{};H.map!==null&&H.map.dispose(),H.map=new rn(s.x,s.y,ge),H.map.texture.name=Z.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let ae=H.getViewportCount();for(let ge=0;ge<ae;ge++){let Be=H.getViewport(ge);o.set(r.x*Be.x,r.y*Be.y,r.x*Be.z,r.y*Be.w),D.viewport(o),H.updateMatrices(Z,ge),n=H.getFrustum(),y(w,R,H.camera,Z,this.type)}H.isPointLightShadow!==!0&&this.type===zi&&x(H,R),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,b,C)};function x(S,w){let R=e.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new rn(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(w,null,R,d,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(w,null,R,f,v,null)}function _(S,w,R,M){let b=null,C=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)b=C;else if(b=R.isPointLight===!0?l:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let D=b.uuid,U=w.uuid,B=c[D];B===void 0&&(B={},c[D]=B);let V=B[U];V===void 0&&(V=b.clone(),B[U]=V,w.addEventListener("dispose",A)),b=V}if(b.visible=w.visible,b.wireframe=w.wireframe,M===zi?b.side=w.shadowSide!==null?w.shadowSide:w.side:b.side=w.shadowSide!==null?w.shadowSide:h[w.side],b.alphaMap=w.alphaMap,b.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,b.map=w.map,b.clipShadows=w.clipShadows,b.clippingPlanes=w.clippingPlanes,b.clipIntersection=w.clipIntersection,b.displacementMap=w.displacementMap,b.displacementScale=w.displacementScale,b.displacementBias=w.displacementBias,b.wireframeLinewidth=w.wireframeLinewidth,b.linewidth=w.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let D=i.properties.get(b);D.light=R}return b}function y(S,w,R,M,b){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===zi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);let U=e.update(S),B=S.material;if(Array.isArray(B)){let V=U.groups;for(let F=0,Z=V.length;F<Z;F++){let H=V[F],ee=B[H.materialIndex];if(ee&&ee.visible){let ae=_(S,ee,M,b);S.onBeforeShadow(i,S,w,R,U,ae,H),i.renderBufferDirect(R,null,U,ae,S,H),S.onAfterShadow(i,S,w,R,U,ae,H)}}}else if(B.visible){let V=_(S,B,M,b);S.onBeforeShadow(i,S,w,R,U,V,null),i.renderBufferDirect(R,null,U,V,S,null),S.onAfterShadow(i,S,w,R,U,V,null)}}let D=S.children;for(let U=0,B=D.length;U<B;U++)y(D[U],w,R,M,b)}function A(S){S.target.removeEventListener("dispose",A);for(let R in c){let M=c[R],b=S.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var UM={[Ml]:bl,[Sl]:Al,[Tl]:El,[cr]:wl,[bl]:Ml,[Al]:Sl,[El]:Tl,[wl]:cr};function FM(i,e){function t(){let N=!1,se=new Qe,ce=null,ye=new Qe(0,0,0,0);return{setMask:function(ne){ce!==ne&&!N&&(i.colorMask(ne,ne,ne,ne),ce=ne)},setLocked:function(ne){N=ne},setClear:function(ne,j,we,We,_t){_t===!0&&(ne*=We,j*=We,we*=We),se.set(ne,j,we,We),ye.equals(se)===!1&&(i.clearColor(ne,j,we,We),ye.copy(se))},reset:function(){N=!1,ce=null,ye.set(-1,0,0,0)}}}function n(){let N=!1,se=!1,ce=null,ye=null,ne=null;return{setReversed:function(j){if(se!==j){let we=e.get("EXT_clip_control");j?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),se=j;let We=ne;ne=null,this.setClear(We)}},getReversed:function(){return se},setTest:function(j){j?J(i.DEPTH_TEST):re(i.DEPTH_TEST)},setMask:function(j){ce!==j&&!N&&(i.depthMask(j),ce=j)},setFunc:function(j){if(se&&(j=UM[j]),ye!==j){switch(j){case Ml:i.depthFunc(i.NEVER);break;case bl:i.depthFunc(i.ALWAYS);break;case Sl:i.depthFunc(i.LESS);break;case cr:i.depthFunc(i.LEQUAL);break;case Tl:i.depthFunc(i.EQUAL);break;case wl:i.depthFunc(i.GEQUAL);break;case Al:i.depthFunc(i.GREATER);break;case El:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ye=j}},setLocked:function(j){N=j},setClear:function(j){ne!==j&&(se&&(j=1-j),i.clearDepth(j),ne=j)},reset:function(){N=!1,ce=null,ye=null,ne=null,se=!1}}}function s(){let N=!1,se=null,ce=null,ye=null,ne=null,j=null,we=null,We=null,_t=null;return{setTest:function(ht){N||(ht?J(i.STENCIL_TEST):re(i.STENCIL_TEST))},setMask:function(ht){se!==ht&&!N&&(i.stencilMask(ht),se=ht)},setFunc:function(ht,Ji,Pi){(ce!==ht||ye!==Ji||ne!==Pi)&&(i.stencilFunc(ht,Ji,Pi),ce=ht,ye=Ji,ne=Pi)},setOp:function(ht,Ji,Pi){(j!==ht||we!==Ji||We!==Pi)&&(i.stencilOp(ht,Ji,Pi),j=ht,we=Ji,We=Pi)},setLocked:function(ht){N=ht},setClear:function(ht){_t!==ht&&(i.clearStencil(ht),_t=ht)},reset:function(){N=!1,se=null,ce=null,ye=null,ne=null,j=null,we=null,We=null,_t=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,x=null,_=null,y=null,A=null,S=null,w=new pe(0,0,0),R=0,M=!1,b=null,C=null,D=null,U=null,B=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,Z=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(H)[1]),F=Z>=1):H.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),F=Z>=2);let ee=null,ae={},ge=i.getParameter(i.SCISSOR_BOX),Be=i.getParameter(i.VIEWPORT),rt=new Qe().fromArray(ge),at=new Qe().fromArray(Be);function je(N,se,ce,ye){let ne=new Uint8Array(4),j=i.createTexture();i.bindTexture(N,j),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let we=0;we<ce;we++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,ye,0,i.RGBA,i.UNSIGNED_BYTE,ne):i.texImage2D(se+we,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ne);return j}let Y={};Y[i.TEXTURE_2D]=je(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=je(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=je(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=je(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(i.DEPTH_TEST),o.setFunc(cr),Se(!1),le(Qu),J(i.CULL_FACE),Re(gs);function J(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function re(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function Ue(N,se){return h[N]!==se?(i.bindFramebuffer(N,se),h[N]=se,N===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=se),N===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=se),!0):!1}function Ee(N,se){let ce=f,ye=!1;if(N){ce=d.get(se),ce===void 0&&(ce=[],d.set(se,ce));let ne=N.textures;if(ce.length!==ne.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let j=0,we=ne.length;j<we;j++)ce[j]=i.COLOR_ATTACHMENT0+j;ce.length=ne.length,ye=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,ye=!0);ye&&i.drawBuffers(ce)}function $(N){return g!==N?(i.useProgram(N),g=N,!0):!1}let De={[Ns]:i.FUNC_ADD,[um]:i.FUNC_SUBTRACT,[dm]:i.FUNC_REVERSE_SUBTRACT};De[fm]=i.MIN,De[pm]=i.MAX;let I={[mm]:i.ZERO,[gm]:i.ONE,[vm]:i.SRC_COLOR,[tl]:i.SRC_ALPHA,[Sm]:i.SRC_ALPHA_SATURATE,[Mm]:i.DST_COLOR,[_m]:i.DST_ALPHA,[xm]:i.ONE_MINUS_SRC_COLOR,[nl]:i.ONE_MINUS_SRC_ALPHA,[bm]:i.ONE_MINUS_DST_COLOR,[ym]:i.ONE_MINUS_DST_ALPHA,[Tm]:i.CONSTANT_COLOR,[wm]:i.ONE_MINUS_CONSTANT_COLOR,[Am]:i.CONSTANT_ALPHA,[Em]:i.ONE_MINUS_CONSTANT_ALPHA};function Re(N,se,ce,ye,ne,j,we,We,_t,ht){if(N===gs){v===!0&&(re(i.BLEND),v=!1);return}if(v===!1&&(J(i.BLEND),v=!0),N!==hm){if(N!==m||ht!==M){if((p!==Ns||y!==Ns)&&(i.blendEquation(i.FUNC_ADD),p=Ns,y=Ns),ht)switch(N){case ar:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cn:i.blendFunc(i.ONE,i.ONE);break;case ed:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case td:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ed:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case td:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}x=null,_=null,A=null,S=null,w.set(0,0,0),R=0,m=N,M=ht}return}ne=ne||se,j=j||ce,we=we||ye,(se!==p||ne!==y)&&(i.blendEquationSeparate(De[se],De[ne]),p=se,y=ne),(ce!==x||ye!==_||j!==A||we!==S)&&(i.blendFuncSeparate(I[ce],I[ye],I[j],I[we]),x=ce,_=ye,A=j,S=we),(We.equals(w)===!1||_t!==R)&&(i.blendColor(We.r,We.g,We.b,_t),w.copy(We),R=_t),m=N,M=!1}function _e(N,se){N.side===Ct?re(i.CULL_FACE):J(i.CULL_FACE);let ce=N.side===Bt;se&&(ce=!ce),Se(ce),N.blending===ar&&N.transparent===!1?Re(gs):Re(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let ye=N.stencilWrite;a.setTest(ye),ye&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ve(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):re(i.SAMPLE_ALPHA_TO_COVERAGE)}function Se(N){b!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),b=N)}function le(N){N!==am?(J(i.CULL_FACE),N!==C&&(N===Qu?i.cullFace(i.BACK):N===cm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):re(i.CULL_FACE),C=N}function $e(N){N!==D&&(F&&i.lineWidth(N),D=N)}function ve(N,se,ce){N?(J(i.POLYGON_OFFSET_FILL),(U!==se||B!==ce)&&(i.polygonOffset(se,ce),U=se,B=ce)):re(i.POLYGON_OFFSET_FILL)}function ze(N){N?J(i.SCISSOR_TEST):re(i.SCISSOR_TEST)}function Pt(N){N===void 0&&(N=i.TEXTURE0+V-1),ee!==N&&(i.activeTexture(N),ee=N)}function st(N,se,ce){ce===void 0&&(ee===null?ce=i.TEXTURE0+V-1:ce=ee);let ye=ae[ce];ye===void 0&&(ye={type:void 0,texture:void 0},ae[ce]=ye),(ye.type!==N||ye.texture!==se)&&(ee!==ce&&(i.activeTexture(ce),ee=ce),i.bindTexture(N,se||Y[N]),ye.type=N,ye.texture=se)}function P(){let N=ae[ee];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function q(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Me(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function oe(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Te(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ae(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function te(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function fe(N){rt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),rt.copy(N))}function Oe(N){at.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),at.copy(N))}function Ce(N,se){let ce=c.get(se);ce===void 0&&(ce=new WeakMap,c.set(se,ce));let ye=ce.get(N);ye===void 0&&(ye=i.getUniformBlockIndex(se,N.name),ce.set(N,ye))}function ue(N,se){let ye=c.get(se).get(N);l.get(se)!==ye&&(i.uniformBlockBinding(se,ye,N.__bindingPointIndex),l.set(se,ye))}function Ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ee=null,ae={},h={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,x=null,_=null,y=null,A=null,S=null,w=new pe(0,0,0),R=0,M=!1,b=null,C=null,D=null,U=null,B=null,rt.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:re,bindFramebuffer:Ue,drawBuffers:Ee,useProgram:$,setBlending:Re,setMaterial:_e,setFlipSided:Se,setCullFace:le,setLineWidth:$e,setPolygonOffset:ve,setScissorTest:ze,activeTexture:Pt,bindTexture:st,unbindTexture:P,compressedTexImage2D:T,compressedTexImage3D:z,texImage2D:Ae,texImage3D:te,updateUBOMapping:Ce,uniformBlockBinding:ue,texStorage2D:oe,texStorage3D:Te,texSubImage2D:q,texSubImage3D:Q,compressedTexSubImage2D:X,compressedTexSubImage3D:Me,scissor:fe,viewport:Oe,reset:Ye}}function OM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Le,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return f?new OffscreenCanvas(P,T):go("canvas")}function v(P,T,z){let q=1,Q=st(P);if((Q.width>z||Q.height>z)&&(q=z/Math.max(Q.width,Q.height)),q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let X=Math.floor(q*Q.width),Me=Math.floor(q*Q.height);h===void 0&&(h=g(X,Me));let oe=T?g(X,Me):h;return oe.width=X,oe.height=Me,oe.getContext("2d").drawImage(P,0,0,X,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+X+"x"+Me+")."),oe}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(P,T,z,q,Q=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let X=T;if(T===i.RED&&(z===i.FLOAT&&(X=i.R32F),z===i.HALF_FLOAT&&(X=i.R16F),z===i.UNSIGNED_BYTE&&(X=i.R8)),T===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(X=i.R8UI),z===i.UNSIGNED_SHORT&&(X=i.R16UI),z===i.UNSIGNED_INT&&(X=i.R32UI),z===i.BYTE&&(X=i.R8I),z===i.SHORT&&(X=i.R16I),z===i.INT&&(X=i.R32I)),T===i.RG&&(z===i.FLOAT&&(X=i.RG32F),z===i.HALF_FLOAT&&(X=i.RG16F),z===i.UNSIGNED_BYTE&&(X=i.RG8)),T===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(X=i.RG8UI),z===i.UNSIGNED_SHORT&&(X=i.RG16UI),z===i.UNSIGNED_INT&&(X=i.RG32UI),z===i.BYTE&&(X=i.RG8I),z===i.SHORT&&(X=i.RG16I),z===i.INT&&(X=i.RG32I)),T===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(X=i.RGB8UI),z===i.UNSIGNED_SHORT&&(X=i.RGB16UI),z===i.UNSIGNED_INT&&(X=i.RGB32UI),z===i.BYTE&&(X=i.RGB8I),z===i.SHORT&&(X=i.RGB16I),z===i.INT&&(X=i.RGB32I)),T===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),z===i.UNSIGNED_INT&&(X=i.RGBA32UI),z===i.BYTE&&(X=i.RGBA8I),z===i.SHORT&&(X=i.RGBA16I),z===i.INT&&(X=i.RGBA32I)),T===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),T===i.RGBA){let Me=Q?va:it.getTransfer(q);z===i.FLOAT&&(X=i.RGBA32F),z===i.HALF_FLOAT&&(X=i.RGBA16F),z===i.UNSIGNED_BYTE&&(X=Me===ft?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function y(P,T){let z;return P?T===null||T===Mi||T===Ro?z=i.DEPTH24_STENCIL8:T===ri?z=i.DEPTH32F_STENCIL8:T===Eo&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Mi||T===Ro?z=i.DEPTH_COMPONENT24:T===ri?z=i.DEPTH_COMPONENT32F:T===Eo&&(z=i.DEPTH_COMPONENT16),z}function A(P,T){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==nn&&P.minFilter!==Tt?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function S(P){let T=P.target;T.removeEventListener("dispose",S),R(T),T.isVideoTexture&&u.delete(T)}function w(P){let T=P.target;T.removeEventListener("dispose",w),b(T)}function R(P){let T=n.get(P);if(T.__webglInit===void 0)return;let z=P.source,q=d.get(z);if(q){let Q=q[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(P),Object.keys(q).length===0&&d.delete(z)}n.remove(P)}function M(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let z=P.source,q=d.get(z);delete q[T.__cacheKey],o.memory.textures--}function b(P){let T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(T.__webglFramebuffer[q]))for(let Q=0;Q<T.__webglFramebuffer[q].length;Q++)i.deleteFramebuffer(T.__webglFramebuffer[q][Q]);else i.deleteFramebuffer(T.__webglFramebuffer[q]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[q])}else{if(Array.isArray(T.__webglFramebuffer))for(let q=0;q<T.__webglFramebuffer.length;q++)i.deleteFramebuffer(T.__webglFramebuffer[q]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let q=0;q<T.__webglColorRenderbuffer.length;q++)T.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[q]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let z=P.textures;for(let q=0,Q=z.length;q<Q;q++){let X=n.get(z[q]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),o.memory.textures--),n.remove(z[q])}n.remove(P)}let C=0;function D(){C=0}function U(){let P=C;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),C+=1,P}function B(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function V(P,T){let z=n.get(P);if(P.isVideoTexture&&ze(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&z.__version!==P.version){let q=P.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(z,P,T);return}}else P.isExternalTexture&&(z.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+T)}function F(P,T){let z=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){Y(z,P,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+T)}function Z(P,T){let z=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){Y(z,P,T);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+T)}function H(P,T){let z=n.get(P);if(P.version>0&&z.__version!==P.version){J(z,P,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+T)}let ee={[un]:i.REPEAT,[Li]:i.CLAMP_TO_EDGE,[po]:i.MIRRORED_REPEAT},ae={[nn]:i.NEAREST,[Pl]:i.NEAREST_MIPMAP_NEAREST,[Mr]:i.NEAREST_MIPMAP_LINEAR,[Tt]:i.LINEAR,[Ao]:i.LINEAR_MIPMAP_NEAREST,[xn]:i.LINEAR_MIPMAP_LINEAR},ge={[Hm]:i.NEVER,[Zm]:i.ALWAYS,[Gm]:i.LESS,[ud]:i.LEQUAL,[Wm]:i.EQUAL,[Ym]:i.GEQUAL,[Xm]:i.GREATER,[qm]:i.NOTEQUAL};function Be(P,T){if(T.type===ri&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Tt||T.magFilter===Ao||T.magFilter===Mr||T.magFilter===xn||T.minFilter===Tt||T.minFilter===Ao||T.minFilter===Mr||T.minFilter===xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,ee[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ee[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ee[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ae[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ae[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ge[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===nn||T.minFilter!==Mr&&T.minFilter!==xn||T.type===ri&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function rt(P,T){let z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",S));let q=T.source,Q=d.get(q);Q===void 0&&(Q={},d.set(q,Q));let X=B(T);if(X!==P.__cacheKey){Q[X]===void 0&&(Q[X]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),Q[X].usedTimes++;let Me=Q[P.__cacheKey];Me!==void 0&&(Q[P.__cacheKey].usedTimes--,Me.usedTimes===0&&M(T)),P.__cacheKey=X,P.__webglTexture=Q[X].texture}return z}function at(P,T,z){return Math.floor(Math.floor(P/z)/T)}function je(P,T,z,q){let X=P.updateRanges;if(X.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,z,q,T.data);else{X.sort((te,fe)=>te.start-fe.start);let Me=0;for(let te=1;te<X.length;te++){let fe=X[Me],Oe=X[te],Ce=fe.start+fe.count,ue=at(Oe.start,T.width,4),Ye=at(fe.start,T.width,4);Oe.start<=Ce+1&&ue===Ye&&at(Oe.start+Oe.count-1,T.width,4)===ue?fe.count=Math.max(fe.count,Oe.start+Oe.count-fe.start):(++Me,X[Me]=Oe)}X.length=Me+1;let oe=i.getParameter(i.UNPACK_ROW_LENGTH),Te=i.getParameter(i.UNPACK_SKIP_PIXELS),Ae=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let te=0,fe=X.length;te<fe;te++){let Oe=X[te],Ce=Math.floor(Oe.start/4),ue=Math.ceil(Oe.count/4),Ye=Ce%T.width,N=Math.floor(Ce/T.width),se=ue,ce=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ye),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),t.texSubImage2D(i.TEXTURE_2D,0,Ye,N,se,ce,z,q,T.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,oe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function Y(P,T,z){let q=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(q=i.TEXTURE_3D);let Q=rt(P,T),X=T.source;t.bindTexture(q,P.__webglTexture,i.TEXTURE0+z);let Me=n.get(X);if(X.version!==Me.__version||Q===!0){t.activeTexture(i.TEXTURE0+z);let oe=it.getPrimaries(it.workingColorSpace),Te=T.colorSpace===xs?null:it.getPrimaries(T.colorSpace),Ae=T.colorSpace===xs||oe===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let te=v(T.image,!1,s.maxTextureSize);te=Pt(T,te);let fe=r.convert(T.format,T.colorSpace),Oe=r.convert(T.type),Ce=_(T.internalFormat,fe,Oe,T.colorSpace,T.isVideoTexture);Be(q,T);let ue,Ye=T.mipmaps,N=T.isVideoTexture!==!0,se=Me.__version===void 0||Q===!0,ce=X.dataReady,ye=A(T,te);if(T.isDepthTexture)Ce=y(T.format===Co,T.type),se&&(N?t.texStorage2D(i.TEXTURE_2D,1,Ce,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,Ce,te.width,te.height,0,fe,Oe,null));else if(T.isDataTexture)if(Ye.length>0){N&&se&&t.texStorage2D(i.TEXTURE_2D,ye,Ce,Ye[0].width,Ye[0].height);for(let ne=0,j=Ye.length;ne<j;ne++)ue=Ye[ne],N?ce&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,ue.width,ue.height,fe,Oe,ue.data):t.texImage2D(i.TEXTURE_2D,ne,Ce,ue.width,ue.height,0,fe,Oe,ue.data);T.generateMipmaps=!1}else N?(se&&t.texStorage2D(i.TEXTURE_2D,ye,Ce,te.width,te.height),ce&&je(T,te,fe,Oe)):t.texImage2D(i.TEXTURE_2D,0,Ce,te.width,te.height,0,fe,Oe,te.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){N&&se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,Ce,Ye[0].width,Ye[0].height,te.depth);for(let ne=0,j=Ye.length;ne<j;ne++)if(ue=Ye[ne],T.format!==Yt)if(fe!==null)if(N){if(ce)if(T.layerUpdates.size>0){let we=Md(ue.width,ue.height,T.format,T.type);for(let We of T.layerUpdates){let _t=ue.data.subarray(We*we/ue.data.BYTES_PER_ELEMENT,(We+1)*we/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,We,ue.width,ue.height,1,fe,_t)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,ue.width,ue.height,te.depth,fe,ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,Ce,ue.width,ue.height,te.depth,0,ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,ue.width,ue.height,te.depth,fe,Oe,ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,Ce,ue.width,ue.height,te.depth,0,fe,Oe,ue.data)}else{N&&se&&t.texStorage2D(i.TEXTURE_2D,ye,Ce,Ye[0].width,Ye[0].height);for(let ne=0,j=Ye.length;ne<j;ne++)ue=Ye[ne],T.format!==Yt?fe!==null?N?ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,ue.width,ue.height,fe,ue.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,Ce,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?ce&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,ue.width,ue.height,fe,Oe,ue.data):t.texImage2D(i.TEXTURE_2D,ne,Ce,ue.width,ue.height,0,fe,Oe,ue.data)}else if(T.isDataArrayTexture)if(N){if(se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,Ce,te.width,te.height,te.depth),ce)if(T.layerUpdates.size>0){let ne=Md(te.width,te.height,T.format,T.type);for(let j of T.layerUpdates){let we=te.data.subarray(j*ne/te.data.BYTES_PER_ELEMENT,(j+1)*ne/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,te.width,te.height,1,fe,Oe,we)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,fe,Oe,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ce,te.width,te.height,te.depth,0,fe,Oe,te.data);else if(T.isData3DTexture)N?(se&&t.texStorage3D(i.TEXTURE_3D,ye,Ce,te.width,te.height,te.depth),ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,fe,Oe,te.data)):t.texImage3D(i.TEXTURE_3D,0,Ce,te.width,te.height,te.depth,0,fe,Oe,te.data);else if(T.isFramebufferTexture){if(se)if(N)t.texStorage2D(i.TEXTURE_2D,ye,Ce,te.width,te.height);else{let ne=te.width,j=te.height;for(let we=0;we<ye;we++)t.texImage2D(i.TEXTURE_2D,we,Ce,ne,j,0,fe,Oe,null),ne>>=1,j>>=1}}else if(Ye.length>0){if(N&&se){let ne=st(Ye[0]);t.texStorage2D(i.TEXTURE_2D,ye,Ce,ne.width,ne.height)}for(let ne=0,j=Ye.length;ne<j;ne++)ue=Ye[ne],N?ce&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,fe,Oe,ue):t.texImage2D(i.TEXTURE_2D,ne,Ce,fe,Oe,ue);T.generateMipmaps=!1}else if(N){if(se){let ne=st(te);t.texStorage2D(i.TEXTURE_2D,ye,Ce,ne.width,ne.height)}ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,Oe,te)}else t.texImage2D(i.TEXTURE_2D,0,Ce,fe,Oe,te);m(T)&&p(q),Me.__version=X.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function J(P,T,z){if(T.image.length!==6)return;let q=rt(P,T),Q=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+z);let X=n.get(Q);if(Q.version!==X.__version||q===!0){t.activeTexture(i.TEXTURE0+z);let Me=it.getPrimaries(it.workingColorSpace),oe=T.colorSpace===xs?null:it.getPrimaries(T.colorSpace),Te=T.colorSpace===xs||Me===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let Ae=T.isCompressedTexture||T.image[0].isCompressedTexture,te=T.image[0]&&T.image[0].isDataTexture,fe=[];for(let j=0;j<6;j++)!Ae&&!te?fe[j]=v(T.image[j],!0,s.maxCubemapSize):fe[j]=te?T.image[j].image:T.image[j],fe[j]=Pt(T,fe[j]);let Oe=fe[0],Ce=r.convert(T.format,T.colorSpace),ue=r.convert(T.type),Ye=_(T.internalFormat,Ce,ue,T.colorSpace),N=T.isVideoTexture!==!0,se=X.__version===void 0||q===!0,ce=Q.dataReady,ye=A(T,Oe);Be(i.TEXTURE_CUBE_MAP,T);let ne;if(Ae){N&&se&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,Ye,Oe.width,Oe.height);for(let j=0;j<6;j++){ne=fe[j].mipmaps;for(let we=0;we<ne.length;we++){let We=ne[we];T.format!==Yt?Ce!==null?N?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,we,0,0,We.width,We.height,Ce,We.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,we,Ye,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,we,0,0,We.width,We.height,Ce,ue,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,we,Ye,We.width,We.height,0,Ce,ue,We.data)}}}else{if(ne=T.mipmaps,N&&se){ne.length>0&&ye++;let j=st(fe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,Ye,j.width,j.height)}for(let j=0;j<6;j++)if(te){N?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,fe[j].width,fe[j].height,Ce,ue,fe[j].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ye,fe[j].width,fe[j].height,0,Ce,ue,fe[j].data);for(let we=0;we<ne.length;we++){let _t=ne[we].image[j].image;N?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,we+1,0,0,_t.width,_t.height,Ce,ue,_t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,we+1,Ye,_t.width,_t.height,0,Ce,ue,_t.data)}}else{N?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ce,ue,fe[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ye,Ce,ue,fe[j]);for(let we=0;we<ne.length;we++){let We=ne[we];N?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,we+1,0,0,Ce,ue,We.image[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,we+1,Ye,Ce,ue,We.image[j])}}}m(T)&&p(i.TEXTURE_CUBE_MAP),X.__version=Q.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function re(P,T,z,q,Q,X){let Me=r.convert(z.format,z.colorSpace),oe=r.convert(z.type),Te=_(z.internalFormat,Me,oe,z.colorSpace),Ae=n.get(T),te=n.get(z);if(te.__renderTarget=T,!Ae.__hasExternalTextures){let fe=Math.max(1,T.width>>X),Oe=Math.max(1,T.height>>X);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,X,Te,fe,Oe,T.depth,0,Me,oe,null):t.texImage2D(Q,X,Te,fe,Oe,0,Me,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),ve(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,Q,te.__webglTexture,0,$e(T)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,Q,te.__webglTexture,X),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(P,T,z){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let q=T.depthTexture,Q=q&&q.isDepthTexture?q.type:null,X=y(T.stencilBuffer,Q),Me=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=$e(T);ve(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,X,T.width,T.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,X,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,X,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,P)}else{let q=T.textures;for(let Q=0;Q<q.length;Q++){let X=q[Q],Me=r.convert(X.format,X.colorSpace),oe=r.convert(X.type),Te=_(X.internalFormat,Me,oe,X.colorSpace),Ae=$e(T);z&&ve(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,Te,T.width,T.height):ve(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae,Te,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Te,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ee(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(T.depthTexture);q.__renderTarget=T,(!q.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),V(T.depthTexture,0);let Q=q.__webglTexture,X=$e(T);if(T.depthTexture.format===mo)ve(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(T.depthTexture.format===Co)ve(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function $(P){let T=n.get(P),z=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let q=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),q){let Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,q.removeEventListener("dispose",Q)};q.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=q}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let q=P.texture.mipmaps;q&&q.length>0?Ee(T.__webglFramebuffer[0],P):Ee(T.__webglFramebuffer,P)}else if(z){T.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[q]),T.__webglDepthbuffer[q]===void 0)T.__webglDepthbuffer[q]=i.createRenderbuffer(),Ue(T.__webglDepthbuffer[q],P,!1);else{let Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=T.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,X)}}else{let q=P.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Ue(T.__webglDepthbuffer,P,!1);else{let Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,X)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function De(P,T,z){let q=n.get(P);T!==void 0&&re(q.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&$(P)}function I(P){let T=P.texture,z=n.get(P),q=n.get(T);P.addEventListener("dispose",w);let Q=P.textures,X=P.isWebGLCubeRenderTarget===!0,Me=Q.length>1;if(Me||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=T.version,o.memory.textures++),X){z.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer[oe]=[];for(let Te=0;Te<T.mipmaps.length;Te++)z.__webglFramebuffer[oe][Te]=i.createFramebuffer()}else z.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer=[];for(let oe=0;oe<T.mipmaps.length;oe++)z.__webglFramebuffer[oe]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Me)for(let oe=0,Te=Q.length;oe<Te;oe++){let Ae=n.get(Q[oe]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&ve(P)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let oe=0;oe<Q.length;oe++){let Te=Q[oe];z.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[oe]);let Ae=r.convert(Te.format,Te.colorSpace),te=r.convert(Te.type),fe=_(Te.internalFormat,Ae,te,Te.colorSpace,P.isXRRenderTarget===!0),Oe=$e(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,fe,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,z.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Ue(z.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),Be(i.TEXTURE_CUBE_MAP,T);for(let oe=0;oe<6;oe++)if(T.mipmaps&&T.mipmaps.length>0)for(let Te=0;Te<T.mipmaps.length;Te++)re(z.__webglFramebuffer[oe][Te],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Te);else re(z.__webglFramebuffer[oe],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);m(T)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let oe=0,Te=Q.length;oe<Te;oe++){let Ae=Q[oe],te=n.get(Ae),fe=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(fe=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,te.__webglTexture),Be(fe,Ae),re(z.__webglFramebuffer,P,Ae,i.COLOR_ATTACHMENT0+oe,fe,0),m(Ae)&&p(fe)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(oe=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,q.__webglTexture),Be(oe,T),T.mipmaps&&T.mipmaps.length>0)for(let Te=0;Te<T.mipmaps.length;Te++)re(z.__webglFramebuffer[Te],P,T,i.COLOR_ATTACHMENT0,oe,Te);else re(z.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,oe,0);m(T)&&p(oe),t.unbindTexture()}P.depthBuffer&&$(P)}function Re(P){let T=P.textures;for(let z=0,q=T.length;z<q;z++){let Q=T[z];if(m(Q)){let X=x(P),Me=n.get(Q).__webglTexture;t.bindTexture(X,Me),p(X),t.unbindTexture()}}}let _e=[],Se=[];function le(P){if(P.samples>0){if(ve(P)===!1){let T=P.textures,z=P.width,q=P.height,Q=i.COLOR_BUFFER_BIT,X=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(P),oe=T.length>1;if(oe)for(let Ae=0;Ae<T.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer);let Te=P.texture.mipmaps;Te&&Te.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Ae=0;Ae<T.length;Ae++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[Ae]);let te=n.get(T[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,z,q,0,0,z,q,Q,i.NEAREST),l===!0&&(_e.length=0,Se.length=0,_e.push(i.COLOR_ATTACHMENT0+Ae),P.depthBuffer&&P.resolveDepthBuffer===!1&&(_e.push(X),Se.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Se)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_e))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let Ae=0;Ae<T.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,Me.__webglColorRenderbuffer[Ae]);let te=n.get(T[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,te,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function $e(P){return Math.min(s.maxSamples,P.samples)}function ve(P){let T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ze(P){let T=o.render.frame;u.get(P)!==T&&(u.set(P,T),P.update())}function Pt(P,T){let z=P.colorSpace,q=P.format,Q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||z!==sn&&z!==xs&&(it.getTransfer(z)===ft?(q!==Yt||Q!==yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),T}function st(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=D,this.setTexture2D=V,this.setTexture2DArray=F,this.setTexture3D=Z,this.setTextureCube=H,this.rebindTextures=De,this.setupRenderTarget=I,this.updateRenderTargetMipmap=Re,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=$,this.setupFrameBufferTexture=re,this.useMultisampledRTT=ve}function BM(i,e){function t(n,s=xs){let r,o=it.getTransfer(s);if(n===yi)return i.UNSIGNED_BYTE;if(n===Ll)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===od)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===id)return i.BYTE;if(n===sd)return i.SHORT;if(n===Eo)return i.UNSIGNED_SHORT;if(n===Il)return i.INT;if(n===Mi)return i.UNSIGNED_INT;if(n===ri)return i.FLOAT;if(n===_n)return i.HALF_FLOAT;if(n===ad)return i.ALPHA;if(n===cd)return i.RGB;if(n===Yt)return i.RGBA;if(n===mo)return i.DEPTH_COMPONENT;if(n===Co)return i.DEPTH_STENCIL;if(n===br)return i.RED;if(n===Nl)return i.RED_INTEGER;if(n===ld)return i.RG;if(n===Ul)return i.RG_INTEGER;if(n===Fl)return i.RGBA_INTEGER;if(n===Wa||n===Xa||n===qa||n===Ya)if(o===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ol||n===Bl||n===kl||n===zl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vl||n===Hl||n===Gl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vl||n===Hl)return o===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Gl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Kl||n===Jl||n===jl||n===$l||n===Ql||n===eh||n===th||n===nh||n===ih)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ql)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$l)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ql)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===eh)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===th)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nh)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ih)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sh||n===rh||n===oh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===sh)return o===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===oh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ah||n===ch||n===lh||n===hh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ah)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ch)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===lh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ro?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var kM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zM=`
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

}`,Nd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ia(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Je({vertexShader:kM,fragmentShader:zM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ge(new Ot(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ud=class extends as{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null,v=typeof XRWebGLBinding<"u",m=new Nd,p={},x=t.getContextAttributes(),_=null,y=null,A=[],S=[],w=new Le,R=null,M=new lt;M.viewport=new Qe;let b=new lt;b.viewport=new Qe;let C=[M,b],D=new yl,U=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let J=A[Y];return J===void 0&&(J=new _o,A[Y]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Y){let J=A[Y];return J===void 0&&(J=new _o,A[Y]=J),J.getGripSpace()},this.getHand=function(Y){let J=A[Y];return J===void 0&&(J=new _o,A[Y]=J),J.getHandSpace()};function V(Y){let J=S.indexOf(Y.inputSource);if(J===-1)return;let re=A[J];re!==void 0&&(re.update(Y.inputSource,Y.frame,c||o),re.dispatchEvent({type:Y.type,data:Y.inputSource}))}function F(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",Z);for(let Y=0;Y<A.length;Y++){let J=S[Y];J!==null&&(S[Y]=null,A[Y].disconnect(J))}U=null,B=null,m.reset();for(let Y in p)delete p[Y];e.setRenderTarget(_),f=null,d=null,h=null,s=null,y=null,je.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",F),s.addEventListener("inputsourceschange",Z),x.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(w),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,Ue=null,Ee=null;x.depth&&(Ee=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=x.stencil?Co:mo,Ue=x.stencil?Ro:Mi);let $={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer($),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new rn(d.textureWidth,d.textureHeight,{format:Yt,type:yi,depthTexture:new Os(d.textureWidth,d.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let re={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new rn(f.framebufferWidth,f.framebufferHeight,{format:Yt,type:yi,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),je.setContext(s),je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(Y){for(let J=0;J<Y.removed.length;J++){let re=Y.removed[J],Ue=S.indexOf(re);Ue>=0&&(S[Ue]=null,A[Ue].disconnect(re))}for(let J=0;J<Y.added.length;J++){let re=Y.added[J],Ue=S.indexOf(re);if(Ue===-1){for(let $=0;$<A.length;$++)if($>=S.length){S.push(re),Ue=$;break}else if(S[$]===null){S[$]=re,Ue=$;break}if(Ue===-1)break}let Ee=A[Ue];Ee&&Ee.connect(re)}}let H=new L,ee=new L;function ae(Y,J,re){H.setFromMatrixPosition(J.matrixWorld),ee.setFromMatrixPosition(re.matrixWorld);let Ue=H.distanceTo(ee),Ee=J.projectionMatrix.elements,$=re.projectionMatrix.elements,De=Ee[14]/(Ee[10]-1),I=Ee[14]/(Ee[10]+1),Re=(Ee[9]+1)/Ee[5],_e=(Ee[9]-1)/Ee[5],Se=(Ee[8]-1)/Ee[0],le=($[8]+1)/$[0],$e=De*Se,ve=De*le,ze=Ue/(-Se+le),Pt=ze*-Se;if(J.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Pt),Y.translateZ(ze),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ee[10]===-1)Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let st=De+ze,P=I+ze,T=$e-Pt,z=ve+(Ue-Pt),q=Re*I/P*st,Q=_e*I/P*st;Y.projectionMatrix.makePerspective(T,z,q,Q,st,P),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ge(Y,J){J===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(J.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let J=Y.near,re=Y.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(re=m.depthFar)),D.near=b.near=M.near=J,D.far=b.far=M.far=re,(U!==D.near||B!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),U=D.near,B=D.far),D.layers.mask=Y.layers.mask|6,M.layers.mask=D.layers.mask&3,b.layers.mask=D.layers.mask&5;let Ue=Y.parent,Ee=D.cameras;ge(D,Ue);for(let $=0;$<Ee.length;$++)ge(Ee[$],Ue);Ee.length===2?ae(D,M,b):D.projectionMatrix.copy(M.projectionMatrix),Be(Y,D,Ue)};function Be(Y,J,re){re===null?Y.matrix.copy(J.matrixWorld):(Y.matrix.copy(re.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(J.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ur*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(Y){return p[Y]};let rt=null;function at(Y,J){if(u=J.getViewerPose(c||o),g=J,u!==null){let re=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Ue=!1;re.length!==D.cameras.length&&(D.cameras.length=0,Ue=!0);for(let I=0;I<re.length;I++){let Re=re[I],_e=null;if(f!==null)_e=f.getViewport(Re);else{let le=h.getViewSubImage(d,Re);_e=le.viewport,I===0&&(e.setRenderTargetTextures(y,le.colorTexture,le.depthStencilTexture),e.setRenderTarget(y))}let Se=C[I];Se===void 0&&(Se=new lt,Se.layers.enable(I),Se.viewport=new Qe,C[I]=Se),Se.matrix.fromArray(Re.transform.matrix),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.projectionMatrix.fromArray(Re.projectionMatrix),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Se.viewport.set(_e.x,_e.y,_e.width,_e.height),I===0&&(D.matrix.copy(Se.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ue===!0&&D.cameras.push(Se)}let Ee=s.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let I=h.getDepthInformation(re[0]);I&&I.isValid&&I.texture&&m.init(I,s.renderState)}if(Ee&&Ee.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let I=0;I<re.length;I++){let Re=re[I].camera;if(Re){let _e=p[Re];_e||(_e=new Ia,p[Re]=_e);let Se=h.getCameraImage(Re);_e.sourceTexture=Se}}}}for(let re=0;re<A.length;re++){let Ue=S[re],Ee=A[re];Ue!==null&&Ee!==void 0&&Ee.update(Ue,J,c||o)}rt&&rt(Y,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}let je=new Tg;je.setAnimationLoop(at),this.setAnimationLoop=function(Y){rt=Y},this.dispose=function(){}}},wr=new ni,VM=new Pe;function HM(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,vd(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,x,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Bt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Bt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=e.get(p),_=x.envMap,y=x.envMapRotation;_&&(m.envMap.value=_,wr.copy(y),wr.x*=-1,wr.y*=-1,wr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(wr.y*=-1,wr.z*=-1),m.envMapRotation.value.setFromMatrix4(VM.makeRotationFromEuler(wr)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Bt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function GM(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,_){let y=_.program;n.uniformBlockBinding(x,y)}function c(x,_){let y=s[x.id];y===void 0&&(g(x),y=u(x),s[x.id]=y,x.addEventListener("dispose",m));let A=_.program;n.updateUBOMapping(x,A);let S=e.render.frame;r[x.id]!==S&&(d(x),r[x.id]=S)}function u(x){let _=h();x.__bindingPointIndex=_;let y=i.createBuffer(),A=x.__size,S=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,A,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function h(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let _=s[x.id],y=x.uniforms,A=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let S=0,w=y.length;S<w;S++){let R=Array.isArray(y[S])?y[S]:[y[S]];for(let M=0,b=R.length;M<b;M++){let C=R[M];if(f(C,S,M,A)===!0){let D=C.__offset,U=Array.isArray(C.value)?C.value:[C.value],B=0;for(let V=0;V<U.length;V++){let F=U[V],Z=v(F);typeof F=="number"||typeof F=="boolean"?(C.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,D+B,C.__data)):F.isMatrix3?(C.__data[0]=F.elements[0],C.__data[1]=F.elements[1],C.__data[2]=F.elements[2],C.__data[3]=0,C.__data[4]=F.elements[3],C.__data[5]=F.elements[4],C.__data[6]=F.elements[5],C.__data[7]=0,C.__data[8]=F.elements[6],C.__data[9]=F.elements[7],C.__data[10]=F.elements[8],C.__data[11]=0):(F.toArray(C.__data,B),B+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,_,y,A){let S=x.value,w=_+"_"+y;if(A[w]===void 0)return typeof S=="number"||typeof S=="boolean"?A[w]=S:A[w]=S.clone(),!0;{let R=A[w];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return A[w]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function g(x){let _=x.uniforms,y=0,A=16;for(let w=0,R=_.length;w<R;w++){let M=Array.isArray(_[w])?_[w]:[_[w]];for(let b=0,C=M.length;b<C;b++){let D=M[b],U=Array.isArray(D.value)?D.value:[D.value];for(let B=0,V=U.length;B<V;B++){let F=U[B],Z=v(F),H=y%A,ee=H%Z.boundary,ae=H+ee;y+=ee,ae!==0&&A-ae<Z.storage&&(y+=A-ae),D.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=y,y+=Z.storage}}}let S=y%A;return S>0&&(y+=A-S),x.__size=y,x.__cache={},this}function v(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function m(x){let _=x.target;_.removeEventListener("dispose",m);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var gh=class{constructor(e={}){let{canvas:t=Km(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,x=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,A=!1;this._outputColorSpace=qt;let S=0,w=0,R=null,M=-1,b=null,C=new Qe,D=new Qe,U=null,B=new pe(0),V=0,F=t.width,Z=t.height,H=1,ee=null,ae=null,ge=new Qe(0,0,F,Z),Be=new Qe(0,0,F,Z),rt=!1,at=new bo,je=!1,Y=!1,J=new Pe,re=new L,Ue=new Qe,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$=!1;function De(){return R===null?H:1}let I=n;function Re(E,O){return t.getContext(E,O)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",ne,!1),I===null){let O="webgl2";if(I=Re(O,E),I===null)throw Re(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let _e,Se,le,$e,ve,ze,Pt,st,P,T,z,q,Q,X,Me,oe,Te,Ae,te,fe,Oe,Ce,ue,Ye;function N(){_e=new ay(I),_e.init(),Ce=new BM(I,_e),Se=new ey(I,_e,e,Ce),le=new FM(I,_e),Se.reversedDepthBuffer&&d&&le.buffers.depth.setReversed(!0),$e=new hy(I),ve=new SM,ze=new OM(I,_e,le,ve,Se,Ce,$e),Pt=new ny(y),st=new oy(y),P=new gx(I),ue=new $_(I,P),T=new cy(I,P,$e,ue),z=new dy(I,T,P,$e),te=new uy(I,Se,ze),oe=new ty(ve),q=new bM(y,Pt,st,_e,Se,ue,oe),Q=new HM(y,ve),X=new wM,Me=new IM(_e),Ae=new j_(y,Pt,st,le,z,f,l),Te=new NM(y,z,Se),Ye=new GM(I,$e,Se,le),fe=new Q_(I,_e,$e),Oe=new ly(I,_e,$e),$e.programs=q.programs,y.capabilities=Se,y.extensions=_e,y.properties=ve,y.renderLists=X,y.shadowMap=Te,y.state=le,y.info=$e}N();let se=new Ud(y,I);this.xr=se,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let E=_e.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=_e.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(E){E!==void 0&&(H=E,this.setSize(F,Z,!1))},this.getSize=function(E){return E.set(F,Z)},this.setSize=function(E,O,G=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=E,Z=O,t.width=Math.floor(E*H),t.height=Math.floor(O*H),G===!0&&(t.style.width=E+"px",t.style.height=O+"px"),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(F*H,Z*H).floor()},this.setDrawingBufferSize=function(E,O,G){F=E,Z=O,H=G,t.width=Math.floor(E*G),t.height=Math.floor(O*G),this.setViewport(0,0,E,O)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(ge)},this.setViewport=function(E,O,G,W){E.isVector4?ge.set(E.x,E.y,E.z,E.w):ge.set(E,O,G,W),le.viewport(C.copy(ge).multiplyScalar(H).round())},this.getScissor=function(E){return E.copy(Be)},this.setScissor=function(E,O,G,W){E.isVector4?Be.set(E.x,E.y,E.z,E.w):Be.set(E,O,G,W),le.scissor(D.copy(Be).multiplyScalar(H).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(E){le.setScissorTest(rt=E)},this.setOpaqueSort=function(E){ee=E},this.setTransparentSort=function(E){ae=E},this.getClearColor=function(E){return E.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,G=!0){let W=0;if(E){let k=!1;if(R!==null){let ie=R.texture.format;k=ie===Fl||ie===Ul||ie===Nl}if(k){let ie=R.texture.type,de=ie===yi||ie===Mi||ie===Eo||ie===Ro||ie===Ll||ie===Dl,be=Ae.getClearColor(),xe=Ae.getClearAlpha(),Fe=be.r,ke=be.g,Ie=be.b;de?(g[0]=Fe,g[1]=ke,g[2]=Ie,g[3]=xe,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=Fe,v[1]=ke,v[2]=Ie,v[3]=xe,I.clearBufferiv(I.COLOR,0,v))}else W|=I.COLOR_BUFFER_BIT}O&&(W|=I.DEPTH_BUFFER_BIT),G&&(W|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",ne,!1),Ae.dispose(),X.dispose(),Me.dispose(),ve.dispose(),Pt.dispose(),st.dispose(),z.dispose(),ue.dispose(),Ye.dispose(),q.dispose(),se.dispose(),se.removeEventListener("sessionstart",Pi),se.removeEventListener("sessionend",Jf),Ks.stop()};function ce(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let E=$e.autoReset,O=Te.enabled,G=Te.autoUpdate,W=Te.needsUpdate,k=Te.type;N(),$e.autoReset=E,Te.enabled=O,Te.autoUpdate=G,Te.needsUpdate=W,Te.type=k}function ne(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function j(E){let O=E.target;O.removeEventListener("dispose",j),we(O)}function we(E){We(E),ve.remove(E)}function We(E){let O=ve.get(E).programs;O!==void 0&&(O.forEach(function(G){q.releaseProgram(G)}),E.isShaderMaterial&&q.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,G,W,k,ie){O===null&&(O=Ee);let de=k.isMesh&&k.matrixWorld.determinant()<0,be=iv(E,O,G,W,k);le.setMaterial(W,de);let xe=G.index,Fe=1;if(W.wireframe===!0){if(xe=T.getWireframeAttribute(G),xe===void 0)return;Fe=2}let ke=G.drawRange,Ie=G.attributes.position,nt=ke.start*Fe,mt=(ke.start+ke.count)*Fe;ie!==null&&(nt=Math.max(nt,ie.start*Fe),mt=Math.min(mt,(ie.start+ie.count)*Fe)),xe!==null?(nt=Math.max(nt,0),mt=Math.min(mt,xe.count)):Ie!=null&&(nt=Math.max(nt,0),mt=Math.min(mt,Ie.count));let Nt=mt-nt;if(Nt<0||Nt===1/0)return;ue.setup(k,W,be,G,xe);let St,gt=fe;if(xe!==null&&(St=P.get(xe),gt=Oe,gt.setIndex(St)),k.isMesh)W.wireframe===!0?(le.setLineWidth(W.wireframeLinewidth*De()),gt.setMode(I.LINES)):gt.setMode(I.TRIANGLES);else if(k.isLine){let Ne=W.linewidth;Ne===void 0&&(Ne=1),le.setLineWidth(Ne*De()),k.isLineSegments?gt.setMode(I.LINES):k.isLineLoop?gt.setMode(I.LINE_LOOP):gt.setMode(I.LINE_STRIP)}else k.isPoints?gt.setMode(I.POINTS):k.isSprite&&gt.setMode(I.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)vo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(_e.get("WEBGL_multi_draw"))gt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Ne=k._multiDrawStarts,It=k._multiDrawCounts,ct=k._multiDrawCount,Un=xe?P.get(xe).bytesPerElement:1,Vr=ve.get(W).currentProgram.getUniforms();for(let Fn=0;Fn<ct;Fn++)Vr.setValue(I,"_gl_DrawID",Fn),gt.render(Ne[Fn]/Un,It[Fn])}else if(k.isInstancedMesh)gt.renderInstances(nt,Nt,k.count);else if(G.isInstancedBufferGeometry){let Ne=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,It=Math.min(G.instanceCount,Ne);gt.renderInstances(nt,Nt,It)}else gt.render(nt,Nt)};function _t(E,O,G){E.transparent===!0&&E.side===Ct&&E.forceSinglePass===!1?(E.side=Bt,E.needsUpdate=!0,gc(E,O,G),E.side=kn,E.needsUpdate=!0,gc(E,O,G),E.side=Ct):gc(E,O,G)}this.compile=function(E,O,G=null){G===null&&(G=E),p=Me.get(G),p.init(O),_.push(p),G.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),E!==G&&E.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let W=new Set;return E.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ie=k.material;if(ie)if(Array.isArray(ie))for(let de=0;de<ie.length;de++){let be=ie[de];_t(be,G,k),W.add(be)}else _t(ie,G,k),W.add(ie)}),p=_.pop(),W},this.compileAsync=function(E,O,G=null){let W=this.compile(E,O,G);return new Promise(k=>{function ie(){if(W.forEach(function(de){ve.get(de).currentProgram.isReady()&&W.delete(de)}),W.size===0){k(E);return}setTimeout(ie,10)}_e.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let ht=null;function Ji(E){ht&&ht(E)}function Pi(){Ks.stop()}function Jf(){Ks.start()}let Ks=new Tg;Ks.setAnimationLoop(Ji),typeof self<"u"&&Ks.setContext(self),this.setAnimationLoop=function(E){ht=E,se.setAnimationLoop(E),E===null?Ks.stop():Ks.start()},se.addEventListener("sessionstart",Pi),se.addEventListener("sessionend",Jf),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(O),O=se.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,O,R),p=Me.get(E,_.length),p.init(O),_.push(p),J.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),at.setFromProjectionMatrix(J,vi,O.reversedDepth),Y=this.localClippingEnabled,je=oe.init(this.clippingPlanes,Y),m=X.get(E,x.length),m.init(),x.push(m),se.enabled===!0&&se.isPresenting===!0){let ie=y.xr.getDepthSensingMesh();ie!==null&&Qh(ie,O,-1/0,y.sortObjects)}Qh(E,O,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ee,ae),$=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,$&&Ae.addToRenderList(m,E),this.info.render.frame++,je===!0&&oe.beginShadows();let G=p.state.shadowsArray;Te.render(G,E,O),je===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,k=m.transmissive;if(p.setupLights(),O.isArrayCamera){let ie=O.cameras;if(k.length>0)for(let de=0,be=ie.length;de<be;de++){let xe=ie[de];$f(W,k,E,xe)}$&&Ae.render(E);for(let de=0,be=ie.length;de<be;de++){let xe=ie[de];jf(m,E,xe,xe.viewport)}}else k.length>0&&$f(W,k,E,O),$&&Ae.render(E),jf(m,E,O);R!==null&&w===0&&(ze.updateMultisampleRenderTarget(R),ze.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(y,E,O),ue.resetDefaultState(),M=-1,b=null,_.pop(),_.length>0?(p=_[_.length-1],je===!0&&oe.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Qh(E,O,G,W){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)G=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||at.intersectsSprite(E)){W&&Ue.setFromMatrixPosition(E.matrixWorld).applyMatrix4(J);let de=z.update(E),be=E.material;be.visible&&m.push(E,de,be,G,Ue.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||at.intersectsObject(E))){let de=z.update(E),be=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ue.copy(E.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Ue.copy(de.boundingSphere.center)),Ue.applyMatrix4(E.matrixWorld).applyMatrix4(J)),Array.isArray(be)){let xe=de.groups;for(let Fe=0,ke=xe.length;Fe<ke;Fe++){let Ie=xe[Fe],nt=be[Ie.materialIndex];nt&&nt.visible&&m.push(E,de,nt,G,Ue.z,Ie)}}else be.visible&&m.push(E,de,be,G,Ue.z,null)}}let ie=E.children;for(let de=0,be=ie.length;de<be;de++)Qh(ie[de],O,G,W)}function jf(E,O,G,W){let k=E.opaque,ie=E.transmissive,de=E.transparent;p.setupLightsView(G),je===!0&&oe.setGlobalState(y.clippingPlanes,G),W&&le.viewport(C.copy(W)),k.length>0&&mc(k,O,G),ie.length>0&&mc(ie,O,G),de.length>0&&mc(de,O,G),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function $f(E,O,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new rn(1,1,{generateMipmaps:!0,type:_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float")?_n:yi,minFilter:xn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));let ie=p.state.transmissionRenderTarget[W.id],de=W.viewport||C;ie.setSize(de.z*y.transmissionResolutionScale,de.w*y.transmissionResolutionScale);let be=y.getRenderTarget(),xe=y.getActiveCubeFace(),Fe=y.getActiveMipmapLevel();y.setRenderTarget(ie),y.getClearColor(B),V=y.getClearAlpha(),V<1&&y.setClearColor(16777215,.5),y.clear(),$&&Ae.render(G);let ke=y.toneMapping;y.toneMapping=vs;let Ie=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),je===!0&&oe.setGlobalState(y.clippingPlanes,W),mc(E,G,W),ze.updateMultisampleRenderTarget(ie),ze.updateRenderTargetMipmap(ie),_e.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let mt=0,Nt=O.length;mt<Nt;mt++){let St=O[mt],gt=St.object,Ne=St.geometry,It=St.material,ct=St.group;if(It.side===Ct&&gt.layers.test(W.layers)){let Un=It.side;It.side=Bt,It.needsUpdate=!0,Qf(gt,G,W,Ne,It,ct),It.side=Un,It.needsUpdate=!0,nt=!0}}nt===!0&&(ze.updateMultisampleRenderTarget(ie),ze.updateRenderTargetMipmap(ie))}y.setRenderTarget(be,xe,Fe),y.setClearColor(B,V),Ie!==void 0&&(W.viewport=Ie),y.toneMapping=ke}function mc(E,O,G){let W=O.isScene===!0?O.overrideMaterial:null;for(let k=0,ie=E.length;k<ie;k++){let de=E[k],be=de.object,xe=de.geometry,Fe=de.group,ke=de.material;ke.allowOverride===!0&&W!==null&&(ke=W),be.layers.test(G.layers)&&Qf(be,O,G,xe,ke,Fe)}}function Qf(E,O,G,W,k,ie){E.onBeforeRender(y,O,G,W,k,ie),E.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),k.onBeforeRender(y,O,G,W,E,ie),k.transparent===!0&&k.side===Ct&&k.forceSinglePass===!1?(k.side=Bt,k.needsUpdate=!0,y.renderBufferDirect(G,O,W,k,E,ie),k.side=kn,k.needsUpdate=!0,y.renderBufferDirect(G,O,W,k,E,ie),k.side=Ct):y.renderBufferDirect(G,O,W,k,E,ie),E.onAfterRender(y,O,G,W,k,ie)}function gc(E,O,G){O.isScene!==!0&&(O=Ee);let W=ve.get(E),k=p.state.lights,ie=p.state.shadowsArray,de=k.state.version,be=q.getParameters(E,k.state,ie,O,G),xe=q.getProgramCacheKey(be),Fe=W.programs;W.environment=E.isMeshStandardMaterial?O.environment:null,W.fog=O.fog,W.envMap=(E.isMeshStandardMaterial?st:Pt).get(E.envMap||W.environment),W.envMapRotation=W.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Fe===void 0&&(E.addEventListener("dispose",j),Fe=new Map,W.programs=Fe);let ke=Fe.get(xe);if(ke!==void 0){if(W.currentProgram===ke&&W.lightsStateVersion===de)return tp(E,be),ke}else be.uniforms=q.getUniforms(E),E.onBeforeCompile(be,y),ke=q.acquireProgram(be,xe),Fe.set(xe,ke),W.uniforms=be.uniforms;let Ie=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ie.clippingPlanes=oe.uniform),tp(E,be),W.needsLights=rv(E),W.lightsStateVersion=de,W.needsLights&&(Ie.ambientLightColor.value=k.state.ambient,Ie.lightProbe.value=k.state.probe,Ie.directionalLights.value=k.state.directional,Ie.directionalLightShadows.value=k.state.directionalShadow,Ie.spotLights.value=k.state.spot,Ie.spotLightShadows.value=k.state.spotShadow,Ie.rectAreaLights.value=k.state.rectArea,Ie.ltc_1.value=k.state.rectAreaLTC1,Ie.ltc_2.value=k.state.rectAreaLTC2,Ie.pointLights.value=k.state.point,Ie.pointLightShadows.value=k.state.pointShadow,Ie.hemisphereLights.value=k.state.hemi,Ie.directionalShadowMap.value=k.state.directionalShadowMap,Ie.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ie.spotShadowMap.value=k.state.spotShadowMap,Ie.spotLightMatrix.value=k.state.spotLightMatrix,Ie.spotLightMap.value=k.state.spotLightMap,Ie.pointShadowMap.value=k.state.pointShadowMap,Ie.pointShadowMatrix.value=k.state.pointShadowMatrix),W.currentProgram=ke,W.uniformsList=null,ke}function ep(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=Do.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function tp(E,O){let G=ve.get(E);G.outputColorSpace=O.outputColorSpace,G.batching=O.batching,G.batchingColor=O.batchingColor,G.instancing=O.instancing,G.instancingColor=O.instancingColor,G.instancingMorph=O.instancingMorph,G.skinning=O.skinning,G.morphTargets=O.morphTargets,G.morphNormals=O.morphNormals,G.morphColors=O.morphColors,G.morphTargetsCount=O.morphTargetsCount,G.numClippingPlanes=O.numClippingPlanes,G.numIntersection=O.numClipIntersection,G.vertexAlphas=O.vertexAlphas,G.vertexTangents=O.vertexTangents,G.toneMapping=O.toneMapping}function iv(E,O,G,W,k){O.isScene!==!0&&(O=Ee),ze.resetTextureUnits();let ie=O.fog,de=W.isMeshStandardMaterial?O.environment:null,be=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:sn,xe=(W.isMeshStandardMaterial?st:Pt).get(W.envMap||de),Fe=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,ke=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ie=!!G.morphAttributes.position,nt=!!G.morphAttributes.normal,mt=!!G.morphAttributes.color,Nt=vs;W.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Nt=y.toneMapping);let St=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,gt=St!==void 0?St.length:0,Ne=ve.get(W),It=p.state.lights;if(je===!0&&(Y===!0||E!==b)){let mn=E===b&&W.id===M;oe.setState(W,E,mn)}let ct=!1;W.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==It.state.version||Ne.outputColorSpace!==be||k.isBatchedMesh&&Ne.batching===!1||!k.isBatchedMesh&&Ne.batching===!0||k.isBatchedMesh&&Ne.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ne.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ne.instancing===!1||!k.isInstancedMesh&&Ne.instancing===!0||k.isSkinnedMesh&&Ne.skinning===!1||!k.isSkinnedMesh&&Ne.skinning===!0||k.isInstancedMesh&&Ne.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ne.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ne.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ne.instancingMorph===!1&&k.morphTexture!==null||Ne.envMap!==xe||W.fog===!0&&Ne.fog!==ie||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==oe.numPlanes||Ne.numIntersection!==oe.numIntersection)||Ne.vertexAlphas!==Fe||Ne.vertexTangents!==ke||Ne.morphTargets!==Ie||Ne.morphNormals!==nt||Ne.morphColors!==mt||Ne.toneMapping!==Nt||Ne.morphTargetsCount!==gt)&&(ct=!0):(ct=!0,Ne.__version=W.version);let Un=Ne.currentProgram;ct===!0&&(Un=gc(W,O,k));let Vr=!1,Fn=!1,Jo=!1,Lt=Un.getUniforms(),Jn=Ne.uniforms;if(le.useProgram(Un.program)&&(Vr=!0,Fn=!0,Jo=!0),W.id!==M&&(M=W.id,Fn=!0),Vr||b!==E){le.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Lt.setValue(I,"projectionMatrix",E.projectionMatrix),Lt.setValue(I,"viewMatrix",E.matrixWorldInverse);let Tn=Lt.map.cameraPosition;Tn!==void 0&&Tn.setValue(I,re.setFromMatrixPosition(E.matrixWorld)),Se.logarithmicDepthBuffer&&Lt.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Lt.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),b!==E&&(b=E,Fn=!0,Jo=!0)}if(k.isSkinnedMesh){Lt.setOptional(I,k,"bindMatrix"),Lt.setOptional(I,k,"bindMatrixInverse");let mn=k.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),Lt.setValue(I,"boneTexture",mn.boneTexture,ze))}k.isBatchedMesh&&(Lt.setOptional(I,k,"batchingTexture"),Lt.setValue(I,"batchingTexture",k._matricesTexture,ze),Lt.setOptional(I,k,"batchingIdTexture"),Lt.setValue(I,"batchingIdTexture",k._indirectTexture,ze),Lt.setOptional(I,k,"batchingColorTexture"),k._colorsTexture!==null&&Lt.setValue(I,"batchingColorTexture",k._colorsTexture,ze));let jn=G.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&te.update(k,G,Un),(Fn||Ne.receiveShadow!==k.receiveShadow)&&(Ne.receiveShadow=k.receiveShadow,Lt.setValue(I,"receiveShadow",k.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Jn.envMap.value=xe,Jn.flipEnvMap.value=xe.isCubeTexture&&xe.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&O.environment!==null&&(Jn.envMapIntensity.value=O.environmentIntensity),Fn&&(Lt.setValue(I,"toneMappingExposure",y.toneMappingExposure),Ne.needsLights&&sv(Jn,Jo),ie&&W.fog===!0&&Q.refreshFogUniforms(Jn,ie),Q.refreshMaterialUniforms(Jn,W,H,Z,p.state.transmissionRenderTarget[E.id]),Do.upload(I,ep(Ne),Jn,ze)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Do.upload(I,ep(Ne),Jn,ze),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Lt.setValue(I,"center",k.center),Lt.setValue(I,"modelViewMatrix",k.modelViewMatrix),Lt.setValue(I,"normalMatrix",k.normalMatrix),Lt.setValue(I,"modelMatrix",k.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let mn=W.uniformsGroups;for(let Tn=0,eu=mn.length;Tn<eu;Tn++){let Js=mn[Tn];Ye.update(Js,Un),Ye.bind(Js,Un)}}return Un}function sv(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function rv(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,O,G){let W=ve.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),ve.get(E.texture).__webglTexture=O,ve.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:G,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){let G=ve.get(E);G.__webglFramebuffer=O,G.__useDefaultFramebuffer=O===void 0};let ov=I.createFramebuffer();this.setRenderTarget=function(E,O=0,G=0){R=E,S=O,w=G;let W=!0,k=null,ie=!1,de=!1;if(E){let xe=ve.get(E);if(xe.__useDefaultFramebuffer!==void 0)le.bindFramebuffer(I.FRAMEBUFFER,null),W=!1;else if(xe.__webglFramebuffer===void 0)ze.setupRenderTarget(E);else if(xe.__hasExternalTextures)ze.rebindTextures(E,ve.get(E.texture).__webglTexture,ve.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ie=E.depthTexture;if(xe.__boundDepthTexture!==Ie){if(Ie!==null&&ve.has(Ie)&&(E.width!==Ie.image.width||E.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(E)}}let Fe=E.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(de=!0);let ke=ve.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ke[O])?k=ke[O][G]:k=ke[O],ie=!0):E.samples>0&&ze.useMultisampledRTT(E)===!1?k=ve.get(E).__webglMultisampledFramebuffer:Array.isArray(ke)?k=ke[G]:k=ke,C.copy(E.viewport),D.copy(E.scissor),U=E.scissorTest}else C.copy(ge).multiplyScalar(H).floor(),D.copy(Be).multiplyScalar(H).floor(),U=rt;if(G!==0&&(k=ov),le.bindFramebuffer(I.FRAMEBUFFER,k)&&W&&le.drawBuffers(E,k),le.viewport(C),le.scissor(D),le.setScissorTest(U),ie){let xe=ve.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+O,xe.__webglTexture,G)}else if(de){let xe=O;for(let Fe=0;Fe<E.textures.length;Fe++){let ke=ve.get(E.textures[Fe]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Fe,ke.__webglTexture,G,xe)}}else if(E!==null&&G!==0){let xe=ve.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,xe.__webglTexture,G)}M=-1},this.readRenderTargetPixels=function(E,O,G,W,k,ie,de,be=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=ve.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&de!==void 0&&(xe=xe[de]),xe){le.bindFramebuffer(I.FRAMEBUFFER,xe);try{let Fe=E.textures[be],ke=Fe.format,Ie=Fe.type;if(!Se.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Se.textureTypeReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-W&&G>=0&&G<=E.height-k&&(E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+be),I.readPixels(O,G,W,k,Ce.convert(ke),Ce.convert(Ie),ie))}finally{let Fe=R!==null?ve.get(R).__webglFramebuffer:null;le.bindFramebuffer(I.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(E,O,G,W,k,ie,de,be=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=ve.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&de!==void 0&&(xe=xe[de]),xe)if(O>=0&&O<=E.width-W&&G>=0&&G<=E.height-k){le.bindFramebuffer(I.FRAMEBUFFER,xe);let Fe=E.textures[be],ke=Fe.format,Ie=Fe.type;if(!Se.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Se.textureTypeReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,nt),I.bufferData(I.PIXEL_PACK_BUFFER,ie.byteLength,I.STREAM_READ),E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+be),I.readPixels(O,G,W,k,Ce.convert(ke),Ce.convert(Ie),0);let mt=R!==null?ve.get(R).__webglFramebuffer:null;le.bindFramebuffer(I.FRAMEBUFFER,mt);let Nt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Jm(I,Nt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,nt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ie),I.deleteBuffer(nt),I.deleteSync(Nt),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,G=0){let W=Math.pow(2,-G),k=Math.floor(E.image.width*W),ie=Math.floor(E.image.height*W),de=O!==null?O.x:0,be=O!==null?O.y:0;ze.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,G,0,0,de,be,k,ie),le.unbindTexture()};let av=I.createFramebuffer(),cv=I.createFramebuffer();this.copyTextureToTexture=function(E,O,G=null,W=null,k=0,ie=null){ie===null&&(k!==0?(vo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=k,k=0):ie=0);let de,be,xe,Fe,ke,Ie,nt,mt,Nt,St=E.isCompressedTexture?E.mipmaps[ie]:E.image;if(G!==null)de=G.max.x-G.min.x,be=G.max.y-G.min.y,xe=G.isBox3?G.max.z-G.min.z:1,Fe=G.min.x,ke=G.min.y,Ie=G.isBox3?G.min.z:0;else{let jn=Math.pow(2,-k);de=Math.floor(St.width*jn),be=Math.floor(St.height*jn),E.isDataArrayTexture?xe=St.depth:E.isData3DTexture?xe=Math.floor(St.depth*jn):xe=1,Fe=0,ke=0,Ie=0}W!==null?(nt=W.x,mt=W.y,Nt=W.z):(nt=0,mt=0,Nt=0);let gt=Ce.convert(O.format),Ne=Ce.convert(O.type),It;O.isData3DTexture?(ze.setTexture3D(O,0),It=I.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(ze.setTexture2DArray(O,0),It=I.TEXTURE_2D_ARRAY):(ze.setTexture2D(O,0),It=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,O.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,O.unpackAlignment);let ct=I.getParameter(I.UNPACK_ROW_LENGTH),Un=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Vr=I.getParameter(I.UNPACK_SKIP_PIXELS),Fn=I.getParameter(I.UNPACK_SKIP_ROWS),Jo=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,St.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,St.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Fe),I.pixelStorei(I.UNPACK_SKIP_ROWS,ke),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ie);let Lt=E.isDataArrayTexture||E.isData3DTexture,Jn=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){let jn=ve.get(E),mn=ve.get(O),Tn=ve.get(jn.__renderTarget),eu=ve.get(mn.__renderTarget);le.bindFramebuffer(I.READ_FRAMEBUFFER,Tn.__webglFramebuffer),le.bindFramebuffer(I.DRAW_FRAMEBUFFER,eu.__webglFramebuffer);for(let Js=0;Js<xe;Js++)Lt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ve.get(E).__webglTexture,k,Ie+Js),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ve.get(O).__webglTexture,ie,Nt+Js)),I.blitFramebuffer(Fe,ke,de,be,nt,mt,de,be,I.DEPTH_BUFFER_BIT,I.NEAREST);le.bindFramebuffer(I.READ_FRAMEBUFFER,null),le.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(k!==0||E.isRenderTargetTexture||ve.has(E)){let jn=ve.get(E),mn=ve.get(O);le.bindFramebuffer(I.READ_FRAMEBUFFER,av),le.bindFramebuffer(I.DRAW_FRAMEBUFFER,cv);for(let Tn=0;Tn<xe;Tn++)Lt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,jn.__webglTexture,k,Ie+Tn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,jn.__webglTexture,k),Jn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,mn.__webglTexture,ie,Nt+Tn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,mn.__webglTexture,ie),k!==0?I.blitFramebuffer(Fe,ke,de,be,nt,mt,de,be,I.COLOR_BUFFER_BIT,I.NEAREST):Jn?I.copyTexSubImage3D(It,ie,nt,mt,Nt+Tn,Fe,ke,de,be):I.copyTexSubImage2D(It,ie,nt,mt,Fe,ke,de,be);le.bindFramebuffer(I.READ_FRAMEBUFFER,null),le.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Jn?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(It,ie,nt,mt,Nt,de,be,xe,gt,Ne,St.data):O.isCompressedArrayTexture?I.compressedTexSubImage3D(It,ie,nt,mt,Nt,de,be,xe,gt,St.data):I.texSubImage3D(It,ie,nt,mt,Nt,de,be,xe,gt,Ne,St):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ie,nt,mt,de,be,gt,Ne,St.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ie,nt,mt,St.width,St.height,gt,St.data):I.texSubImage2D(I.TEXTURE_2D,ie,nt,mt,de,be,gt,Ne,St);I.pixelStorei(I.UNPACK_ROW_LENGTH,ct),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Un),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Vr),I.pixelStorei(I.UNPACK_SKIP_ROWS,Fn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Jo),ie===0&&O.generateMipmaps&&I.generateMipmap(It),le.unbindTexture()},this.initRenderTarget=function(E){ve.get(E).__webglFramebuffer===void 0&&ze.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ze.setTextureCube(E,0):E.isData3DTexture?ze.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ze.setTexture2DArray(E,0):ze.setTexture2D(E,0),le.unbindTexture()},this.resetState=function(){S=0,w=0,R=null,le.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var Dt=(...i)=>new L(...i);function Fo(i=7){return()=>((i=Math.imul(1664525,i)+1013904223|0)>>>0)/4294967296}function Oo(i=1e3){let e=[],t=[],n=Fo(1307);for(let r=0;r<9300;r++){let o=Dt().setFromSphericalCoords(i,Math.acos(n()*2-1),n()*6.283185);e.push(...o.toArray());let a=.008+Math.pow(n(),8)*.95,l=n()>.4;t.push(a*(l?.76:1),a*.89,a*(l?1:.72))}let s=new ot;return s.setAttribute("position",new Ve(e,3)),s.setAttribute("color",new Ve(t,3)),new si(s,new Fs({sizeAttenuation:!1,size:1.25,vertexColors:!0,fog:!1}))}var _s;function Hi(){if(_s)return _s;let i=Fo(3691),e=256,t=new Uint8Array(e*e*4);for(let n=0;n<t.length;n++)t[n]=i()*256;return _s=new an(t,e,e,Yt),_s.wrapS=_s.wrapT=un,_s.minFilter=_s.magFilter=Tt,_s.needsUpdate=!0,_s}var Bo=`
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
`,Cg=`
varying vec3 pos,norm,localP;
void main(){
 pos=(modelMatrix*vec4(position,1.)).xyz;
 norm=normalize(mat3(modelMatrix)*normal);
 localP=normalize(position);
 gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}`;function Pg(i,e,t){let n=new Je({vertexShader:Cg,uniforms:{noiseTex:{value:Hi()},sun:{value:e.clone().normalize()},clock:{value:0}},fragmentShader:Bo+`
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
 }`}),s=new Ge(new Ht(i,192,112),n);if(!t){let r=new Ge(new Ht(i*1.022,192,112),new Je({vertexShader:Cg,side:Bt,transparent:!0,depthWrite:!1,blending:Cn,uniforms:n.uniforms,fragmentShader:`
  varying vec3 pos,norm;uniform vec3 sun;
  void main(){
   vec3 V=normalize(cameraPosition-pos),N=normalize(norm);
   float s=dot(N,V),alt=max(0.,1.022*sqrt(max(0.,1.-s*s))-1.);
   float light=.08+.92*smoothstep(-.22,.21,dot(normalize(N-V*s),normalize(sun)));
   vec3 c=mix(vec3(.34,.62,1.),vec3(.015,.15,.94),smoothstep(0.,.006,alt));
   gl_FragColor=vec4(c,light*exp(-alt*230.));
   #include <colorspace_fragment>
  }`}));s.add(r)}return s}var Rr=(i,e=Dt(.85,.46,.32))=>Pg(i,e,!1),Ig=(i,e=Dt(.72,.49,.33))=>Pg(i,e,!0);function Lg(i,e,t,n){let s=e.getObjectByName("Arboretum"),r=new za,o=new Ot(1,1);r.setIndex(o.index),r.setAttribute("position",o.attributes.position),r.setAttribute("uv",o.attributes.uv);let a=s.geometry.attributes.position,l=s.geometry.attributes.color,c=[],u=[],h=Fo(38626);for(let f=0;f<a.count;f++){if(h()<.24)continue;let g=.87+h()*3.22;c.push(a.getX(f),a.getY(f),a.getZ(f),g),u.push(l.getX(f),l.getY(f),l.getZ(f))}r.setAttribute("branch",new _i(new Float32Array(c),4)),r.setAttribute("tint",new _i(new Float32Array(u),3));let d=new Ge(r,new Je({uniforms:{time:t,noiseTex:{value:Hi()},angle:n},vertexShader:`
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
   }`}));d.frustumCulled=!1,i.add(d);for(let f of["Aegean","Recess","Travertine","Alabaster","Porcelain"]){let g=e.getObjectByName(f);if(!g)continue;let v=g.material,m=f==="Recess"||f==="Aegean";v.onBeforeCompile=p=>{p.uniforms.noiseTex={value:Hi()},p.vertexShader=`varying vec3 site;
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
    `:""}`)},v.customProgramCacheKey=()=>f}}var Cr=class i extends Ge{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new lt;let n=this,s=t.color!==void 0?new pe(t.color):new pe(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new ti,h=new L,d=new L,f=new L,g=new Pe,v=new L(0,0,-1),m=new Qe,p=new L,x=new L,_=new Qe,y=new Pe,A=this.camera,S=new rn(r,o,{samples:c,type:_n}),w=new Je({name:l.name!==void 0?l.name:"unspecified",uniforms:dh.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});w.uniforms.tDiffuse.value=S.texture,w.uniforms.color.value=s,w.uniforms.textureMatrix.value=y,this.material=w,this.onBeforeRender=function(R,M,b){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(b.matrixWorld),g.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),p.subVectors(d,f),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(d),g.extractRotation(b.matrixWorld),v.set(0,0,-1),v.applyMatrix4(g),v.add(f),x.subVectors(d,v),x.reflect(h).negate(),x.add(d),A.position.copy(p),A.up.set(0,1,0),A.up.applyMatrix4(g),A.up.reflect(h),A.lookAt(x),A.far=b.far,A.updateMatrixWorld(),A.projectionMatrix.copy(b.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(A.projectionMatrix),y.multiply(A.matrixWorldInverse),y.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,d),u.applyMatrix4(A.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let D=A.projectionMatrix;_.x=(Math.sign(m.x)+D.elements[8])/D.elements[0],_.y=(Math.sign(m.y)+D.elements[9])/D.elements[5],_.z=-1,_.w=(1+D.elements[10])/D.elements[14],m.multiplyScalar(2/m.dot(_)),D.elements[2]=m.x,D.elements[6]=m.y,D.elements[10]=m.z+1-a,D.elements[14]=m.w,n.visible=!1;let U=R.getRenderTarget(),B=R.xr.enabled,V=R.shadowMap.autoUpdate;R.xr.enabled=!1,R.shadowMap.autoUpdate=!1,R.setRenderTarget(S),R.state.buffers.depth.setMask(!0),R.autoClear===!1&&R.clear(),R.render(M,A),R.xr.enabled=B,R.shadowMap.autoUpdate=V,R.setRenderTarget(U);let F=b.viewport;F!==void 0&&R.state.viewport(F),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),n.material.dispose()}}};Cr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function WM(i){if(i.getAttribute("panelDepth"))return;let e=i.getAttribute("position"),t=i.index?.array,n=e.count,s=new Uint32Array(n);for(let c=0;c<n;c++)s[c]=c;function r(c){for(;s[c]!==c;)s[c]=s[s[c]],c=s[c];return c}if(t)for(let c=0;c<t.length;c+=3){let u=r(t[c]);s[r(t[c+1])]=u,s[r(t[c+2])]=u}else s.fill(0);let o=new Float32Array(n).fill(1/0),a=new Float32Array(n).fill(-1/0);for(let c=0;c<n;c++){let u=r(c),h=e.getY(c);o[u]=Math.min(o[u],h),a[u]=Math.max(a[u],h)}let l=new Float32Array(n*2);for(let c=0;c<n;c++){let u=s[c],h=e.getY(c);l[2*c]=(a[u]-h)*1e3,l[2*c+1]=(h-o[u])*1e3}i.setAttribute("panelDepth",new Rt(l,2))}var XM=`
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
 }`,qM=`
 // Flight direction is -Z. A faint buff along the streamlines softens
 // the forward edges of the carbon tiles, especially around the nose.
 vec2 path=vec2(finishP.x+.31*finishP.y,finishP.z);
 float fibre=finishNoise(path*vec2(7.3,1.2));
 float polish=finishNoise(path*vec2(.74,.28));
 float hot=.39+.61*(1.-smoothstep(-19.,4.,finishP.z));
 diffuseColor.rgb*=1.+hot*(.087*fibre+.079*polish);
 roughnessFactor+=hot*(.073*fibre+.054*polish);`,YM=`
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
 roughnessFactor+=bore*(.056*turn+.049*seam)+.033*heat;`,ZM=`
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
 roughnessFactor+=.103*run+.049*grain+.094*rim*rub;`,Dg=new WeakSet;function Ng(i,e){let t=i.material;if(!t?.isMeshStandardMaterial)return;let n=t.name,s,r,o;if(e==="halcyon")if(/Carbon ceramic|Woven graphite/.test(n))s="ceramic",r=qM;else if(/Compressor ring|Milled titanium|Iridium|Pale alloy|\bJet\b/.test(n))s="engine",r=YM;else return;else if(e==="meridian"){let c=n.match(/^(Duplex|Alloy|Iron|Porcelain|Primer|Basalt|Cement)/)?.[1];if(!c)return;WM(i.geometry),o=c==="Iron"||c==="Primer"?"vec3(.14,.24,.31)":c==="Porcelain"?"vec3(.12,.13,.15)":"vec3(.19,.21,.23)";let u=c==="Porcelain";s="runoff"+o,r=ZM.replace("RAIN_TINT",o).replace("RING_PERIOD",u?"120.":"90.").replace("FIRST_RING",u?"8120.":"8090.")}else return;if(Dg.has(t))return;Dg.add(t);let a=t.onBeforeCompile,l=t.customProgramCacheKey();t.customProgramCacheKey=()=>l+"-surface-"+s,t.onBeforeCompile=(c,u)=>{a.call(t,c,u);let h=o?`varying vec2 finishEdges;
`:"",d=o?`attribute vec2 panelDepth;
`:"",f=o?"finishP=position*1000.;finishEdges=panelDepth;":"finishP=position;";c.vertexShader=d+h+`varying vec3 finishP;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+f),c.fragmentShader=h+XM+`
`+c.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+r)}}function Od(i,e){if(e===hd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Po||e===Za){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Po)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var xh=class extends Bi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Wd(t)}),this.register(function(t){return new Xd(t)}),this.register(function(t){return new ef(t)}),this.register(function(t){return new tf(t)}),this.register(function(t){return new nf(t)}),this.register(function(t){return new Yd(t)}),this.register(function(t){return new Zd(t)}),this.register(function(t){return new Kd(t)}),this.register(function(t){return new Jd(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new jd(t)}),this.register(function(t){return new qd(t)}),this.register(function(t){return new Qd(t)}),this.register(function(t){return new $d(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new sf(t)}),this.register(function(t){return new rf(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=ms.extractUrlBase(e);o=ms.resolveURL(c,this.path)}else o=ms.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new To(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===kg){try{o[et.KHR_BINARY_GLTF]=new of(e)}catch(h){s&&s(h);return}r=JSON.parse(o[et.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new ff(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case et.KHR_MATERIALS_UNLIT:o[h]=new Hd;break;case et.KHR_DRACO_MESH_COMPRESSION:o[h]=new af(r,this.dracoLoader);break;case et.KHR_TEXTURE_TRANSFORM:o[h]=new cf;break;case et.KHR_MESH_QUANTIZATION:o[h]=new lf;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function KM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Vd=class{constructor(e){this.parser=e,this.name=et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new pe(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],sn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Gt(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ki(u),c.distance=h;break;case"spot":c=new xr(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Gi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Hd=class{constructor(){this.name=et.KHR_MATERIALS_UNLIT}getMaterialType(){return Vt}extendParams(e,t,n){let s=[];e.color=new pe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],sn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,qt))}return Promise.all(s)}},Gd=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Wd=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Le(a,a)}return Promise.all(r)}},Xd=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},qd=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Yd=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new pe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],sn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,qt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Zd=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Kd=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new pe().setRGB(a[0],a[1],a[2],sn),Promise.all(r)}},Jd=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},jd=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new pe().setRGB(a[0],a[1],a[2],sn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,qt)),Promise.all(r)}},$d=class{constructor(e){this.parser=e,this.name=et.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Qd=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},ef=class{constructor(e){this.parser=e,this.name=et.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},tf=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},nf=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},sf=class{constructor(e){this.name=et.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},rf=class{constructor(e){this.name=et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==oi.TRIANGLES&&c.mode!==oi.TRIANGLE_STRIP&&c.mode!==oi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let g of h){let v=new Pe,m=new L,p=new wn,x=new L(1,1,1),_=new vn(g.geometry,g.material,d);for(let y=0;y<d;y++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,y),l.SCALE&&x.fromBufferAttribute(l.SCALE,y),_.setMatrixAt(y,v.compose(m,p,x));for(let y in l)if(y==="_COLOR_0"){let A=l[y];_.instanceColor=new _i(A.array,A.itemSize,A.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,l[y]);pt.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),f.push(_)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},kg="glTF",Ja=12,Ug={JSON:1313821514,BIN:5130562},of=class{constructor(e){this.name=et.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ja),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==kg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ja,r=new DataView(e,Ja),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Ug.JSON){let c=new Uint8Array(e,Ja+o,a);this.content=n.decode(c)}else if(l===Ug.BIN){let c=Ja+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},af=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=uf[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=uf[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=ko[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let g in f.attributes){let v=f.attributes[g],m=l[g];m!==void 0&&(v.normalized=m)}h(f)},a,c,sn,d)})})}},cf=class{constructor(){this.name=et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},lf=class{constructor(){this.name=et.KHR_MESH_QUANTIZATION}},_h=class extends us{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,g=e*c,v=g-c,m=-2*f+3*d,p=f-d,x=1-m,_=p-d+h;for(let y=0;y!==a;y++){let A=o[v+y+a],S=o[v+y+l]*u,w=o[g+y+a],R=o[g+y]*u;r[y]=x*A+_*S+m*w+p*R}return r}},JM=new wn,hf=class extends _h{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return JM.fromArray(r).normalize().toArray(r),r}},oi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ko={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Fg={9728:nn,9729:Tt,9984:Pl,9985:Ao,9986:Mr,9987:xn},Og={33071:Li,33648:po,10497:un},Bd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},uf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Bs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},jM={CUBICSPLINE:void 0,LINEAR:hr,STEP:lr},kd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function $M(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ni({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:kn})),i.DefaultMaterial}function Pr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Gi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function QM(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function eb(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function tb(i){let e,t=i.extensions&&i.extensions[et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+zd(t.attributes):e=i.indices+":"+zd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+zd(i.targets[n]);return e}function zd(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function df(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function nb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var ib=new Pe,ff=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new KM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Ba(this.options.manager):this.textureLoader=new Va(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new To(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Pr(r,a,s),Gi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[et.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(ms.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Bd[s.type],a=ko[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Rt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Bd[s.type],c=ko[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,v,m;if(f&&f!==h){let p=Math.floor(d/f),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,_=t.cache.get(x);_||(v=new c(a,p*f,s.count*f/u),_=new fr(v,f/u),t.cache.add(x,_)),m=new Us(_,l,d%f/u,g)}else a===null?v=new c(s.count*l):v=new c(a,d,s.count*l),m=new Rt(v,l,g);if(s.sparse!==void 0){let p=Bd.SCALAR,x=ko[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,A=new x(o[1],_,s.sparse.count*p),S=new c(o[2],y,s.sparse.count*l);a!==null&&(m=new Rt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let w=0,R=A.length;w<R;w++){let M=A[w];if(m.setX(M,S[w*l]),l>=2&&m.setY(M,S[w*l+1]),l>=3&&m.setZ(M,S[w*l+2]),l>=4&&m.setW(M,S[w*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=Fg[d.magFilter]||Tt,u.minFilter=Fg[d.minFilter]||xn,u.wrapS=Og[d.wrapS]||un,u.wrapT=Og[d.wrapT]||un,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==nn&&u.minFilter!==Tt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(v){let m=new $t(v);m.needsUpdate=!0,d(m)}),t.load(ms.resolveURL(h,r.path),g,void 0,f)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),Gi(h,o),h.userData.mimeType=o.mimeType||nb(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[et.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[et.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[et.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Fs,Qt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new So,Qt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ni}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[et.KHR_MATERIALS_UNLIT]){let h=s[et.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new pe(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],sn),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,qt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ct);let u=r.alphaMode||kd.OPAQUE;if(u===kd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===kd.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Vt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Le(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Vt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Vt){let h=r.emissiveFactor;a.emissive=new pe().setRGB(h[0],h[1],h[2],sn)}return r.emissiveTexture!==void 0&&o!==Vt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,qt)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Gi(h,r),t.associations.set(h,{materials:e}),r.extensions&&Pr(s,h,r),h})}createUniqueName(e){let t=vt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Bg(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=tb(c),h=s[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[et.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Bg(new ot,c,t),s[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?$M(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,g=u.length;f<g;f++){let v=u[f],m=o[f],p,x=c[f];if(m.mode===oi.TRIANGLES||m.mode===oi.TRIANGLE_STRIP||m.mode===oi.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Ea(v,x):new Ge(v,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===oi.TRIANGLE_STRIP?p.geometry=Od(p.geometry,Za):m.mode===oi.TRIANGLE_FAN&&(p.geometry=Od(p.geometry,Po));else if(m.mode===oi.LINES)p=new Ca(v,x);else if(m.mode===oi.LINE_STRIP)p=new pr(v,x);else if(m.mode===oi.LINE_LOOP)p=new Pa(v,x);else if(m.mode===oi.POINTS)p=new si(v,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&eb(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Gi(p,r),m.extensions&&Pr(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Pr(s,h[0],r),h[0];let d=new Ft;r.extensions&&Pr(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new lt(md.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ps(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Gi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let d=new Pe;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ra(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],g=s.samplers[f.sampler],v=f.target,m=v.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,x=s.parameters!==void 0?s.parameters[g.output]:g.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",x)),c.push(g),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],g=h[2],v=h[3],m=h[4],p=[];for(let _=0,y=d.length;_<y;_++){let A=d[_],S=f[_],w=g[_],R=v[_],M=m[_];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let b=n._createAnimationTracks(A,S,w,R,M);if(b)for(let C=0;C<b.length;C++)p.push(b[C])}let x=new Oa(r,void 0,p);return Gi(x,s),x})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,ib)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Mo:c.length>1?u=new Ft:c.length===1?u=c[0]:u=new pt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Gi(u,r),r.extensions&&Pr(n,u,r),r.matrix!==void 0){let h=new Pe;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Ft;n.name&&(r.name=s.createUniqueName(n.name)),Gi(r,n),n.extensions&&Pr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof Qt||d instanceof $t)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];Bs[r.path]===Bs.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(Bs[r.path]){case Bs.weights:c=Ui;break;case Bs.rotation:c=Fi;break;case Bs.translation:case Bs.scale:c=Oi;break;default:switch(n.itemSize){case 1:c=Ui;break;case 2:case 3:default:c=Oi;break}break}let u=s.interpolation!==void 0?jM[s.interpolation]:hr,h=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let g=new c(l[d]+"."+Bs[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=df(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Fi?hf:_h;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function sb(i,e,t){let n=e.attributes,s=new zn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),a.normalized){let u=df(ko[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new L,l=new L;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let v=df(ko[d.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new An;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Bg(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=uf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return it.workingColorSpace!==sn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${it.workingColorSpace}" not supported.`),Gi(i,e),sb(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?QM(i,e.targets,t):i})}var Si={};async function zg(){let i=new xh;await Promise.all(Object.entries(packedMeshes).map(async([e,t])=>{let n=t,s=new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip")),{scene:r}=await i.parseAsync(await new Response(s).arrayBuffer(),"");r.updateMatrixWorld(),r.traverse(o=>{o.isMesh&&(o.castShadow=o.receiveShadow=!0,(e==="halcyon"||e==="meridian")&&Ng(o,e))}),Si[e]=r,delete packedMeshes[e]}))}function Vg(i){let n=new Uint16Array(524288),s=new L,r=new L(1,.24,-.51).normalize();for(let c=0;c<512*256;c++){let u=(c%512+.5)*Math.PI*2/512-Math.PI,h=((Math.floor(c/512)+.5)/256-.5)*Math.PI;s.set(Math.cos(h)*Math.cos(u),Math.sin(h),Math.cos(h)*Math.sin(u));let d=Math.max(0,r.dot(s)),f=s.y,g=Math.exp(-Math.abs(f+.12)*12),v=f>0?.12*Math.exp(-f*2):.48*Math.exp(-f*f),m=42*d**520+2.8*d**24,p=.13*Math.sin(u*4+Math.sin(h*8))**8,x=[.04+.3*v+g+m+p,.065+.74*v+g+m*.84+p,.12+1.38*v+1.15*g+m*.67+p,1];for(let _=0;_<4;_++)n[4*c+_]=Ma.toHalfFloat(x[_])}let o=new an(n,512,256,Yt,_n);o.mapping=wo,o.needsUpdate=!0;let a=new No(i),l=a.fromEquirectangular(o);return a.dispose(),o.dispose(),l.texture}var{sin:Pn,cos:Ti,PI:zo,exp:rb}=Math,Hn=er.r,Vo=2*zo*Hn,ob=Vo/8,pf=Dt(1,0,0),mf=[["Mirror Lake","A fleet of little sails crosses the drinking-water reservoir."],["The Forum","The public library opens onto a circular square. The tall buildings across the green are homes."],["The Nurseries","Under the glass roofs, gardeners keep a living collection of seeds from Earth."],["The Harvest","The growing terraces run across the slope. A single train gathers the harvest."],["The Grove","The cherry trees here began with one passenger\u2019s packet of seeds."],["Sunport","People arrive along the axis, then descend through the towers to the inhabited rim."],["The Highlands","Conifers hold the soil around the headwaters. Looking straight up, you can see the nurseries."],["The Upper City","The theatre opens to the sky. On the far side of the wheel, the grain is turning gold."]],ys=Vo,ja=(i,e,t)=>Dt(i,Hn-(Hn-t)*Ti(e/Hn),-(Hn-t)*Pn(e/Hn)),yh=i=>Dt(0,Ti(i/Hn),Pn(i/Hn));function Mh(i,e){return(i-e*ob+Vo*2.5)%Vo-Vo/2}var Ir=(i,e,t)=>rb(-((Mh(i,e)/t)**2)),Hg=Dt(-.85,.474,-.56).normalize();function ab(i,e,t){let n=new Ge(new Ht(1,32,18),new Je({depthWrite:!1,side:Bt,uniforms:{time:e,sun:{value:Hg},angle:t,noiseTex:{value:Hi()}},vertexShader:"varying vec3 ray;void main(){ray=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*ray,1.);gl_Position=p.xyww;}",fragmentShader:Bo+`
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
   }`}));n.frustumCulled=!1,n.renderOrder=-200,i.add(n)}function cb(i){let e=[],t=new ii(3.46,2.91,11.6),n=new Ni({color:16775654}),s=new Ni({color:1258569,metalness:.48,roughness:.19}),r=new Vt({color:new pe(3.6,2.1,1)}),o=new Ht(1,24,14),a=l=>ja(106+10*Ti(4*l/Hn),l,35+5*Ti(5*l/Hn)+12*Ir(l,6,190));for(let l=0;l<4;l++)for(let c=0;c<6;c++){let u=new Ft;for(let[h,d,f]of[[n,1,0],[s,.47,.15],[r,.051,-.62]]){let g=new Ge(t,h);g.position.y=f,g.scale.set(d===1?1:1.019,d,d===1?1:.96),u.add(g)}if(c===0||c===5){let h=new Ge(o,n);h.position.z=c?5.62:-5.62,h.scale.set(1.72,1.455,4.2),u.add(h)}i.add(u),e.push(h=>{let d=h*24+l*Vo/4-c*12.86;u.position.copy(a(d)),u.up.copy(yh(d)),u.lookAt(a(d-4))})}return l=>e.forEach(c=>c(l))}function lb(i){let e=new Ft,t=[],n=Fo(984),s=new Vt({color:16774873,side:Ct}),r=new ot;r.setAttribute("position",new Ve([0,0,-.27,1.23,.07,.16,.34,0,.12,.34,0,.12,0,0,.25,0,0,-.27],3));for(let o=0;o<35;o++){let a=new Ft,l=[];for(let d of[-1,1]){let f=new Ge(r,s);f.scale.x=d,a.add(f),l.push(f)}let c=n()*41,u=n()*64,h=n()*8;e.add(a),t.push(d=>{let f=u+d*8+45,g=38-1.1*d+2*c-40;a.position.copy(ja(g,f,10+.39*c+4*Pn(d*.43+h))),a.rotation.set(f/Hn,-.16,.19*Ti(d*.39+h));for(let v of l)v.rotation.z=v.scale.x*(.23+.35*Pn(d*6.5+h*9)*Math.max(0,Pn(.8*d+h)))})}return i.add(e),o=>t.forEach(a=>a(o%68))}function hb(i,e,t){let n=new Cr(new Ot,{textureWidth:768,textureHeight:432,multisample:0}),s=new Pe,r={value:new L};e.material=new Je({uniforms:{noiseTex:{value:Hi()},time:t,projection:{value:s},reflection:{value:n.getRenderTarget().texture},light:r},vertexShader:`
 varying vec3 pt;void main(){pt=position;gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);}`,fragmentShader:Bo+`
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
 }`}),e.castShadow=!1;let o=0;return e.onBeforeRender=(a,l,c)=>{e.visible&&(e.visible=!1,n.onBeforeRender(a,l,c),s.copy(n.material.uniforms.textureMatrix.value).multiply(new Pe().copy(n.matrixWorld).invert()),e.visible=!0)},(a,l)=>{o=a+26;let c=Math.min(Math.abs(Mh(a,0)),Math.abs(Mh(a,5)),Math.abs(Mh(a,7)));e.visible=!0,n.position.copy(ja(0,o,0)),n.rotation.x=-zo/2+o/Hn,n.updateMatrixWorld(),r.value.copy(l)}}function Gg(){let i=new on,e=new lt(63,1,.34,4800),t=Si.garden;i.add(t);let n={value:0},s={value:0};ab(i,n,s),Lg(i,t,n,s),i.fog=new cs(8031904,.00143);let r=Rr(590,Dt(-1,.29,-.42)),o=Oo(2500);Object.assign(o.material,{transparent:!0,depthWrite:!1,blending:Cn}),i.add(r,o);let a=new Gt(16768940,6.65);a.castShadow=!0,a.shadow.autoUpdate=!1,a.shadow.mapSize.set(2048,2048),Object.assign(a.shadow.camera,{left:-226,right:226,top:175,bottom:-180,near:1,far:860}),a.shadow.camera.updateProjectionMatrix(),a.shadow.normalBias=.08,a.shadow.bias=-122e-6;let l=new Vn(12509183,15504759,.74);i.add(a,a.target,l);let c=new Gt(16766876,.91);i.add(c,c.target);let u=cb(i),h=lb(i),d=hb(i,t.getObjectByName("Lagoon"),n);for(let v of["Living_soils","Arboretum","Grain"]){let m=t.getObjectByName(v);m&&(m.material.customProgramCacheKey=()=>"district/"+v,m.material.onBeforeCompile=p=>{p.uniforms.vegetation={value:Hi()},p.vertexShader=`varying vec3 acre;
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
   `)})}let f=Dt(),g=NaN;return{scene:i,camera:e,update(v,m,p,x,_){let y=x==="explore";n.value=v;let A=Math.min(1,v/18),S=y?_.walk:-105+430*A,w=S/Hn;s.value=w;let R=Pn(w*4+.6),M=y?59+24*R+10*Pn(w*7)-49*Ir(S,0,130):89-64*Math.sin(A*zo*.97)**2,b=y?_.lift:0,C=Math.max(13,39*Ir(S,1.26,64),39*Ir(S,2.56,64),39*Ir(S,5.18,64),39*Ir(S,7.62,64),15+10*Ir(S,6,170)),D=Math.min(110,Math.max(C,M+b)),U=y?8*Pn(w*3)+_.slide:-8+17*Ti(A*5.3),B=y?_.e:.035+.148*Pn(zo*A*1.73)-.105*Ti(A*zo*2)+.05*p,V=y?_.a:-.4+.64*Pn(A*zo*.53)+.09*m,F=Dt(-Pn(V)*Ti(B),Pn(B),-Ti(V)*Ti(B)).applyAxisAngle(pf,w);e.position.copy(ja(U,S,D)),e.up.copy(yh(S)),e.lookAt(F.add(e.position)),r.position.copy(Dt(1800,830,-2550).applyAxisAngle(pf,w+.06*Pn(.125*v))).add(e.position),r.rotation.y=.6+v*19e-5,o.position.copy(e.position),o.rotation.x=w+.121*Pn(.1*v),e.rotateZ(.094*Ti(2.8*w));let Z=f.copy(Hg).applyAxisAngle(pf,w);l.position.copy(yh(S)),c.position.copy(yh(S)).add(Dt(-1,0,0)),(!Number.isFinite(g)||Math.abs(g-S)>1.2)&&(g=S,a.target.position.copy(ja(0,S+60,19)),a.position.copy(a.target.position).addScaledVector(Z,412),a.shadow.needsUpdate=!0),d(S,Z),u(v),h(v)}}}var wi;function ub(){if(wi)return wi;let i=512,e=new Uint8Array(i*i*4),t=3199,n=()=>(t=t*16807%2147483647)/2147483647;for(let s=0;s<i;s++){let r=n(),o=n()<.056?1:0;for(let a=0;a<i;a++){let l=4*(a+i*s);e[l]=n()*255,e[l+1]=(r*.55+n()*.45)*255,e[l+2]=o*(.5+.5*Math.cos(a*.02455+r*28))**4*255,e[l+3]=255}}return wi=new an(e,i,i),wi.wrapS=wi.wrapT=un,wi.generateMipmaps=!0,wi.minFilter=xn,wi.magFilter=Tt,wi.anisotropy=4,wi.needsUpdate=!0,wi}var Wg=new WeakSet;function Xg(i){Wg.has(i)||(Wg.add(i),i.traverse(e=>{if(e.isMesh)for(let t of Array.isArray(e.material)?e.material:[e.material])!t?.isMeshStandardMaterial||t.transparent||t.normalMap||t.onBeforeCompile!==Qt.prototype.onBeforeCompile||(t.onBeforeCompile=n=>{n.uniforms.patinaMap={value:ub()},n.vertexShader=`varying vec3 objectPos;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 objectPos=position;`),n.fragmentShader=`varying vec3 objectPos; uniform sampler2D patinaMap;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
     vec2 p=objectPos.xy+vec2(.411,.817)*objectPos.z;
     vec3 streak=texture2D(patinaMap,p*vec2(.59,2.21)).rgb;
     vec2 marks=texture2D(patinaMap,p*.066).rg;
     float variation=dot(vec2(.5)-marks,vec2(.115,.084));
     diffuseColor.rgb*=1.-variation+dot(streak.rg-.5,vec2(.044,.062))-.079*streak.b;
    `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
     roughnessFactor=clamp(roughnessFactor+variation*1.6+(streak.g-.5)*.112+.169*streak.b,.061,1.);`)},t.needsUpdate=!0)}))}function qg(i,e,t){let n=new on,s=new ps(-1,1,1,-1,0,1),r=Array.from({length:5},()=>new rn(1,1,{depthBuffer:!1,type:_n})),o=new Le;e.depthTexture=new Os(e.width,e.height,Mi),t.depthTexture=new Os(t.width,t.height,Mi);let a={zMap:{value:e.depthTexture},clipInfo:{value:new Qe},ambient:{value:0},first:{value:e.texture},second:{value:t.texture},source:{value:null},stepSize:{value:o},exposure:{value:1},mixing:{value:0},isFirst:{value:0},clock:{value:0}};r.forEach((d,f)=>a["m"+f]={value:d.texture});let l=d=>new Je({uniforms:a,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D first,second,source,m0,m1,m2,m3,m4;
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
   c+=bloom*vec3(1.03,.99,.95);
   c*=1.05-.96*dot(d,d);
   c=max(vec3(0.),c*1.13-vec3(.0013));
   // Filmic shoulder. Keep the hue of the cool reflected light in the shadows.
   c=c*(1.+.14*c)/(1.+.92*c);
   float y=dot(c,vec3(.2126,.7152,.0722));
   c=mix(vec3(y),c,.985);
   c+=vec3(.0007,.0011,.0021)*(1.-smoothstep(.01,.23,y));
   gl_FragColor=vec4(max(vec3(0.),c),1.);
   #include <colorspace_fragment>
   gl_FragColor.rgb*=smoothstep(0.,1.,exposure);
   gl_FragColor.rgb+=(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)*.006;
  }`),h=new Ge(new Ot(2,2),c);return n.add(h),function(f,g,v=1){a.exposure.value=v;let m=f>.5?t:e,p=m.opticalCamera;if(a.zMap.value=m.depthTexture,a.ambient.value=p?(m.contactStrength||0)*Math.abs(1-2*f):0,p){let _=Math.tan(p.fov*Math.PI/360);a.clipInfo.value.set(p.near,p.far,_*p.aspect,_)}a.mixing.value=f,a.clock.value=g;let x=e;h.material=c;for(let _ of r)_.setSize(Math.max(1,x.width>>1),Math.max(1,x.height>>1)),a.isFirst.value=+(x===e),a.source.value=x.texture,o.set(.91/x.width,.91/x.height),i.setRenderTarget(_),i.render(n,s),x=_;h.material=u,i.setRenderTarget(null),i.render(n,s)}}var $a=new L;function ai(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;$a.copy(e),$a[n]=0,$a.normalize();let c=.5*o/(o+a),u=1-$a.angleTo(i)/l;return Math.sign($a[t])===1?u*c:a/(o+a)+c+c*(1-u)}var Qa=class i extends ii{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new L,c=new L,u=new L(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=h.length/6,v=new L,m=.5/o;for(let p=0,x=0;p<h.length;p+=3,x+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*r,h[p+1]=u.y*Math.sign(l.y)+c.y*r,h[p+2]=u.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/g)){case 0:v.set(1,0,0),f[x+0]=ai(v,c,"z","y",r,n),f[x+1]=1-ai(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),f[x+0]=1-ai(v,c,"z","y",r,n),f[x+1]=1-ai(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),f[x+0]=1-ai(v,c,"x","z",r,e),f[x+1]=ai(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),f[x+0]=1-ai(v,c,"x","z",r,e),f[x+1]=1-ai(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),f[x+0]=1-ai(v,c,"x","y",r,e),f[x+1]=1-ai(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),f[x+0]=ai(v,c,"x","y",r,e),f[x+1]=1-ai(v,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Gn=Math.PI*2,vf=i=>Math.max(0,Math.min(1,i)),gf=i=>{let e=vf(i);return e*e*(3-2*e)};function Ms(i,e,t,n=0,s=0,r=0){let o=new Ge(e,t);return o.position.set(n,s,r),i.add(o),o}function bh(i,e=0,t=0,n=0){let s=new Ft;return s.position.set(e,t,n),i.add(s),s}var yn=(i,e=3355443,t=42,n={})=>new hs({color:i,specular:e,shininess:t,...n}),xf=i=>new Vt({color:i}),db=(i,e,t=i,n=48)=>new ls(i,t,e,n).rotateX(Math.PI/2);function Yg(i){let e=new Map,t=new pt;function n(r,o,a,l,c,u=1,h=1,d=1,f=0,g=0,v=0){e.has(o)||e.set(o,new Map);let m=e.get(o);m.has(r)||m.set(r,[]),t.position.set(a,l,c),t.rotation.set(g,v,f,"ZXY"),t.scale.set(u,h,d),t.updateMatrix(),m.get(r).push(t.matrix.clone())}function s(){e.forEach((r,o)=>r.forEach((a,l)=>{let c=new vn(l,o,a.length);a.forEach((u,h)=>c.setMatrixAt(h,u)),i.add(c)})),e.clear()}return{add:n,flush:s}}function Ho(i,e,t,n=!1,s=!1){let r=[],o=[],a=[];for(let c=0;c<=i;c++)for(let u=0;u<=(s?e-1:e);u++){if(r.push(...t(c/i,u/e)),a.push(c/i,u/e),c>=i||u>=e)continue;let h=c*(s?e:e+1)+u,d=s&&u===e-1?h-u:h+1,f=h+(s?e:e+1),g=f+d-h;o.push(...n?[h,d,f,f,d,g]:[h,f,d,f,g,d])}let l=new ot;return l.setAttribute("position",new Ve(r,3)),l.setAttribute("uv",new Ve(a,2)),l.setIndex(o),l.computeVertexNormals(),l}function fb(){return new Je({transparent:!0,depthWrite:!1,blending:Cn,uniforms:{time:{value:0},power:{value:1}},vertexShader:`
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
      }`})}function Zg(){let i=Si.halcyon,e=bh(i),t=fb(),n=xf(new pe(3.45,3.78,4.2));n.transparent=!0,n.depthWrite=!1;for(let s of[-1,1]){let r=bh(e,s*2.46,0,21);Ms(r,new La(1.76,48),n,0,0,.01);for(let o of[1,.54]){let a=new ls(1.76*o,6.1*o,37*o,48,1,!0).rotateX(-Math.PI/2);Ms(r,a,t,0,0,18.5*o)}}return i.userData.exhaust=e,i.userData.update=(s,r=1)=>{e.visible=r>.002,n.opacity=gf(r*1.27),t.uniforms.time.value=s,t.uniforms.power.value=r;for(let o of e.children)o.scale.z=(.02+.98*r)*(.993+.007*Math.sin(17*s))},i}var pb=`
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
}`,mb=`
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
}`;function Kg(){let i=new on,e=new lt(44,1,.08,2700);i.background=new pe(5,4.4,3.9);let t=112,n=[],s=[],r=[];for(let c=0;c<=220;c++)for(let u=0;u<=t;u++){let h=(c-2)*12;if(n.push(u/t*Gn,0,h),s.push(34),c>0&&u>0){let d=c*(t+1)+u,f=d-1,g=d-t-1,v=g-1;r.push(v,g,f,f,g,d)}}let o=new ot;o.setAttribute("position",new Ve(n,3)),o.setAttribute("radius",new Ve(s,1)),o.setIndex(r);let a={startU:{value:0},rise:{value:0},track:{value:0},trackOffset:{value:0}},l=Ms(i,o,new Je({side:Ct,uniforms:a,vertexShader:pb,fragmentShader:mb}));return l.frustumCulled=!1,{scene:i,camera:e,update(c,u=0,h=0){let d=Qn(14+c),f=d.u,g=d.track-Xr,v=vf((g-di)/tr);a.startU.value=f,a.rise.value=v,a.track.value=g%12,a.trackOffset.value=g-g%12;let m=Math.sin(Math.PI*f)**2,p=Math.sin(Math.PI*v)**2,x=m*Math.sin(4.61*f);e.fov=52+6*m-26*p,e.position.set(1.89*x+.25*u,1.28-3.37*m+h*.27,0),e.lookAt(.34*x+u*4,2.49+12.2*m+h*3.2,-103),e.rotateZ(.251*x-.064*p+u*.021)}}}function gb(){let i=yn(594199,4343892,108);return i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 ref=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
      float strip=abs(abs(ref.x)-ref.y*.48);
      float lamp=(1.-smoothstep(.011,.045,strip))*smoothstep(.02,.17,ref.y);
      float glass=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);
      outgoingLight+=vec3(.052,.093,.146)*max(0.,ref.y)+vec3(.042,.079,.117)*glass;
      outgoingLight+=vec3(2.65,2.1,1.7)*lamp*max(0.,ref.y);
      outgoingLight+=vec3(.48,.19,.07)*exp(-abs(ref.y)*18.);
      #include <opaque_fragment>
    `)},i}function vb(i){let e=bh(i),t=Yg(e),n=new Qa(1,1,1,1,.163),s=new Ht(1,16,10),r=new Ht(1,32,18),o=yn(15328987,6448235,74),a=yn(16446169,6845824,54),l=yn(725273,2171434),c=yn(8881541,11444888,80),u=yn(1385526,526863,10),h=yn(14330734,14982751,57),d=yn(12106423,1513753,11),f=gb(),g=xf(16773065),v=db(1,1,1,20);function m(M,...b){t.add(n,M,...b)}function p(M,b,C,D,U,B,V,F=0){t.add(s,M,b,C,D,U,B,V,0,F)}let x=(M,b)=>Math.sign(M)*Math.pow(Math.abs(M),b);function _(M,b,C,D=6){let U=Ho(D,92,(B,V)=>{let F=M+(b-M)*B,Z=Math.cos(Gn*V),H=gf((Z+.07)/.75),ee=x(Math.sin(Gn*V),.57),ae=x(Z,.52),ge=.86+.15*Math.sin(1.89*F),Be=.09*(1-F)**3,rt=(.38+.079*H+.036*(1-Z*Z))*ge;return[ee*rt,-.141+(.4+.25*H-.052*ee**2)*F,(1.063-Be)*ae]},!1,!0);C.side=Ct,t.add(U,C,0,0,0)}_(0,.725,o,8),_(.725,.755,h,1),_(.755,.95,u,3),_(.95,.967,g,1),_(.967,1,h,1);let y=Ho(7,92,(M,b)=>{let C=Math.cos(Gn*b),D=x(Math.sin(Gn*b),.57),U=.38+.079*gf((C+.07)/.75)+.036*(1-C*C),B=Math.cos(.25*Gn*M);return[.86*U*D*B,-.141-.066*Math.sin(.25*Gn*M),.973*x(C,.52)*B]},!1,!0);t.add(y,o,0,0,0),m(o,0,-.051,0,.594,.181,1.818),m(u,0,.086,0,.686,.186,1.818),m(u,0,.184,.7,.53,.149,.39),m(u,0,.18,.879,.308,.286,.086);for(let M of[-1,1]){m(u,.306*M,.135,.251,.072,.157,1.128),m(u,.299*M,.218,.686,.092,.228,.409),m(c,.335*M,.218,-.012,.05,.047,.44),t.add(v,h,.384*M,-.043,0,.117,.117,.052,0,0,Math.PI/2),t.add(v,l,.411*M,-.043,0,.088,.088,.025,0,0,Math.PI/2),t.add(v,c,.421*M,-.043,0,.079,.079,.014,0,0,Math.PI/2),p(d,.113*M,.281,-.22,.118,.125,.272,-.19),p(d,.113*M,.273,-.61,.095,.102,.254,.207),p(l,.113*M,.321,-.433,.109,.108,.117),m(h,.113*M,.342,-.68,.133,.012,.025),m(l,.113*M,.31,-.865,.18,.278,.177),m(o,.113*M,.312,-.946,.174,.268,.033),m(c,.113*M,.4,-.819,.15,.025,.056),p(d,.251*M,.3,.357,.086,.109,.182),p(d,.251*M,.3,.103,.079,.09,.154,-.11),p(a,.257*M,.29,.439,.097,.117,.106),m(u,.257*M,.394,.439,.09,.015,.074),m(h,.257*M,.404,.439,.051,.011,.025),m(c,.257*M,.296,-.014,.146,.147,.042),p(u,.265*M,.299,-.096,.074,.057,.103);for(let b=0;b<4;b++)m(l,.22*M+b*.029*M,.3,-.157,.025,.064,.089,0,.36);m(l,.103*M,.449,.293,.057,.033,.45,0,-.1,.229*M),m(c,.116*M,.479,.343,.064,.019,.064,0,-.1,.229*M),m(h,.116*M,.489,.347,.049,.011,.026,0,-.1,.229*M),m(l,.128*M,.399,.075,.276,.042,.059,0,0,M*.13),m(u,.121*M,.43,.51,.074,.092,.12),t.add(v,l,.158*M,.394,.703,.081,.081,.05,0,0,Math.PI/2),t.add(v,c,.177*M,.394,.703,.066,.066,.035,0,0,Math.PI/2),t.add(v,a,.19*M,.394,.703,.051,.051,.02,0,0,Math.PI/2),m(g,.201*M,.391,.703,.004,.02,.045)}m(d,0,.307,.281,.409,.244,.55),p(d,0,.298,.009,.219,.105,.134),m(l,0,.361,.535,.298,.172,.078),t.add(r,a,0,.391,.723,.184,.19,.2),t.add(new Ht(1,32,14,0,Gn,0,1.484),l,0,.391,.723,.191,.199,.209,0,-.22),t.add(new Ht(1,32,14,0,Gn,0,1.403),f,0,.391,.723,.194,.201,.211,0,-.22),m(l,0,.349,.916,.112,.048,.016),m(c,0,.351,.929,.096,.032,.01),t.add(v,c,0,.425,.074,.064,.064,.049,0,Math.PI/2),t.add(v,h,0,.457,.074,.043,.043,.026,0,Math.PI/2),m(l,0,.439,.261,.105,.029,.112),m(c,0,.457,.26,.072,.019,.079),m(g,0,.468,.27,.055,.005,.014),t.flush();let A=[];for(let M of[...e.children]){let b=new vn(M.geometry,M.material,M.count*12);b.frustumCulled=!1,b.instanceMatrix.setUsage(dd);let C=Array.from({length:M.count},(D,U)=>{let B=new Pe;return M.getMatrixAt(U,B),B});e.remove(M),e.add(b),A.push({inst:b,poses:C})}let S=new Pe,w=new Pe,R=-10;return function(b){if(!(Math.abs(R-b)<15e-5)){R=b;for(let C=0;C<12;C++){S.makeRotationX(-b),S.setPosition((C%2?1:-1)*1.08,.568,5.725-2.29*Math.floor(C/2));for(let{inst:D,poses:U}of A)for(let B=0;B<U.length;B++)D.setMatrixAt(C*U.length+B,w.multiplyMatrices(S,U[B]))}for(let{inst:C}of A)C.instanceMatrix.needsUpdate=!0}}}function xb(i,e,t){let n={travel:e,sun:t},s=`
  varying vec3 P;
  void main(){P=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;function r(x){return new Je({uniforms:n,side:Ct,vertexShader:s,fragmentShader:`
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
  `),c=(x,_,y=1)=>[2.141*y*Math.cos(x),1.29+2.42*y*Math.sin(x),_];Ms(i,Ho(154,1,(x,_)=>c(x*Gn,-8.11+16.9*_)),o),Ms(i,Ho(1,1,(x,_)=>[(x-.5)*4.4,-.354,-8.1+16.85*_]),a),Ms(i,Ho(1,1,(x,_)=>[(x-.5)*4.5,-.45+4.26*_,-8.02]),l);let u=yn(9140064,14860940,59),h=yn(15123333,15976855,88),d=bh(i,0,1.307,-8.018);Ms(d,new gr(.818,.014,10,120),h),Ms(d,new gr(.781,.022,10,120),u),Ms(d,new gr(1.154,.008,10,120),h);let f=Yg(i);function g(x,_,y,A){let S=Ho(140,10,(w,R)=>{let M=Gn*w,b=R*Gn,C=.84+.17*Math.sin(M);return c(M,x+C*Math.cos(b)*_,.969+y/2.2+C*Math.sin(b)*_*.6)});A.side=Ct;for(let w=-3;w<=3;w++)f.add(S,A,0,0,w*2.29)}g(-.043,.095,.014,yn(11383990,8493474,37)),g(.017,.043,-.042,yn(3159356,12758164,67)),g(.035,.007,-.087,xf(new pe(.88,.556,.279))),g(.062,.026,-.033,yn(16380646,13803875,73));let v=yn(1516341,4473924,62),m=yn(14987371,9927506,75),p=new Qa(1,1,1,2,.21);for(let x=0;x<6;x++)for(let _ of[-1,1]){let y=5.725-x*2.29;f.add(p,v,1.08*_,-.12,y,.529,.51,.706),f.add(p,m,1.08*_,.093,y,.544,.022,.68),f.add(p,v,1.08*_,.259,y,.438,.416,.527)}f.flush()}function _b(i){let e=new Set;i.traverse(t=>{let n=t.material;if(!n?.isMeshPhongMaterial||e.has(n))return;e.add(n);let s=n.onBeforeCompile,r=n.customProgramCacheKey();n.customProgramCacheKey=()=>r+"-pearl",n.onBeforeCompile=(o,a)=>{s.call(n,o,a),o.fragmentShader=o.fragmentShader.replace("#include <opaque_fragment>",`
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
      `)}})}function yb(i){let e=10661,t=()=>(e=e*16807%2147483647)/2147483647,n=new ot,s={value:0},r=[];for(let a=0;a<318;a++)r.push((t()-.5)*3.33,t()*2.65+.297,11.8*t()-7.89);n.setAttribute("position",new Ve(r,3));let o=new si(n,new Je({transparent:!0,depthWrite:!1,blending:Cn,uniforms:{time:s},vertexShader:`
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
      }`}));return i.add(o),s}function Jg(){let i=new on,e=new lt(53,1,.027,40);i.background=new pe(198169);let t={value:0},n={value:.58},s=yb(i);xb(i,t,n);let r=vb(i);_b(i),i.add(new Vn(11785215,2301488,.379));let o=new Gt(16768175,1.93);o.position.set(-1.3,.83,-1.99),i.add(o);let a=new Gt(13363711,.77);a.position.set(-2,2.9,1.51),i.add(a);let l=new Gt(16760420,1.22);l.position.set(1.32,.14,-.345),i.add(l);let c=new ki(16764288,12.38,9);c.position.set(.06,1.3,-7.38),i.add(c);let u=new ki(16772038,2.85,5.33);return i.add(u),{scene:i,camera:e,update(h,d=0,f=0){let g=vf(h/14),v=Qn(h);r(Math.atan2(v.push,9.80665)),s.value=h,t.value=v.track/143,n.value=.43+.79*g,u.position.set(1.58*Math.cos(3.51*g),1.57,7-13*g),o.intensity=1.39+.87*g,l.intensity=.94+.47*Math.sin(2.53*t.value);let m=Math.sin(Math.PI*g)**2,p=Math.sin(Gn*g),x=7.35-g*11.24;e.fov=46.32+8.4*m,e.position.set(.527*p+.088*d,1.737+.685*m-.427*g+f*.079,x),e.lookAt(-.966*p+.45*d,1.384-.94*m+f*.335,x-3.28),e.rotateZ(-.025*p+.011*d)}}}var In=i=>(i=Ke(i),i*i*(3-2*i)),Wn=6,$g=12,Mb=12.1,Qg=13.75,e0=14.5;function jg(i,e,t,n,s,r,o){let a=s-e,l=Ke((i-e)/a),c=l*l,u=c*l;return(2*u-3*c+1)*t+(u-2*c+l)*a*n+(3*c-2*u)*r+(u-c)*a*o}var _f=i=>{let e=Qn(47+i);return Math.atan2(e.radial,e.airEast)-Math.PI/12*In(i/5.9)},t0=(i,e)=>(i(e)-i(e-1e-4))/1e-4,yf=i=>Qn(47+i).altitude/1e3,bb=_f(Wn),Sb=t0(_f,Wn),Tb=yf(Wn),wb=t0(yf,Wn),Ab=yf(e0),ec=[[0,0],[Wn,.09],[$g,7.8]];function Eb(i){let e=0;for(let s=1;s<ec.length;s++){let[r,o]=ec[s-1],[a,l]=ec[s],c=Ke(i-r,0,a-r);e+=(o+l)/2*c-(l-o)*(a-r)/(2*Math.PI)*Math.sin(Math.PI*c/(a-r))}let[t,n]=ec[ec.length-1];return e+n*Math.max(0,i-t)}var Rb=i=>In((i-Wn)/.8)*(1-In((i-$g+.5)/.5))+.55*In((i-Qg)/.3)*(1-In((i-e0+.3)/.3));function Sh(i,e=!1){let t=Qn(47+i),n=Math.PI,s=t.altitude/1e3,r=t.distance/1e3,o=t.t-Cb,a=e&&i>Wn?Wn+9*o/($n+.5):i,l=i<Wn?_f(i):e?t.pitch*(1-In((o-kt+4)/4)):jg(i,Wn,bb,Sb,Mb,0,0),c=e?In(o/.75)*(1-In((o-kt+.65)/.65))+.55*In((o-kt-Es)/.48)*(1-In((o-$n+.48)/.48)):Rb(i),u=i<Wn||e?s:jg(i,Wn,Tb,wb,Qg,Ab,0),h=In(a/7.8),d=In((a-3.9)/11.7),f=2.23-1.06*d,g=.035+.045*h+.133*d-.056*Math.sin(Math.PI*d),v=111-26*In(a/9.35)+29*In((a-9.35)/6.35),m=[0,-.55-1.55*h+2.1*d,-2.8*d],p=r+Math.max(0,o-$n)*t.airEast*6371/6571/1e3;return{roll:n,pitch:l,thrust:c,altitude:s,travel:r,height:u,scroll:e?p:Eb(i),az:f,el:g,d:v,focus:m}}var Cb=Qn(47+Wn).t;var Kw=Math.PI*2;function Pb(i){let e={noiseTex:{value:Hi()},height:{value:10},travel:{value:0},sunAngle:{value:.21},time:{value:0}},t=new Ge(new Ht(1,32,16),new Je({uniforms:e,side:Bt,depthWrite:!1,vertexShader:"varying vec3 ray;void main(){ray=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}",fragmentShader:Bo+`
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
  }`}));return t.frustumCulled=!1,t.renderOrder=-500,i.add(t),e}function n0(){let i=new on,e=new lt(48,1,.25,4e4),t=new Gt(16765843,4.7),n=new Gt(8634367,1.38);return t.position.set(-.9,.22,-1),n.position.set(.81,.17,.32),i.add(t,n,new Vn(12899583,10538751,1.05)),{scene:i,camera:e,u:Pb(i)}}function i0(){let{scene:i,camera:e,u:t}=n0(),n=new Ft;for(let s of Si.meridian.children)n.add(s.clone());return n.scale.setScalar(1e3),n.position.y=-8e3,i.add(n),i.fog=new cs(5402001,48e-6),{scene:i,camera:e,update(s,r,o){let a=Qn(31+s),l=s/16,c=s<0?a.altitude:a.height;t.sunAngle.value=.23,t.height.value=c/1e3,t.travel.value=0;let u=-.59+l*1.14,h=1660-1280*l+520*Math.exp(-l*13)+65*Math.sin(l*5.5);e.position.set(Math.sin(u)*h,c-8e3+215*Math.exp(-l*16),Math.cos(u)*h),e.lookAt(Math.sin(u+Math.PI-.52*Math.atan(.445*e.aspect)+r*.065)*h+e.position.x,e.position.y+h*(.19-l*.27+.064*o),Math.cos(u+Math.PI-.52*Math.atan(.445*e.aspect)+r*.065)*h+e.position.z),e.rotateZ(.14-.18*l)}}}function s0(){let{scene:i,camera:e,u:t}=n0(),n=Zg();return i.add(n),e.fov=37,{scene:i,camera:e,orbit:{radius:22,center:Dt()},markers:()=>[Dt(0,0,-21),Dt(-3.16,2.66,-7.2),Dt(12.39,2.65,15.18),Dt(2.46,0,21)].map(s=>n.localToWorld(s)),update(s,r,o,a,l,c){let u=Sh(s,c);n.rotation.set(u.pitch,0,u.roll,"YXZ"),n.userData.update(c?Qn(47+s).t:s,u.thrust),t.height.value=u.height,t.travel.value=u.scroll,t.sunAngle.value=.86;let h=u.d*Math.max(1,.91/e.aspect);e.position.setFromSphericalCoords(h,Math.PI/2-u.el-.055*o,u.az+.093*r),e.lookAt(...u.focus)}}}function r0(){let i=new on,e=new lt(4.35,1,50,48e4),t=Ig(1737.4,Dt(-.92,.18,.035));t.rotation.set(0,.73,.13),i.add(t,Oo(29e4));let n=Rr(6371,Dt(.32,.63,.49));return i.add(n),{scene:i,camera:e,update(s,r,o){let a=-.32+.014*s+.012*r;e.position.set(Math.sin(a)*1890,0,Math.cos(a)*1890);let l=Dt(Math.cos(a),0,-Math.sin(a)).multiplyScalar(.91926).addScaledVector(e.position.clone().normalize(),-.39365),c=e.position.clone().normalize().multiplyScalar(.91926).addScaledVector(Dt(Math.cos(a),0,-Math.sin(a)),.39365);e.up.copy(c),e.lookAt(e.position.clone().add(l).addScaledVector(c,.01+o*.004)),e.rotateZ(-.145),n.position.copy(e.position).addScaledVector(l,384400).addScaledVector(c,9510-1570*s),n.rotation.y=.5+.002*s}}}var{sin:Mt,cos:nc,abs:Ai,PI:Ah,exp:o0,max:Xn,min:Wo,hypot:Mf,floor:Wi}=Math,yt=i=>i<=0?0:i>=1?1:i*i*(3-2*i);function Eh(i){return()=>(i=i*16807%2147483647)/2147483647}var Ib=Eh(7001),a0=Uint8Array.from({length:256*256},()=>256*Ib()),ci=new an(a0,256,256,br);ci.wrapS=ci.wrapT=un;ci.magFilter=ci.minFilter=Tt;ci.needsUpdate=!0;var Th=(i,e)=>a0[(i&255)+((e&255)<<8)]/255;function wt(i,e){let t=Wi(i),n=Wi(e),s=yt(i-t),r=yt(e-n);return(1-s)*((1-r)*Th(t,n)+r*Th(t,n+1))+s*((1-r)*Th(t+1,n)+r*Th(t+1,n+1))}function wh(i,e,t=7){let n=0,s=.5;for(let r=0;r<t;r++){let o=1-Ai(wt(i,e)*2-1);n+=o*o*s,s*=.48;let a=i*1.61+e*1.33+10;e=e*1.61-i*1.33,i=a}return n}function Lb(i,e){let t=Mf(i,e);if(t<.43)return 8;let n=wh(i*.085+7,e*.082-14),s=Wo(t*.34,1),r=2.35+4.95*n,o=8-Xn(t-.42,0)*.57+(n-.52)*3.9*s+1.1*s*wh(i*.34,e*.34,3)-.49*s;return 8+yt((t-.43)/.41)*(Wo(7.99,Xn(r,o))-8)}function ic(i){return .48*Mt(.73*i)+.18*Mt(i*1.5+1)+.22*Mt(i*.24)}function Db(i,e){return Xn(0,Ai(i-ic(e))-.12-.087*wt(i*9,e*2)-.018*Mt(16*e))}var zs=-4.04,Go=[[.346,.635],[.233,.399],[.163,.321],[.099,.139],[.044,0]];function Lr(i,e){return .54*i+.014*Mt(54*i+e)+.009*Mt(121*i-2*e)+.006*Mt(207*i+3*e)+.013*(wt(i*194,e*16)-.5)}function tc(i,e){return e===4?0:.013*Mt(i*72-3*e)+.009*(wt(i*102,e*13)-.5)+.005*nc(i*179+e)}function bf(i){return .118*Mt(5*(i-.346))**2-.175*yt((i-.65)/.46)}function Nb(i,e){let t=e-zs;if(i<-.128||i>4.84||t>1.89||t<-4.2)return 0;let n=.026+.37*yt((Ai(t)-.09)/.49),s=.46*wt(i*3.2,e*4.7)+.38*wt(i*8,e*9.1)+.16*wt(i*17,e*24),r=.115*(wt(e*12,i*3)-.5)+.052*(wt(e*49,i*5)-.5),o=.364+.53*t+.79*t*t+n*(s-.5)+r,a=yt((i-o+.163)/.179)*yt((1.55-Ai(t))/.94)*yt((1.89-i)/.89),l=yt((i-.42-.78*(t+.33)**2+1*s)/1.55)*yt((i-.61)/.34)*yt((4.6-i)/2.48),c=yt((i-.7+.7*s)/1.31)*yt((3.4-Ai(t+1.48))/1.7)*yt((4.75-i)/1.98),u=Xn(.66*a*(.926+.168*wt(6*i,3*e)+r),(.47+s*.41)*l,(.43+s*.47+.365*wt(i*2.8,e*1.95))*c),h=Ai(t-bf(Xn(.346,i))),d=(1-yt((h-.114)/.235))*(1-yt((i-.98)/.27));if(!d)return u;let f=0,g=.022*(wt(i*26,e*43)-.46)+.012*(wt(i*53,e*97)-.5);for(let v=0;v<4;v++){let[m,p]=Go[v],x=m+Lr(t,v)+.038*(wt(t*19,v*2)-.48);f=Xn(f,(p-.012+g+tc(t,v))*yt((i-x+.033)/.034))}return i>.32&&(f+=yt((i-.32)/.18)*(.079*(i-.346)+yt((h-.03)/.053)*(.058+s*.095))),u+(f-u)*d}function Ub(i,e){let t=Wo(Db(i,e),Xn(0,Mf(i-.066,e-zs)-.179)),n=.61*wh(i*.63+17,e*.59-10,6)+.39*wt(i*.84,e*.91),s=(1-o0(-t*3))*(.014+.115*n)+Xn(0,t-.33)*(.046+.28*n),r=.18+(1.16+3.25*wh(i*.22-24,e*.22+17))*yt((Ai(e)-8)/14),o=.94+1.27*wt(i*.23,e*.33),a=Nb(i,e);return Xn(Wo(s,o),a)+r*yt((-e-10)/11)-.005}var Fb=`
 varying vec3 vP, vN;
 void main(){
  vP=(modelMatrix*vec4(position,1.)).xyz;
  vN=normalize(normal);
  gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
 }
`,Vs=`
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
`,Rh=`
 gl_FragColor=vec4(sRGBTransferEOTF(vec4(max(col,.0),1.)).rgb,1.);
 #include <colorspace_fragment>
`,Ob=Vs+`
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
  `+Rh+"}",Bb=Vs+`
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
  `+Rh+"}";function c0(i){let e=new on,t=new lt(i?53:46,1,.013,460),n={value:0},s=u=>new Je({uniforms:{uNoise:{value:ci},uT:n},defines:i?{VALLEY:1}:{},vertexShader:Fb,fragmentShader:u,side:Ct}),r=new Ge(new Ht(310,48,24),s(Ob));e.add(r);let o=i?404:392,a=new Ot(2,2,o,o),l=a.attributes.position;for(let u=0;u<l.count;u++){let h=l.getX(u),d=-l.getY(u),f=i?h*(3+34*h**6):h*(15+90*h**4),g=i?d*(7+20*d**4):d*(15+90*d**4);l.setXYZ(u,f,i?Ub(f,g):1.38+(Lb(f,g)+2.55*yt((Mf(f,g)-16)/26)-1.38)*yt((Xn(Ai(f),Ai(g))-7.65)/3.5),g)}a.computeVertexNormals();let c=s(Bb);return e.add(new Ge(a,c)),{scene:e,camera:t,shader:s,uT:n,ground:c,geom:a}}function kb(i,e,t,n){let s=new ot;s.setAttribute("position",new Ve(e,3)),s.setAttribute("color",new Ve(t,3));let r=new si(s,new Je({uniforms:{size:{value:n}},transparent:!0,depthWrite:!1,blending:Cn,vertexColors:!0,vertexShader:`varying vec3 vC; uniform float size;
   void main(){vC=color;vec4 q=modelViewMatrix*vec4(position,1.);
    gl_PointSize=clamp(size/-q.z,3.,size*.37);
    gl_Position=projectionMatrix*q;}`,fragmentShader:`varying vec3 vC; void main(){vec2 j=(gl_PointCoord-.5);float r=dot(j,j);
   gl_FragColor=vec4(vC*(.34*exp(-26.*r)+1.7*exp(-250.*r)),1.);
   #include <colorspace_fragment>
  }`}));return i.add(r),r}function zb(i,e){let t={value:1};for(let n=0;n<2;n++){let s=new Ot(2,2,201,201),r=s.attributes.position;for(let l=0;l<r.count;l++){let c=r.getX(l),u=-r.getY(l),h=c*(24+127*c**4),d=u*(24+127*u**4),f=.54*wt(.27*h,.35*d)+.27*wt(.61*h,.67*d)+.19*wt(1.43*h,1.24*d);r.setXYZ(l,h,(n?7.49:6.39)+(f-.48)*(n?.87:1.42),d)}s.computeVertexNormals();let o=e(Vs+`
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
   }`);o.uniforms.ceiling=t,n&&(o.defines.HIGH=1),o.transparent=!0,o.depthWrite=!1,o.forceSinglePass=!0;let a=new Ge(s,o);a.renderOrder=n+1,i.add(a)}return t}function Vb(i,e){let t=new Je({uniforms:{uNoise:{value:ci},uT:e},depthWrite:!1,transparent:!0,vertexShader:`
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
   }`}),n=new vn(new Ot(1,1),t,112);for(let s=0;s<112;s++){let r=s%4,o=Wi(s/4);n.setMatrixAt(s,new Pe().makeScale((o+.21*r+.5)/28,1,1).setPosition(-.395+.0414*(r%2),8.037,.17-.087*Wi(r/2)))}return n.renderOrder=3,i.add(n),n}function l0(){let{scene:i,camera:e,uT:t,shader:n}=c0(!1),s=Si.meridian,r=[];s.traverse(h=>{h.isMesh&&h.name.startsWith("08")&&r.push(h),!(!h.isMesh||!h.name.startsWith("Aiguille"))&&(h.material.onBeforeCompile=d=>{d.uniforms.granite={value:ci},d.vertexShader=`varying vec3 bedrock;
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
     normal=normalize(normal+vec3((grit-.5)*.48,(crag-.5)*.24,(chips-.5)*.21));`)})});let o=zb(i,n),a=Vb(i,t),l=kb(i,[-.004975,18,0],[2.8,1.67,.62],860);l.renderOrder=4;let c=new Gt(16768937,5.65);return c.position.set(12,11.9,-6.9),c.target.position.set(0,8,0),c.castShadow=!0,c.shadow.mapSize.set(2048,2048),Object.assign(c.shadow.camera,{left:-1.16,right:1.16,top:1.18,bottom:-1.05,near:7,far:19}),c.shadow.camera.updateProjectionMatrix(),c.shadow.bias=-58e-6,c.shadow.normalBias=59e-5,c.shadow.autoUpdate=!1,c.shadow.needsUpdate=!0,i.add(s,c,c.target,new Vn(12047871,9806518,1.07)),i.fog=new cs(9874109,.011),{scene:i,camera:e,markers:()=>[new L(-.004975,18,0),new L(0,13,0),new L(.6,8.02,.6),new L(-.302,11.55,.302)],orbit:{radius:10,center:new L(0,12.64,0)},update(h,d,f,g){t.value=g==="explore"?performance.now()*.001:h,o.value=g==="explore"?.29:1,l.visible=g!=="explore",l.material.uniforms.size.value=g==="cover"?815:608;let v=g==="film",m=v?Wo(1,h/17):.5;for(let R of r)R.position.z=v?.0068*h:0;let p=v?.49-1.17*m+.026*d:.36+.099*Mt(h*.075)+.086*d,x=v?1.31*o0(2.88*(.23*m+2.07*m**3-1.3*m**5)):24+.37*nc(h*.125);v&&x<2.5&&(c.shadow.needsUpdate=!0),a.visible=v||g==="explore";let _=v?8+x*(.126+.25*Mt(Ah*m)+.147*m):10.91+.32*Mt(h*.106),y=nc(p),A=-Mt(p);e.position.set(x*Mt(p),_,x*nc(p));let S=g==="cover"?(.16+.083*(1-yt((e.aspect-.5)/.63)))*e.aspect*x:0,w=v?1-yt(m/.44):0;e.lookAt(.403*w-S*y,v?7.872+.215*yt(m/.55)+x*(.128+.089*m)+f*.045:11.14+f*.23,.431*w-S*A)}}}function Hb(i,e){let t={uniforms:{tDiffuse:{value:null},textureMatrix:{value:null},color:{value:null}},vertexShader:`
   varying vec3 vP,vN;
   varying vec4 point;
   uniform mat4 textureMatrix;
   void main(){
    point=textureMatrix*vec4(position,1.);
    vP=(modelMatrix*vec4(position,1.)).xyz;
    vN=vec3(0.,1.,0.);
    gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
   }`,fragmentShader:`#define VALLEY 1
`+Vs+`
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
   }`},n=new Cr(new Ot(14,40),{textureWidth:704,textureHeight:396,multisample:0,shader:t});Object.assign(n.material.uniforms,{uT:e,uNoise:{value:ci}}),n.rotation.x=-Ah/2,i.add(n)}function Gb(i,e,t,n){let s=n.attributes.position,r=n.parameters.widthSegments,o=r+1;function a(p,x){let _=0,y=r,A=0,S=r;for(;y-_>1;){let U=_+y>>1;s.getX(U)<p?_=U:y=U}for(;S-A>1;){let U=A+S>>1;s.getZ(U*o)<x?A=U:S=U}let w=_+A*o,R=(p-s.getX(w))/(s.getX(w+1)-s.getX(w)),M=(x-s.getZ(w))/(s.getZ(w+o)-s.getZ(w)),b=s.getY(w+1),C=s.getY(w+o),D=R+M<1?(1-R-M)*s.getY(w)+R*b+M*C:(R+M-1)*s.getY(w+o+1)+(1-M)*b+(1-R)*C;return n.attributes.normal.getY(w)<.32?0:D}let l=new Uint8Array(1024*2048),c=new an(l,1024,2048,br);c.magFilter=c.minFilter=Tt,c.needsUpdate=!0,t.uniforms.uShade={value:c};let u=Eh(9183),h=new Ot(1,1).translate(0,.5,0),d=new Je({side:Ct,uniforms:{uT:e,uNoise:{value:ci}},vertexShader:`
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
    `+Rh+"}"}),f=new vn(h,d,84e3),g=new Pe,v=new pe,m=0;for(let p=0;p<104e3&&m<84e3;p++){let x=4.3-16.5*u(),_=ic(x)+(.12+3.13*u()**1.53)*(u()<.5?-1:1),y=a(_,x);if(y<.002||y>1.32+u()*.31||wt(_*7,x*9)<.105||Ai(x-zs-bf(Xn(.346,_)))<.14&&_<1.25&&_>-.038||x<-2.25&&x>-8.4&&_>.03&&_<3.41&&y>.14&&y<.59&&u()<.38)continue;let A=wt(_*1.72,x*2.89)+u()*.48+y*.32>.95,S=(.024+.047*u())*(A?1.2:1),w=S*(A?.53+u()*.52:.81+u()*.54);g.makeScale(w,S,+A).setPosition(_,y-.009,x),f.setMatrixAt(m,g);let R=_*128+512,M=(x+12.5)*(2048/18),b=Wi(390*S),C=Xn(1,Wi(w*44));for(let B=0;B<b;B++){let V=Wi(M+B)*1024+Wi(R+.24*B);for(let F=-C;F<=C;F++){let Z=225*(1-B/b)*(1-Ai(F)/(C+1));Z>l[V+F]&&(l[V+F]=Z)}}let D=.07+.92*wt(_*2.23,x*2.27),U=(.52+u()*.68)*(.57+wt(_*1.64,x*1.22))*(A?.83:1)*(.63+.45*wt(_*.84,x*.47));v.setRGB(.045+D*.244,.234+D*.218,.228-D*.064).multiplyScalar(U),f.setColorAt(m,v),m++}f.count=m,i.add(f)}function Wb(i,e){let t=Eh(5519),n=[],s=[],r=[],o=[];function a(x,_,y){let A=n.length/3;for(let S=0;S<=_;S++)for(let w=0;w<=x;w++){let R=w/x,M=S/_,[b,C,D,U,B,V]=y(R,M);n.push(b,C,D),s.push(R,M),r.push(U,B,V);let F=A+S*(x+1)+w;w<x&&S<_&&o.push(F,F+1,F+x+1,F+1,F+x+2,F+x+1)}}a(36,75,(x,_)=>{let y=(x-.5)*(.106+.023*Mt(15*_)),A=.346+(1-_)*.74+Lr(y,0)*_;return[A,.637+.079*(A-.346)+.004*Mt(28*_)+tc(y,0)*_**6,zs+y+bf(A),_*57,-1,1]});for(let x=0;x<4;x++){let[_,y]=Go[x],[A,S]=Go[x+1],w=Math.sqrt(2*(y-S)/.00981),R=[0,-.022,.004,.017,.026];for(let M=0;M<15;M++){let b=M<5?1:M<9?.69:.38,C=M<5?(M-2)*.022:(t()-.5)*.141,D=(.017+t()*.018)*b*(1+.053*x),U=.01*(t()-.5),B=.026*(t()-.5),V=(.009+t()*.016)*(1.52-b);a(10,31,(F,Z)=>{let H=C+(F-.5)*D*(1+.46*Z),ee=R[x]+H,ae=R[x+1]+H*(x===3?1.22:.91)+B*.47,ge=ee+(ae-ee)*Z+.004*Mt(F*5+12*Z+M)*Z*Z,Be=_+Lr(ee,x)+U,rt=A+Lr(ae,x+1)+U,at=Be+(rt-Be)*Z-V*Mt(Z*Ah)-.004*Mt(7*F+3*M+Z*11)*Z,je=y+.011+tc(ee,x),Y=je-(je-S+.012-tc(ae,x+1))*Z*Z+.003*Mt(ge*147+x*3);return[at,Y,zs+ge,w*Z+M*11.3+x*3.6,b,M+x*9]})}}let l=new ot;for(let[x,_,y]of[["position",n,3],["uv",s,2],["flow",r,3]])l.setAttribute(x,new Ve(_,y));l.setIndex(o);let c=new Je({uniforms:{uT:e,uNoise:{value:ci}},side:Ct,transparent:!0,forceSinglePass:!0,depthWrite:!1,vertexShader:`
   attribute vec3 flow;
   varying vec3 vP,vN,f;
   varying vec2 st;
   void main(){
    st=uv;f=flow;vP=position;vN=normal;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:Vs+`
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
   }`}),u=new Ge(l,c);u.renderOrder=1,i.add(u);let h=new vn(new Ot(1,1),new Je({uniforms:{uT:e,uNoise:{value:ci}},transparent:!0,depthWrite:!1,vertexShader:`
   varying vec3 vP,vN;
   varying vec2 st;
   varying float drift;
   void main(){
    st=uv-.5;vP=instanceMatrix[3].xyz;vN=normal;
    drift=dot(vP,vec3(133.,102.,57.));
    vec4 p=viewMatrix*vec4(vP,1.);
    p.xy+=vec2(instanceMatrix[0].x,instanceMatrix[1].y)*st;
    gl_Position=projectionMatrix*p;
   }`,fragmentShader:Vs+`
   varying vec2 st;
   varying float drift;
   void main(){
    vec2 a=st*vec2(6.,5.)+drift-vec2(.29,.97)*uT;
    float boil=fbm(a+fbm(a*1.71-uT*.18));
    float mist=smoothstep(.22,.74,boil)*(1.-smoothstep(.052,.49,length(st)+.19*(boil-.44)));
    vec3 c=mix(vec3(.29,.408,.459),vec3(.92,.883,.81),boil+.24*st.y);
    gl_FragColor=vec4(c,mist*.45);
    #include <colorspace_fragment>
   }`}),72),d=new Pe;for(let x=0;x<72;x++){let _=1+Wi(x/18),[y,A]=Go[_],S=(t()-.49)*.137,w=(.043+.111*t())*(_===4?1.57:1);d.makeScale(w,w*(.67+t()*.61),1),d.setPosition(y+Lr(S,_)-.013-t()*.037,A+.009+w*(t()-.47)*.29,zs+S+.034),h.setMatrixAt(x,d)}h.frustumCulled=!1,h.renderOrder=3,i.add(h);let f=new ot,g=[],v=[];for(let x=0;x<3600;x++){let _=x%4+1,[y,A]=Go[_],S=(t()-.5)*.115,w=(_===4?1.24:.84)*(.23+.77*t()**2);g.push(y+Lr(S,_)-.012,A+tc(S,_)+.008,zs+S+.017),v.push(-.026*t()*w,(.014+.022*t())*w,.041*(t()-.42)*w,t())}f.setAttribute("position",new Ve(g,3)),f.setAttribute("velocity",new Ve(v,4));let m=new si(f,new Je({uniforms:{uT:e},transparent:!0,depthWrite:!1,vertexShader:`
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
   }`}));m.renderOrder=4,i.add(m);let p=new vn(new Na(1),new Je({vertexShader:`
   varying vec3 vP,vN;
   void main(){
    vP=(instanceMatrix*vec4(position,1.)).xyz;
    vN=normalize(mat3(instanceMatrix)*normal);
    gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
   }`,fragmentShader:Vs+`
   void main(){
    float mineral=fbm(vec2((vP.x+vP.z)*53.,vP.y*166.));
    vec3 col=vec3(.068,.128,.151)+vec3(.27,.23,.19)*mineral*(.6+.62*vN.y);
    col+=.07*max(.0,-vN.z);
    `+Rh+"}"}),132);for(let x=0;x<132;x++){let _=1+Wi(x/33),[y,A]=Go[_],S=(.029+.078*t())*(t()>.55?1:-1),w=.006+.025*t();d.makeRotationY(t()*6.28).scale(new L(w*1.34,w*.86,w*.82)),d.setPosition(y+Lr(S,_)+t()*.046+(_<4?.013:0),A-.012+.01*Mt(x*1.22),zs+S+.006),p.setMatrixAt(x,d)}i.add(p)}function Xb(i,e){for(let t=0;t<3;t++){let n=e(Vs+`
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
   }`);n.transparent=!0,n.depthWrite=!1,n.forceSinglePass=!0;let s=new Ot(12,18,96,164).rotateX(-Ah/2),r=s.attributes.position;for(let a=0;a<r.count;a++)r.setY(a,.042*(wt(r.getX(a)*2.4+t*11,r.getZ(a)*2.6)-.5));let o=new Ge(s,n);o.position.set(0,.018+t*.031,-4.5),o.renderOrder=t+2,i.add(o)}}function qb(i){let e=Eh(4598),t=new Ge(new ot,new Vt({color:2635319,side:Ct})),n=Array.from({length:9},()=>[e(),e(),e()]),s=new Ve(new Float32Array(n.length*54),3);return t.geometry.setAttribute("position",s),t.frustumCulled=!1,i.add(t),(r,o,a)=>{for(let l=0;l<n.length;l++){let[c,u,h]=n[l],d=ic(o-1.36)*.65+Mt(r*.24-1.16)*1.83+c*.36-.24,f=a+.067+u*.14+.022*Mt(.88*r+6*h),g=o-.94-h*.56,v=.004+.011*Mt(8*r+h*12)*Xn(0,Mt(r*1.34+h*4));for(let m=0;m<2;m++){let p=l*18+m*9,x=m?1:-1;s.setXYZ(p,d-.007,f,g),s.setXYZ(p+1,d+.007,f,g),s.setXYZ(p+2,d+.004,f+v*.61,g+x*.009),s.setXYZ(p+3,d-.007,f,g),s.setXYZ(p+4,d+.004,f+v*.61,g+x*.009),s.setXYZ(p+5,d-.004,f+v*.56,g+x*.009),s.setXYZ(p+6,d-.004,f+v*.56,g+x*.009),s.setXYZ(p+7,d+.004,f+v*.61,g+x*.009),s.setXYZ(p+8,d-.013,f+v-.004,g+x*.024)}}s.needsUpdate=!0}}function h0(){let{scene:i,camera:e,shader:t,uT:n,ground:s,geom:r}=c0(!0);Hb(i,n),Gb(i,n,s,r),Wb(i,n),Xb(i,t);let o=qb(i);return{scene:i,camera:e,update(a,l,c,u){n.value=a;let h=u==="film",d=h?Wo(1,a/13):.5+.49*Mt(a*.083),f=3.82-6.34*d,g=.214+.64*d*d+.083*d+.03*c;e.position.set(.79*ic(f)+.045*l,g,f),e.lookAt(.71*ic(f-1.85)+.05*l,g*.73-.046,f-2.51),e.rotateZ(.034*nc(d*6.9+.2)),o(a,f,g)}}}var Ph=2*Math.PI,qn=Math.sin,Ss=Math.cos,Yb=Math.sqrt,bs=Math.abs,tt=(i=0,e=0,t=0)=>new L(i,e,t),At=12831696,Mn=16776695,He=5464948,fn=1843756,en=14264682,li=15846017,Tf=16775129,u0=16751426,Sf=(i,e,t)=>i+(e-i)*t;function Af(i){return Math.max(0,Math.min(1,i))}function Jt(i){let e=Af(i);return e*e*(3-2*e)}function wf(i,e){if(e>=0)return i.getPoint(Af(e));let t=i.getPoint(0);return t.addScaledVector(i.getPoint(.001).sub(t),e*1e3)}function Ef(i){return()=>(i=i*16807%2147483647)/2147483647}function bn(i,e=0,t=0,n=0){let s=new Ft;return i.add(s),s.position.set(e,t,n),s}function d0(){let i=new Map,e=new pt,t=tt(0,1,0),n=[new hs({specular:3552566,shininess:30}),new Vt,new hs({specular:11172153,shininess:50})],s=[new ii,new ls(1,1,1,24),new Ht(1,12,8),new ls(1,1,1,8),new Ua(1,0)],r=new pe(.001,.002,.004);function o(d,f,g,v,m,p,x,_,y,A,S=0){let w=d.id+":"+f+":"+S;i.has(w)||i.set(w,{parent:d,kind:f,paint:S,data:[]}),e.position.set(g,v,m),e.scale.set(p,x,_),A?.isQuaternion?e.quaternion.copy(A):Array.isArray(A)?e.rotation.set(...A):e.rotation.set(0,0,A||0),e.updateMatrix(),i.get(w).data.push([e.matrix.clone(),new pe(y).add(r)])}let a=(d,...f)=>o(d,0,...f),l=(d,f,g,v,m,p,x,_,y)=>o(d,1,f,g,v,m,p,m,x,_,y),c=(d,...f)=>o(d,2,...f);function u(d,f,g,v,m,p=v){let x=tt(...g).sub(tt(...f)),_=tt(...f).addScaledVector(x,.5);a(d,..._.toArray(),v,x.length(),p,m,new wn().setFromUnitVectors(t,x.normalize()))}function h(){for(let{parent:d,kind:f,paint:g,data:v}of i.values()){let m=new vn(s[f],n[g],v.length);v.forEach(([p,x],_)=>{m.setMatrixAt(_,p),m.setColorAt(_,x)}),m.castShadow=g!==1,m.receiveShadow=g!==1,d.add(m)}i.clear()}return{box:a,pipe:l,beam:u,orb:c,part:o,finish:h}}function f0(i,e){let t=new on,n=new lt(i,16/9,.3,e);t.background=new pe(66052);let s=new Gt(16773595,3.1);t.add(s,s.target,new Vn(9479637,9403244,.4));let r=Oo(e*.75);return t.add(r),{scene:t,camera:n,sun:s,sky:r}}function Zb(i){let e=Ef(724),t=Float32Array.from({length:65536},()=>e()*2-1);function n(u,h){let d=Math.floor(u),f=Math.floor(h),g=d+256*f&65535,v=Jt(u-d),m=Jt(h-f);return Sf(Sf(t[g],t[g+1&65535],v),Sf(t[g+256&65535],t[g+257&65535],v),m)}function s(u,h){let d=bs(u),f=Jt((d-5)/62),g=Math.max(0,d-70)*(1-.91*Jt((d-1180)/635)),v=1-.9*Jt((d-210)/940),m=bs(n(u*.0013,h*.0013))*.42+bs(n(u*.004,h*.004))*.29+v*(bs(n(u*.01,h*.01))*.15+bs(n(u*.023,h*.023))*.08+bs(n(u*.048,h*.048))*.06),p=g*(.21+.16*n(u*7e-4,h*7e-4))*(1.24-m)+f*(5+v*(9*n(u*.014,h*.019)+4*n(u*.038,h*.037)+1.3*n(u*.115,h*.11))),x=(.1+.5*f)*n(u*.42,h*.38);return(p+x)*(1-.95*Jt((100-h)/55)*Jt((h+230)/76)*Jt((85-u)/50)*Jt((u+70)/50))}let r=new Uint8Array(512*512*4);for(let u=0;u<512*512;u++){let h=u%512,d=Math.floor(u/512),f=184+52*n(h*.11,d*.11)+70*(e()-.5),g=Math.min(255,f);r.set([g,e()*255,e()*255,e()*255],u*4)}let o=new an(r,512,512,Yt);o.wrapS=o.wrapT=un,o.generateMipmaps=!0,o.magFilter=Tt,o.minFilter=xn,o.anisotropy=2,o.needsUpdate=!0;let a=new hs({vertexColors:!0,map:o,bumpMap:o,bumpScale:.55,specular:855052,shininess:4});a.onBeforeCompile=u=>{let h=qe.shadowmap_pars_fragment.replace("return mix( 1.0, shadow, shadowIntensity );",`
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
  `)};let l=118,c=148;for(let u=-1;u<21;u++){let h=new Ot(1,1,c,l),d=h.attributes.position,f=h.attributes.uv,g=new Float32Array(d.count*3),v=[];for(let p=0;p<26;p++){let x=5+70*e()**3;v.push([(e()>.5?1:-1)*(x+15+230*e()**2),-u*1e3-900*e()-50,x])}for(let p=0;p<d.count;p++){let x=d.getX(p)*2,_=.5+d.getY(p),y=24*x+1810*x**3,A=-1e3*u-(u===0?235*_+765*_**3:1e3*_),S=s(y,A)-Jt((-A-14435)/2750)*390-Math.max(0,-18e3-A)*.29,w=0;if(bs(y)<450)for(let[C,D,U]of v){if(bs(y-C)>1.22*U||bs(A-D)>1.22*U)continue;let B=Yb((y-C)**2+(A-D)**2)/U;S+=Jt(Math.min(_,1-_)*14)*U*(.058*Math.exp(-((B-1)**2)*85)-.22*(1-Jt((B-.3)/.66))),w-=.055*(1-Jt(B/.99))}d.setXYZ(p,y,S,A),f.setXY(p,y/18,A/18);let R=s(y-6,A+2.4)-s(y,A),M=.14*n(y*.04,A*.04)+.08*n(y*.18,A*.18)+.1*n(y*.008,A*.008),b=Math.max(.045,.405+M+w)*(1-.61*Jt((R-1)/3));g.set([b*.94,b*.945,b],p*3)}h.setAttribute("color",new Rt(g,3)),h.computeVertexNormals();let m=new Ge(h,a);m.receiveShadow=!0,i.add(m)}return s}function Kb(i,e,t){let{box:n,pipe:s,orb:r,beam:o}=i,a=bn(e);for(let h=0;h<11;h++){let d=23+t()*17,f=14-h*14,g=5+t()*10,v=2.2+t()*1.6;s(a,d,g*.5,f,v,g,h%3?Mn:He),r(a,d,g,f,v,v*.64,v,At);for(let m=0;m<6;m++)s(a,d,g*(.16+m*.16),f,v+.09,.12,m===4?li:fn);for(let m=0;m<2;m++)s(a,d-v-.15,g*.55,f+m*.42,.12,g*1.09,He);for(let m=0;m<5;m++){let p=m*.34;n(a,d-v*Ss(p),g*.5,f+v*qn(p),.12,g,.1,At)}h%2&&n(a,d-v-.45,g-.45,f,.3,.25,.25,Tf,0,1)}for(let h=0;h<4;h++)n(a,17+h*.46,2,-60,.33,.37,160,h%2?Mn:en);for(let h=0;h<14;h++){let d=-11*h;n(a,17.6,1,d,2.75,2.2,.26,He),n(a,13,1.42,d,2.8,2.7,6.3,t()>.5?At:He);for(let f=0;f<12;f++)n(a,11.54,1.65,d-2.7+f*.48,.11,1.9,.14,fn);n(a,11.48,.68,d,.15,.19,4.8,li)}for(let h=0;h<16;h++){let d=55+h%2*19,f=-30-22*Math.floor(h/2),g=4+9*t();n(a,d,g*.5,f,16,g,18,He);for(let v=0;v<5;v++)n(a,d-8,g*.5,f-7+v*3.5,.42,g-1,3.4,At),n(a,d-8.31,g*.7,f-7+v*3.5,.3,.41,2.97,v%3?fn:Tf,0,v%3?0:1),n(a,d-7+3*v,g+.5,f,1+t(),1,13,t()>.5?He:At);if(h%4===0){let v=g+15;for(let m of[-.69,.69])n(a,d+m,v/2,f,.12,v,.17,At);for(let m=0;m<16;m++)o(a,[d-.69,v-m*1.4,f],[d+.69,v-(m+1)*1.4,f],.09,He);n(a,d,v,f,1.5,.3,.3,u0,0,1)}}for(let h=0;h<30;h++){let d=-19-h%3*20,f=9-Math.floor(h/3)*15,g=3.1;n(a,d,g*.5,f,.55,g,.55,He);let v=bn(a,d,g,f);v.rotation.z=.68,n(v,0,0,0,12,.14,10,At);for(let m=0;m<6;m++)for(let p=0;p<5;p++)n(v,-5+m*2,0,-4+p*2,1.95,.24,1.96,1520218);for(let m=0;m<6;m++)n(v,-5+m*2,-.13,0,.025,.03,10,li);n(v,0,-.15,0,12,.15,.17,Mn);for(let m of[-1,1])o(v,[0,-1.22,0],[m*4.2,-.14,0],.1,He)}let l=bn(e,9,2,-15);s(a,9,1,-15,2.8,2,He);for(let h=0;h<3;h++)s(a,9,1.85-.34*h,-15,2.85,.16,h===1?li:fn);s(l,0,.25,0,1.6,.5,At);let c=bn(l,0,1,0),u=bn(c,0,6,0);for(let[h,d]of[[c,6],[u,4.7]]){for(let f of[-1,1])n(h,0,d*.5,f*.46,.48,d,.28,14649906),n(h,-.29,d*.5,f*.46,.11,d*.87,.24,fn),s(h,.51,d*.46,f*.51,.1,d*.75,At),s(h,.51,d*.26,f*.51,.17,d*.45,He);for(let f of[-1,1])s(h,0,0,f*.7,.29,.14,li,[Math.PI/2,0,0]);s(h,0,0,0,.6,1.34,He,[Math.PI/2,0,0])}n(u,0,4.8,0,1,.6,1.5,fn);for(let h=0;h<3;h++)n(u,0,5.16,h*.5-.5,.85,.7,.28,At);return h=>{l.rotation.y=.13+.32*qn(h*.38),c.rotation.z=.13+.12*qn(h*.57),u.rotation.z=1.65+.31*Ss(h*.57)}}function p0(i,e){let{box:t}=i,n=bn(e),s=new pe(6.2,1.38,.16),r=new pe(1.8,3.65,5.1);t(n,0,0,0,2.62,1.75,6.22,He),t(n,0,.07,0,2.26,1.83,6,Mn),t(n,0,-1,0,2.95,.27,6.3,fn);for(let o of[-1,1]){t(n,1.32*o,0,0,.09,1.59,5.9,At),t(n,1.39*o,.12,0,.09,1.22,5.8,He),t(n,1.46*o,.1,0,.082,1.04,5.61,Mn),t(n,1.49*o,-.025,0,.041,.08,5.62,en),t(n,1.31*o,.797,0,.092,.496,6.06,Mn,o*.78),t(n,1.52*o,.1,0,.025,.19,5.68,He);for(let a=0;a<5;a++)t(n,1.54*o,.1,a-2,.038,.076,.94,a===0||a===4?s:li,0,1),t(n,1.49*o,.1,a-2,.028,1.05,.032,He);for(let a of[-1,1])t(n,1.38*o,0,a*2.86,.31,1.54,.15,en);t(n,1.41*o,-.57,0,.16,.18,5.8,li),t(n,0,.04,3.13*o,2.46,1.66,.12,At),t(n,0,.04,3.21*o,2.18,1.43,.08,2437183);for(let a of[-1,1]){t(n,a*1.27,-.01,3.05*o,.26,2.17,.27,en);for(let l of[-1,1])t(n,a*1.26,.84*l,3.14*o,.34,.27,.16,He),t(n,a*1.26,.84*l,3.24*o,.22,.07,.07,l>0?r:s,0,1)}t(n,0,-.36,3.255*o,2.18,.14,.03,en);for(let[a,l,c,u,h]of[[.635,.08,3.26,Mn,0],[.51,.055,3.33,en,2],[.445,.047,3.381,He,0],[.393,.025,3.411,s,1],[.32,.024,3.438,2502201,0]])i.part(n,3,0,.13,c*o,a,l,a,u,[Math.PI/2,Math.PI/8,0],h);for(let a=0;a<8;a++){let l=a*Ph/8;t(n,.55*Ss(l),.13+.55*qn(l),3.339*o,.057,.042,.034,He,l)}t(n,0,.13,3.461*o,.336,.083,.04,en);for(let a of[-1,1])t(n,a*.205,.13,3.46*o,.067,.202,.051,Mn);for(let a of[-1,1]){t(n,a*.79,-.57,3.295*o,.38,.2,.092,He),t(n,a*.83,-.57,3.36*o,.21,.12,.055,fn),t(n,a*.88,.22,3.335*o,.044,1.03,.04,He),t(n,a*.728,.11,3.296*o,.052,.86,.048,s,0,1);for(let l=0;l<3;l++)t(n,a*.88,.1+.25*(l-1),3.363*o,.112,.054,.046,en);for(let l=0;l<6;l++)t(n,(l*.113+.32)*a,-.36,3.295*o,.058,.135,.033,fn,-.42)}}for(let o=0;o<4;o++)t(n,0,1.015,-2.28+1.52*o,2.25,.074,1.48,Mn);t(n,0,1.044,0,.61,.059,5.9,He);for(let o of[-1,1])t(n,o*.96,1.045,0,.11,.069,6.03,en),t(n,o*.21,1.08,0,.05,.047,5.95,s,0,1);for(let o=0;o<21;o++)t(n,0,1.087,o*.27-2.7,.31,.041,.1,At);return n}function m0(){let{scene:i,camera:e,sun:t,sky:n}=f0(43,7e4),s=Ef(971),r=d0(),{box:o,beam:a,pipe:l,part:c}=r,u=Zb(i),h=tt(-2.55,1,.96),d=Rr(690,h);i.add(d),t.intensity=4.3,t.color.setHex(16774370),t.castShadow=!0,t.shadow.mapSize.set(2048,2048),Object.assign(t.shadow.camera,{left:-118,right:191,top:70,bottom:-74,near:1,far:390}),t.shadow.camera.updateProjectionMatrix(),t.shadow.bias=-17e-5,t.shadow.normalBias=.024;let f=Kb(r,i,s),g=bn(i),v=ji.length;o(g,0,.23,3,8.2,.73,9.5,He),o(g,0,1.27,2.5,6.1,1.9,4.8,fn);for(let S of[-1,1]){o(g,S*3.27,1.04,2.2,.64,1.97,6.6,Mn),o(g,S*3.27,1.99,2.2,.69,.13,6.65,en),o(g,S*2.16,2.61,4.025,1.2,1.41,.16,Mn),o(g,S*2.16,2.61,4.14,.96,1.15,.12,He);for(let w=0;w<6;w++)o(g,S*2.16,2.21+w*.16,4.23,.78,.07,.1,w===0?li:fn);for(let w=0;w<10;w++)o(g,S*(.21+w*.29),1.2,4.96,.145,1.29,.24,He);o(g,1.95*S,2.82,-v/2,.82,.84,v+8,He),o(g,1.93*S,3.27,-v/2,.72,.08,v+8,At),o(g,1.92*S,3.32,-v/2,.29,.06,v+8,en),o(g,1.1*S,2.42,-v/2,.65,.1,v+8,He),o(g,2.51*S,2.72,-v/2,.29,.92,v+8,Mn),o(g,2.55*S,3.18,-v/2,.4,.09,v+8,li),o(g,2.57*S,2.44,-v/2,.27,.06,v+8,en);for(let w=0;w<34;w++){let R=-360-w*417,M=S*(46+109*Jt((w-9)/12)),b=u(M,R)+2;o(g,M,b-12,R,6.2,25,31,fn),o(g,M,b+.82,R,7.6,.9,31,At);for(let C=0;C<5;C++){let D=R-12+C*6;o(g,M,b+3.3,D,5.4,4,5.87,C%3?Mn:He),o(g,M-S*2.76,b+3.3,D,.23,2.55,4.69,fn),o(g,M-S*2.78,b+1.68,D,.24,.45,5.87,en),o(g,M,b+5.56,D,4.25,.51,3.43,He)}if(o(g,M,b+7.5,R+14,.46,13,.46,He),o(g,M,b+14,R+14,.67,.85,.67,u0,0,1),w<9)for(let C=0;C<3;C++)a(g,[M-S*2,b+.67,R+12+C*.5],[S*5,0,R+12+C*.5],.3,He)}}for(let S=0;S>=-v;S-=12){o(g,0,2.3,S,5.25,.42,1,He),o(g,0,2.12,S,4.76,.44,.85,At);for(let w of[-1,1])o(g,1.82*w,.55,S,.64,3.4,.72,He),o(g,2*w,.18,S,1.52,.75,1.88,At)}let m=bn(i);for(let S=-30;S<145;S++){let w=-S*2;o(m,0,2.26,w,4.6,.26,.29,At);for(let R of[-1,1]){o(m,2.31*R,2.81,w,.26,.89,1.85,At),o(m,2.48*R,2.81,w,.13,.63,1.59,fn),o(m,1.58*R,2.84,w,.14,.66,1.94,en);for(let M=0;M<6;M++)o(m,2.55*R,2.81,w-.65+M*.26,.1,.48,.22,en);o(m,1.18*R,2.44,w,.42,.16,1.84,en),o(m,1.22*R,2.55,w,.21,.08,1.86,At),S%6===0&&(a(m,[1.84*R,1.94,w],[1.84*R,.3,w-3],.15,He),a(m,[1.84*R,.3,w-3],[1.84*R,2,w-6],.15,He),o(m,2.45*R,3.32,w,.31,.12,.37,Tf,0,1))}}for(let S=0;S<3400;S++){let w=(6+s()**2*166)*(s()>.5?1:-1),R=10-(S<1600?s()*300:s()*v),M=s()**5*.95+.07;c(i,4,w,u(w,R)+.05,R,M,M*(.31+s()*.56),M*1.35,s()>.52?8486521:9539209,[.22,s()*Ph,s()*.32])}let p=p0(r,i);r.finish();let x=new Aa(new yo({transparent:!0,blending:Cn,depthWrite:!1})),_=new Uint8Array(4096*4);for(let S=0;S<4096;S++){let w=(S%64-31.5)/32,R=(Math.floor(S/64)-31.5)/32,M=w*w+R*R,b=Math.min(1,4*Math.exp(-120*M)+.42*Math.exp(-9*M));_.set([255,255,255,255*b],S*4)}x.material.map=new an(_,64,64),x.material.map.magFilter=Tt,x.material.map.needsUpdate=!0,x.material.color.setRGB(4.1,1.28,.22),x.position.set(0,1.2,3.4),p.add(x);let y=new mr([tt(-6.5,7,14),tt(-4.1,6.15,13.9),tt(1.2,8.5,19),tt(20,28,57),tt(66,86,166),tt(106,151,306),tt(104,156,321),tt(53,88,192),tt(11,32,74),tt(-2.6,10.6,24),tt(-9.5,8.5,25)]);function A(S,w,R,M){let b=Math.max(0,S-1.5-ji.time),C=-au(S).d-ji.v*b;p.position.set(0,3.76-.81*b*b,C);let D=S/15,U=wf(y,D),B=Af((1.25-e.aspect)*1.3),V=1+Math.max(0,1.16-e.aspect)*.92,F=Jt((U.y-8)/88);x.material.opacity=F,x.scale.setScalar(.044*U.length());let Z=U.y-.81*b*b+R,H=U.x+1.4*w;e.position.set(H,Z,C+U.z*V),e.lookAt(.23*H*(1-B)+w*.8,3.9+.105*(Z-5)+R-.81*b*b,C-U.z*(.42+F*.22)*(1-.55*B)),e.rotateZ(.03+.114*F+.034*qn(.53*S)),t.target.position.set(0,0,C-65),t.position.copy(t.target.position).addScaledVector(h,50),m.position.z=Math.max(-v+288,Math.min(-58,-Math.floor(-C/12)*12)),d.position.copy(e.position).add(tt(-4550,4180,-39200)),n.position.copy(e.position),f(S)}return{scene:i,camera:e,update:A}}var Ch=7438737;function Jb(i,e,t){let{box:n,pipe:s,beam:r,orb:o}=i,a=[Math.PI/2,0,0],l=bn(e,535,-1190,651);l.rotation.set(.64,.26,-.51);for(let d=0;d<7;d++){let f=84-d*51;s(l,0,0,f,29,51,He,a),s(l,0,0,f,30,38,d%2?li:Mn,a,d%2?2:0);for(let g=0;g<7;g++)s(l,0,0,f-22+g*7,31,.95,g%4?Ch:fn,a);for(let g=0;g<18;g++){let v=Ph*g/18;n(l,31.5*Ss(v),31.5*qn(v),f,2.45,2.5,52,g%2?At:He,v),n(l,33*Ss(v),33*qn(v),f-11+t()*18,4.35,5.6,t()*8+4,g%3?Ch:li,v)}for(let g of[-1,1]){let v=bn(l,0,0,f);v.rotation.z=.26+.08*qn(d),n(v,0,g*131,0,4,201,41,At);for(let m=0;m<14;m++){let p=g*(40+m*13.62);n(v,0,p,0,5.15,13.1,37,d%2?5053717:3089192),n(v,-2.8,p,0,.8,.72,38,d%2?10043172:He),m<6&&n(v,-2.97,p+4,0,.8,.46,36,10042898,0,1)}for(let m of[-1,1])n(v,0,g*132,20*m,5.5,209,1.6,He);for(let m=0;m<3;m++){let p=22+m*7.5;n(l,p,-28*g,f,6.3,6.3,50,He)}}}for(let d=0;d<7;d++){let f=Ph*d/7;s(l,19*Ss(f),19*qn(f),112,7.6,16,He,a),o(l,19*Ss(f),19*qn(f),120,7.3,7.3,7,At),s(l,19*Ss(f),19*qn(f),118,7.8,1.5,en,a)}let c=bn(l,-81,-44,-115);for(let d of[-1,1]){n(c,0,d*7,0,120,2,3,Mn);for(let f=0;f<14;f++)r(c,[-60+9*f,-7,0],[-51+9*f,7,0],1.2,Ch),r(c,[-60+9*f,7,0],[-51+9*f,-7,0],1.2,Ch)}let u=bn(c,-54,0,0);s(u,0,0,0,7.2,15,fn,a),s(u,0,0,8,5.5,2,At,a);let h=bn(u,0,43,0);s(h,0,0,0,6,13,He,a),s(h,0,0,7.4,4,2,li,a);for(let d of[u,h]){for(let f=-1;f<=1;f++)n(d,0,21,f*4,6,42,2,13400867),s(d,-3,20,f*4,1,36,He);for(let f=0;f<9;f++)n(d,0,7+f*3.4,0,6.5,.74,10,He)}n(h,0,44,0,9,11,14,At);for(let d of[-1,1])n(h,0,53,5*d,8,12,2,He);return d=>{u.rotation.z=.46+.42*qn(.28*d),h.rotation.z=1.43-.35*Ss(.24*d)}}function g0(){let{scene:i,camera:e,sun:t,sky:n}=f0(39,7e4);e.near=1.35,e.updateProjectionMatrix();let s=d0(),r=Ef(8334),o=bn(i),a={center:tt(),radius:er.r},l=Si.habitat;o.add(l);let c=l.getObjectByName("Rotor")||l;l.traverse(_=>{if(!_.isMesh)return;let y=_.material;y.name.includes("Atmosphere")&&(_.castShadow=_.receiveShadow=!1,y.depthWrite=!1,y.side=kn,y.transparent=!0,y.opacity=.092),y.name.includes("reserve")&&(y.emissiveIntensity=.45,y.map.anisotropy=4),y.name==="Lagoon"&&(y.emissiveIntensity=.75)});let u=Jb(s,i,r),h=Rr(11120,tt(.94,.06,.88));h.position.set(13200,17e3,-21400),i.add(h);let d=new Gt(10405887,1.22);d.position.set(-3,.8,-1.2),i.add(d),t.color.setHex(16772558),t.intensity=4.12,t.position.set(1670,104,1620),t.castShadow=!0,t.shadow.mapSize.set(2048,2048),Object.assign(t.shadow.camera,{left:-566,right:566,top:566,bottom:-566,near:1450,far:3100}),t.shadow.camera.updateProjectionMatrix(),t.shadow.bias=-17e-5,t.shadow.normalBias=.23;let f=new ki(16772294,28e4,650,2);i.add(f);let g=new xr(16772555,48e4,975,1.09,.33);g.position.set(277,-66,218),g.target.position.set(0,440,0),g.castShadow=!0,g.shadow.mapSize.set(1536,1536),Object.assign(g.shadow.camera,{near:220,far:975}),g.shadow.camera.updateProjectionMatrix(),g.shadow.bias=-16e-5,g.shadow.normalBias=.16,i.add(g,g.target);let v=[];for(let _=0;_<3;_++){let y=bn(o);for(let A=0;A<5;A++){let S=p0(s,y);S.position.z=-6.6*A}s.pipe(y,0,0,6,1.93,6,en,[Math.PI/2,0,0]),s.pipe(y,0,0,9,1.5,1.8,He,[Math.PI/2,0,0]);for(let A of[-1,1])s.box(y,A*7,0,6.5,12,.17,5,2306897);v.push(y)}s.finish();let m=new mr([tt(-505,-2280,1650),tt(-318,-1810,1120),tt(160,-1290,840),tt(431,-778,632),tt(282,-330,430),tt(191,-42,205),tt(222,241,71)]),p=new mr([tt(80,-43,-38),tt(-5,-51,-53),tt(-12,-76,-50),tt(-48,-32,-63),tt(-58,154,-42),tt(-118,333,12),tt(-183,437,51)]);function x(_,y,A,S){c.rotation.z=Gr(_).angle,u(_);let w=S==="explore"?0:_/17,R=1+Math.max(0,1.16-e.aspect)*.8;e.position.copy(wf(m,w)).multiplyScalar(1+(R-1)*(1-Jt((w-.3)/.42)));let M=1-.82*Jt(w);e.position.x+=y*48*M,e.position.z+=A*36*M,e.up.set(0,0,1),e.lookAt(wf(p,w)),e.rotateZ(.22-.46*Jt((w-.12)/.76)),n.position.copy(e.position),h.rotation.y=7292e-8*_;for(let b=0;b<v.length;b++){let C=v[b];C.position.set((b-1)*46,21*qn(b*3.8),395+b*204-_*(8.4+b*1.2)),C.rotation.z=1.23*b+.03*_,b===0&&(C.position.set(-426+27*_,-1340+36*_,947-20*_),C.rotation.set(.76,-.16,.24))}}return{scene:i,camera:e,update:x,orbit:a,markers:()=>[o.localToWorld(tt(0,0,76)),c.localToWorld(tt(-500,0,0)),c.localToWorld(tt(0,328,0)),o.localToWorld(tt(209,-59,-81))]}}var Wt=[[0,"cabin","Twelve seats","Halcyon  /  Passenger cabin","There are twelve of us aboard. I can hear the man in front of me breathing. Somewhere inside the mountain, the coils switch on."],[14,"tunnel","Through the mountain","Meridian  /  Evacuated bore","The tunnel turns us skyward."],[31,"coast","The coast","Meridian  /  Vertical ascent","My hands lift off my lap."],[47,"bank","The turn","Halcyon  /  18 km","We meet the air. A little pressure under the wings turns us towards the horizon. Only then do the engines light."],[62,"meridian","A timetable to orbit","Meridian  /  Earth terminal","We\u2019re in orbit. Down there, another crew is loading the next departure. The most remarkable thing about this mountain is that it keeps a timetable."],[79,"lunar","The Moon supplies the bricks","Lunar surface  /  14 km of track","See those rails? Fourteen kilometres of open track. The machines here dig aluminium out of the rock and send it up to the shipyards."],[94,"city","Between two worlds","Cis-lunar space  /  Orbital works","The first factory made parts for the second. Now they\u2019re building a city for ten thousand people. Nine tenths of its mass came from the Moon."],[111,"home","A port becomes a home","Habitat  /  The inhabited ring","My daughter came here on one of the early flights. She brought a packet of seeds. Today, for the first time, I sat in the shade of one of her trees."],[129,"river","The Earth breathes","Earth  /  The watershed","Back home, there\u2019s a valley where they would have mined the metal for these walls. Look what\u2019s growing there instead."],[142,"earthset","Our Pale Blue Dot","Earthset  /  Lunar horizon","It takes generations to build a cathedral. Sometimes, you have to go a long way to see what you\u2019ve built."]];var $b={meridian:[["Exit \xB7 18 km","The passenger ship meets the air at 780 m/s. The dynamic pressure is 37.1 kPa. Fast freight leaves at 3,000 m/s and sees 549 kPa."],["Vacuum tube \xB7 68 m","Earth turns under each flight. The slower passenger ship drifts 7.82 m west by the time it reaches the top. Freight drifts 2.13 m. At latitude 28.5\xB0 the tube curves gently between them, ending 4.97 m west of vertical."],["Summit \xB7 8 km","The coils end here. The last ten kilometres of the climb are in free fall. Four main columns carry the frame into the rock. Their centres form a square 1.2 km across at the base."],["Open lattice","The freestanding frame narrows to 120 m across at the crown. Inside it, sections of liner about 30 m long need room to expand while the joints hold a vacuum. The model groups small bays for visibility."]],bank:[["Nose \xB7 1 m radius","At 3 km/s the freight nose would see an estimated 1.73 MW/m\xB2 at exit and 8.63 MJ/m\xB2 over the climb in the simple heating model."],["Passenger deck","Twelve seats in six pairs. The black visor marks the top of the cabin. The visor faces downrange at exit and stays on the inside of the turn until it faces Earth."],["Wing \xB7 490 m\xB2","The lifting area includes the fuselage. The 16 m root chord belongs to the section estimate in C3. The artist chose a 24.88 m span including the edge lights."],["Hydrolox \xB7 452.3 s","The passenger flight assumes up to 6.84 MN in vacuum. The engines throttle back to limit thrust acceleration to 5 g. After a sixteen-minute coast they restart for 2.7 seconds. The two nozzles are illustrative."]],city:[["Transfer hub","Inbound containers approach along the spin axis. The non-rotating dock isolates orbital traffic from the turning rim."],["Deck \xB7 500 m","A 44.87 s revolution gives a nominal 1 g. The chosen radius, 320 m axial width and layout are illustrative."],["Spokes","Eight trussed connections rotate with the inhabited ring. The detailed load paths and radiation shielding remain open."],["Solar collectors","A fixed solar wing feeds the station. The adjacent foundry rejects heat through separate radiator panels."]]},Rf=[],sc=-1;function v0(i){let e=document.getElementById("anchors"),t=document.getElementById("detail");e.replaceChildren(),t.hidden=!0,sc=-1,Rf=$b[i].map(([n,s],r)=>{let o=document.createElement("button");return o.className="tag",o.textContent="0"+(r+1),o.title=n,o.setAttribute("aria-label",n),o.onclick=()=>{sc=sc===r?-1:r,Rf.forEach((a,l)=>a.setAttribute("aria-pressed",l===sc)),t.hidden=sc<0,t.innerHTML="<small>"+n+"</small><p>"+s+"</p>"},e.append(o),o})}function x0(i,e){let t=[];for(let n=0;n<i.length;n++){let s=i[n].project(e),r=Rf[n],o=(s.x+1)*.5*innerWidth,a=(1-s.y)*.5*innerHeight;r.hidden=o<15||a<15||o>innerWidth-15||a>innerHeight-15||s.z>=1||s.z<-1||t.some(([l,c])=>Math.hypot(l-o,c-a)<31),r.hidden||(t.push([o,a]),r.style.transform="translate("+Math.round(o-14)+"px,"+Math.round(a-14)+"px)")}}var Qb={cabin:Jg,tunnel:Kg,coast:i0,bank:s0,meridian:l0,lunar:m0,city:g0,home:Gg,river:h0,earthset:r0},bt={a:.9,e:.4,z:1,walk:14,lift:0,slide:0},Xo=Wt.map(([i,e],t)=>({start:i,key:e,end:Wt[t+1]?.[0]??153})),eS=i=>Math.max(0,Xo.findLastIndex(e=>e.start<=i));function _0(i,e=!1){let t=new gh({canvas:i,powerPreference:"high-performance",antialias:!1,alpha:!1});t.shadowMap.enabled=!0,t.shadowMap.type=Ha;let n=()=>new rn(1,1,{type:_n,samples:2}),s=n(),r=n(),o=Vg(t),a=qg(t,s,r),l={},c,u=0,h,d,f=1,g=0,v=0,m=0,p=0,x=0,_=R=>l[R]??=Qb[R]();function y(R,M,b,C,D,U,B=!1){let{scene:V,camera:F,update:Z,markers:H,orbit:ee}=_(R.key);if(["meridian","home","bank","city"].includes(R.key)&&(V.environment=o,V.environmentIntensity={meridian:.34,home:.58,bank:.85,city:.41}[R.key]),F.aspect=h/d,Z(M,b,C,D==="paused"?"film":D,bt,B),D==="explore"&&ee){let ae=R.key==="meridian"&&bt.summit,ge=ae?new L(0,8.114,0):ee.center,Be=R.key==="meridian"&&!ae,at=(ae?1.78:ee.radius*(R.key==="bank"?3.18:Be?2.55:3.62))*bt.z*Math.max(1,(Be?.32:.86)/F.aspect);(!c||c.key!==R.key)&&(c={key:R.key,center:ge.clone(),range:at,a:bt.a,e:bt.e});let je=Ke(u,0,.08),Y=R.key==="meridian"&&Math.abs(c.center.y-ge.y)>.01,J=1-Math.exp(-je*(Y?4.5:16));c.center.lerp(ge,J),c.range*=Math.pow(at/c.range,J),c.a+=(bt.a-c.a)*J,c.e+=(bt.e-c.e)*J,F.position.setFromSphericalCoords(c.range,Math.PI/2-c.e,c.a).add(c.center),F.up.set(0,1,0),F.lookAt(c.center),R.key==="city"&&F.rotateZ(-.19)}F.updateProjectionMatrix(),U.opticalCamera=F,U.contactStrength={meridian:1,lunar:.76,city:.73,coast:.75,bank:.58,cabin:.76,river:.46,home:.54,tunnel:.65}[R.key]||0,Xg(V),t.setRenderTarget(U),t.render(V,F),D==="explore"&&H&&x0(H(),F)}function A(){let R=e?1:Math.min(1.65,devicePixelRatio,2048/innerWidth,Math.sqrt(24e5/(innerWidth*innerHeight))),M=Math.max(2,Math.round(innerWidth*R*f));(M!==h||Math.round(M*innerHeight/innerWidth)!==d)&&(h=M,d=Math.max(1,Math.round(h*innerHeight/innerWidth)),t.setSize(h,d,!1),s.setSize(h,d),r.setSize(h,d))}A();let S=new rn(32,18,{type:_n,samples:2});for(let R of Xo)y(R,.2,0,0,"film",S);t.setRenderTarget(null),S.dispose();function w(R,M,b,C,D,U=0,B=!1){if(u=D-g,g=D,C!=="explore"&&(c=null),!e&&u>0&&u<.25&&C!=="paused"&&p>6&&(v=u>.041?v+1:Math.max(0,v-1),m=u<.023?m+1:Math.max(0,m-1),(v>=10||m>=150)&&D-x>2.5)){let ae=Ke(f+(v>=10?-.1:.05),.55,1);ae!==f&&(x=D),f=ae,v=m=0}A();let V=eS(R),F=Xo[V],Z=C==="cover"?Xo[4]:F;y(Z,C==="cover"?D:C==="explore"&&(V===6||V===7)?U:R-F.start,M,b,C,s,B);let H=0,ee=B&&V===3?.29:.78;if((C==="film"||C==="paused"&&!e)&&F.end-R<ee&&(!e||V!==9)){let ae=F.end-R;H=1-ae/ee;let ge=V===9?Xo[4]:Xo[V+1];y(ge,V===9?D:-ae,M,b,V===9?"cover":"film",r,B)}a(H*H*(3-2*H),C==="paused"?R:D,e?Math.min(1,D/1.3,(153-D)/1.26):1),p++}return{paint:w,renderer:t}}var ut=i=>document.getElementById(i),Pf=ys/8,tS=-88,y0=document.body.classList,qo=tS,Fh=!0,Uh=0,If=-1,rc=0,oc=0,Ih=0,Ei=0,Hs,Oh=!1,Cf=0,Lh=0,Dh=0,Nh=ys/153,Dr=new Set;function Bh(){if(!Hs){let i=scoreClips[0];Hs=new Audio(URL.createObjectURL(new Blob([i],{type:"audio/mpeg"}))),Hs.loop=!0,Hs.volume=0}Oh&&!document.hidden&&ut("sound").getAttribute("aria-pressed")==="true"?Hs.play().catch(()=>{}):Hs.pause()}function Lf(i){Fh=i,ut("glide").textContent=i?"Pause flight":"Resume flight",ut("glide").setAttribute("aria-pressed",i)}function Df(i){qo=i*Pf+Mp[i],rc=oc=Ih=Ei=Lh=Dh=0,ut("flyover").classList.remove("gone"),ut("world").animate([{opacity:.65},{opacity:1}],{duration:650,easing:"ease-out"})}mf.forEach(([i],e)=>{let t=document.createElement("button");t.innerHTML="<i></i><span>"+i+"</span>",t.title=t.ariaLabel=i,t.onclick=()=>Df(e),ut("stops").appendChild(t)});ut("glide").onclick=()=>Lf(!Fh);ut("climb").onclick=()=>{Ei=Ke(Ei+28,-76,76)};ut("dive").onclick=()=>{Ei=Ke(Ei-28,-76,76)};ut("orient").onclick=()=>{rc=oc=Ei=0};ut("ambience").onclick=()=>{ut("sound").click(),ut("ambience").textContent=ut("sound").innerText.trim(),Bh()};ut("wide").onclick=()=>ut("full").click();document.fullscreenEnabled||(ut("wide").hidden=!0);function M0(){Oh=!0,y0.add("visiting"),ut("flyover").hidden=!1,ut("flyover").classList.remove("gone"),ut("ambience").textContent=ut("sound").innerText.trim(),Df(0),Lf(!0),Nh=ys/153,Uh=performance.now(),If=-1,Bh()}function b0(){Oh=!1,Dr.clear(),ut("flyover").hidden=!0,y0.remove("visiting"),Bh()}function S0(i,e){rc-=i*.005,oc=Ke(oc+e*.005,-1.56,1.31)}function T0(i){Ei=Ke(Ei-i*.068,-76,76)}function w0(i){let e=i.key.toLowerCase();e==="f"&&ut("wide").click(),e==="m"&&ut("ambience").click(),e===" "&&(i.preventDefault(),i.repeat||Lf(!Fh)),e==="r"&&ut("orient").click(),/^[1-8]$/.test(e)&&Df(+e-1),Dr.add(e)}addEventListener("keyup",i=>Dr.delete(i.key.toLowerCase()));addEventListener("blur",()=>Dr.clear());document.addEventListener("visibilitychange",()=>{Oh&&(Uh=performance.now(),Bh())});function A0(i,e,t){let n=Math.min(.16,Math.max(0,(i-Uh)/1e3));Uh=i;let s=(u,h)=>+Dr.has(u)-Dr.has(h),r=s("w","s")+s("arrowup","arrowdown"),o=r?r*47:Fh?ys/153:0,a=1-Math.exp(-n*9);qo+=o*n+(Nh-o)*a/9,Nh+=(o-Nh)*a,Math.abs(qo)>2*ys&&(qo%=ys),rc+=n*(s("a","d")+s("arrowleft","arrowright"))*1.09,Ei=Ke(Ei+n*29*s("e","q"),-76,76),Ih+=(Ei-Ih)*(1-Math.exp(-n*3));let l=1-Math.exp(-n*16);Lh+=(rc-Lh)*l,Dh+=(oc-Dh)*l,Object.assign(bt,bp(qo,Lh,Dh,Ih));let c=Math.floor((qo+ys*4+.53*Pf)%ys/Pf);if(c!==If){If=c;let[u,h]=mf[c];ut("place").textContent=u,ut("story").textContent=h,ut("number").textContent="0"+(c+1)+" \xA0 / \xA0 08",[...ut("stops").children].forEach((d,f)=>d.setAttribute("aria-current",c===f))}Cf+=n*(.42-Cf),Hs&&(Hs.volume=Ke(Cf)),ut("flyover").classList.toggle("gone",e>4700&&!t&&!Dr.size&&!document.querySelector("#flyover button:hover"))}var hi=typeof scoreClips<"u",Nf,Uf=[],Nr,ac,Ff=0,E0=!0;function R0(i){E0=i,Nr&&Nr.gain.setTargetAtTime(i?.91:0,Nr.context.currentTime,.017)}function kh(i,e){let t=Wt[i][0]+([1.4,2.375,8,2,3][i]??1.4);return e?qr(t):t}function Of(){Ff++;for(let i of Uf)i.stop(),i.disconnect();Uf=[]}function C0(i,e,t,n,s){if(!hi)return;Of();let r=Ff;return Nf||(Nr=i.createGain(),Nr.gain.value=E0?.91:0,Nr.connect(e),ac=i.createGain(),ac.connect(t),Nf=Promise.all(scoreClips.map(o=>i.decodeAudioData(o.slice().buffer)))),Nf.then(([o,...a])=>{if(r!==Ff)return;let l=n===null?0:Math.max(0,(performance.now()-n)/1e3),c=i.currentTime;function u(g,v,m,p=null){if(l>=v+g.duration)return;let x=i.createBufferSource();if(x.buffer=g,p){let _=i.createGain();_.connect(m),x.connect(_),f(_.gain,p)}else x.connect(m);x.start(c+Math.max(0,v-l),Math.max(0,l-v)),Uf.push(x)}let h=s?qr(61.5)-61.5:0,d=[[0,.43],[91+h,.43],[93+h,.7],[95+h,.44],[148+h,.44],[152+h,.75],[153+h,0]];function f(g,v){g.cancelScheduledValues(c);let m=v[0][1];for(let p=1;p<v.length;p++){let[x,_]=v[p-1],[y,A]=v[p];x<=l&&y>l&&(m=_+(A-_)*(l-x)/(y-x))}g.setValueAtTime(m,c);for(let[p,x]of v)p>l&&g.linearRampToValueAtTime(x,c+p-l)}if(f(ac.gain,d),!h)u(o,0,ac);else{let g=Math.ceil(h/(o.duration-5)),v=h/g,m=o.duration-v;for(let p=0;p<=g;p++){let x=p*v,_=x+o.duration;u(o,x,ac,[[x,p?0:1],[x+m,1],[_-m,1],[_,p===g?1:0]])}}a.forEach((g,v)=>u(g,kh(v,s),Nr))})}var EA=Math.PI*2,zf=i=>Math.max(0,Math.min(1,i));function Ri(i){let e=zf(i);return e*e*(3-2*e)}var Ln=(i,e,t,n,s)=>Ri((i-e)/n)*Ri((t-i)/s),P0=i=>440*2**((i-69)/12),pn,lc,Xi,I0,zh=!1,L0=!1,kf=-1,Bf=0,cc=[[0,35,47,54,57,62,66,69,74,76],[7,31,43,50,57,59,66,74,71,69],[14,38,50,57,62,64,69,66,69,74],[20,35,47,54,57,62,66,76,74,71],[25,33,45,52,59,62,69,69,71,76],[31,38,50,57,62,66,69,78,76,74],[47,40,47,55,59,62,67,71,74,76],[53,31,43,50,57,59,62,67,69,74],[57,33,45,52,57,62,64,71,76,81],[61.5,38,50,57,61,64,66,78,76,74],[68,37,45,52,57,61,64,69,73,76],[74,35,47,54,57,62,66,74,71,66],[79,28,47,52,55,59,62,67,71,74],[84,31,43,50,57,59,66,69,74,78],[89,33,45,52,57,62,64,76,81,78],[94,38,50,57,62,66,69,69,74,76],[99,37,45,52,57,61,64,78,76,73],[104,35,47,54,57,62,69,74,81,83],[111,31,43,50,55,59,66,83,81,78],[117,38,50,54,57,62,64,74,69,66],[123,40,47,52,55,59,66,71,74,76],[129,31,43,50,57,59,66,78,74,71],[135,33,45,52,57,61,64,69,73,76],[142,38,50,57,62,64,66,69,74,76],[153,38,50,57,62,64,66,74,69,62]];function nS(i){let e=i,t=1273,n=()=>(t=t*16807%2147483647)/2147483647;function s($,De){return $.connect(De),$}function r($,De=0){let I=s(e.createGain(),$);return I.gain.value=De,I}function o($,De){let I=s(e.createStereoPanner(),$);return I.pan.value=De,I}function a($,De,I,Re){let _e=s(e.createBiquadFilter(),$);return _e.type=De,_e.frequency.value=I,_e.Q.value=Re,_e}function l($,De,I="sine",Re=0){let _e=s(e.createOscillator(),$);return typeof I=="string"?_e.type=I:_e.setPeriodicWave(I),_e.frequency.value=De,_e.detune.value=Re,_e.start(),_e}function c(...$){let De=new Float32Array($.length+1),I=new Float32Array($.length+1);return I.set($,1),e.createPeriodicWave(De,I)}function u($,De=0){let I=e.createBuffer(2,Math.round(e.sampleRate*$),e.sampleRate);for(let Re=0;Re<2;Re++){let _e=I.getChannelData(Re);for(let Se=0;Se<_e.length;Se++){let le=Se/e.sampleRate;_e[Se]=(2*n()-1)*(De?Math.exp(-le*De)*Ri(le/.027):1)}}return I}let h=u(3.23);function d($,De){let I=s(e.createBufferSource(),$);return I.buffer=h,I.loop=!0,I.playbackRate.value=De,I.start(),I}lc=r(e.destination,L0?0:1),Xi=r(lc);let f=s(e.createWaveShaper(),Xi);f.curve=Float32Array.from({length:4097},($,De)=>.84*Math.tanh((De/2048-1)*1.36));let g=a(hi?r(f,.56):f,"highpass",24,.7),v=s(e.createConvolver(),a(r(g,.39),"lowpass",4600,.54));v.buffer=u(3.15,2.12);let m=a(g,"lowpass",5200,.45);hi?m.disconnect():m.connect(v);let p=a(m,"lowpass",1600,.56),x=c(1,.51,.24,.065,.041,.028,.013,.008),_=c(1,.43,.265,.17,.098,.061,.053,.029,.028,.016,.013,.009),y=c(1,.29,.115,.08,.046,.03,.017),A=c(1,.17,.12,.27,.02,.07),S=[];for(let $=0;$<2;$++){let De=r(p),I=[];for(let Re=0;Re<6;Re++){let _e=r(De,[.156,.103,.085,.078,.058,.047][Re]),Se=[];for(let le=0;le<3;le++){let $e=o(r(_e,le===1?.47:.34),(le-1)*(Re<2?.31:.83)),ve=l($e,110,Re<2?x:_,(le-1)*5.5+n()-.5);l(r(ve.detune,Re<2?1.4:3.1),.21+.65*n()),Re>=3&&l(r(ve.detune,1.65),4.62+n()*.67),Se.push(ve)}I.push(Se)}S.push({parts:I,level:De,note:-1})}let w=[];for(let $=0;$<6;$++){let De=r(o(m,($%3-1)*.36)),I=l(De,440,y,-1.7),Re=l(r(De,.29),880,A,3.1);w.push({amp:De,toneA:I,toneB:Re,note:-1})}let R=r(g),M=l(r(R,.092),49,x),b=l(r(R,.068),51),C=l(r(R,.028),98,_),D=r(g);d(a(D,"lowpass",233,.76),.76);let U=r(g);d(a(U,"bandpass",420,2.8),1.18);let B=r(g),V=a(B,"lowpass",790,.57);d(V,.84);let F=r(g),Z=a(F,"lowpass",198,.79);d(Z,.55),d(a(r(F,.24),"bandpass",385,.65),.92);let H=l(r(F,.065),44,x),ee=r(g);d(a(ee,"bandpass",735,.52),.73),d(a(r(ee,.22),"bandpass",4700,.83),1.17);let ae=r(o(g,-.6)),ge=r(o(g,.48)),Be=l(ae,2200),rt=l(ge,2750),at=r(m),je=l(at,164,y),Y=-2,J=0;function re($,De,I=.035){let Re=e.currentTime;$.cancelScheduledValues(Re),$.setTargetAtTime(De,Re,I)}function Ue($,De){$.frequency.setValueAtTime(P0(De),e.currentTime)}function Ee($,De,I,Re,_e,Se){let le=cc[$],$e=S[De];$e.note!==$&&($e.parts.forEach((st,P)=>st.forEach(T=>Ue(T,le[1+P]))),$e.note=$);let ve=.94+.06*Math.cos(.72*e.currentTime);re($e.level.gain,I*_e*ve,.075);let ze=Re-le[0],Pt=(cc[$+1]?.[0]??159)-le[0];for(let st=0;st<3;st++){let P=w[De*3+st],T=le[st+7];P.note!==T&&(Ue(P.toneA,T),Ue(P.toneB,T+12),P.note=T);let z=Se?(e.currentTime+De*.88)%8.25-st*2.27-.45:ze-.48-Pt*(st===0?0:st===1?.27:.48),q=Ri(z/.083)*Math.exp(-Math.max(0,z)*.86);re(P.amp.gain,q*I*(Re>110?.091:.052),.024)}}return($,De,I=!1)=>{let Re=e.currentTime;for(($<Y||$>Y+.65)&&(J=0,Y>=0&&(Xi.gain.cancelScheduledValues(Re),Xi.gain.setValueAtTime(0,Re))),Y=$;J+1<cc.length&&$>=cc[J+1][0];)J++;let _e=$-cc[J][0],Se=Ri(_e/1.85),le=I?Ln($,53,59,.8,.5)+Ln($,60.75,61.5,.3,.3):Ln($,53,61.5,.8,.3),$e=Ln($,0,31,5,.76),ve=Ln($,84,119,17,12),ze=De<.3,Pt=.75+.29*$e+.22*le+.59*ve,st=ze?.83+.17*Math.sin(.46*Re):1;if(re(p.frequency,930+$e*1150+650*le+1550*ve+210*Math.cos(.6*Re),.14),Ee(J,J%2,J?Math.sin(Se*Math.PI/2):1,$,Pt*st,ze),J)Ee(J-1,1-J%2,Math.cos(Se*Math.PI/2),$,Pt*st,ze);else{re(S[1].level.gain,0);for(let te=3;te<6;te++)re(w[te].amp.gain,0)}let P=zf($/30.5),T=Ln($,14,31,7,4),z=47+31*P+8*T;re(R.gain,$e*(.48+.59*P)),re(M.frequency,z),re(b.frequency,z+1.75+P*2.35),re(C.frequency,2*z+P*103),re(D.gain,$e*(.33+.27*T)),re(U.gain,$e*(.19+.14*Math.sin(4*$+.05*$*$))),re(B.gain,Ln($,47,58,.42,6)*.53),re(V.frequency,410+Ri(($-47)/5)*1290),re(F.gain,le*(.8+Ri(($-53)/8)*.44)),re(Z.frequency,133+147*Ri(($-53)/8)+20*Math.sin(Re*8.4)),re(H.frequency,35+17*Ri(($-53)/8)+.8*Math.cos(Re*9.2));let q=$-79,Q=Math.floor(q/.625);re(je.frequency,P0([52,59,66,59,62,66,71,74][Q&7]),.012),re(at.gain,Ln($,79,98,2,4)*.051*Math.exp(-5*(q-Q*.625)),.025);let X=Ln($,111,142,2.5,1.7);re(ee.gain,X*(.075+.097*Ri(($-126)/5))*(.83+.17*Math.sin(Re*.93)));let Me=($+1.77)%6.33,oe=($-.72)%5.96;re(ae.gain,X*.011*(Ln(Me,0,.34,.043,.2)+Ln(Me,.37,.67,.044,.16)),.019),re(Be.frequency,1820+385*Ri(Me/.22)+130*Math.sin(Me*32),.016),re(ge.gain,X*.006*Ln(oe,.72,1.4,.14,.29),.022),re(rt.frequency,2320+460*Math.sin(oe*11)+110*Math.cos(oe*46),.015);let Te=$>=31&&$<47,Ae=Ln($,0,153,1.7,4.1)*(1-Ln($,30.18,47.92,.72,.92));Te?(Xi.gain.cancelScheduledValues(Re),Xi.gain.setValueAtTime(0,Re)):re(Xi.gain,Ae,.024)}}var D0=!1;function Vh(i,e,t=e,n=!1){if(D0=n,zh=i,!i){if(hi&&Of(),pn){let s=pn.currentTime;Xi.gain.cancelScheduledValues(s),Xi.gain.setTargetAtTime(0,s,.014),clearTimeout(Bf),Bf=setTimeout(()=>{!zh&&pn.state==="running"&&pn.suspend().catch(()=>{})},220)}return}if(clearTimeout(Bf),!pn){if(!globalThis.AudioContext)return;pn=new AudioContext,I0=nS(pn)}(pn.state==="suspended"||pn.state==="interrupted")&&pn.resume().catch(()=>{}),kf=-1,hi&&C0(pn,lc,Xi,t,n),Number.isFinite(e)&&Vf((performance.now()-e)/1e3,!0,1)}function N0(i){if(L0=i,pn){let e=pn.currentTime;lc.gain.cancelScheduledValues(e),lc.gain.setTargetAtTime(i?0:1,e,.021)}}function Vf(i,e,t=1){if(pn){if(!e){zh&&Vh(!1);return}zh||Vh(!0),!(pn.currentTime-kf<.013)&&(kf=pn.currentTime,I0(zf(i/153)*153,t,D0))}}var U0=[[1.4,3.43,"There are twelve of us aboard."],[3.87,6.86,`I can hear the man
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
to see what you\u2019ve built.`]];function F0(i){return i.map(([e,t,n],s)=>{let r=i[s+1]?.[0]??1/0;return[e,r-t<=.7?r:t,n]})}function O0(i,e){let t=i.findIndex(([c,u])=>c<=e&&e<u);if(t<0)return null;let[n,s,r]=i[t],o=i[t-1]?.[1]===n?1:(e-n)/.16,a=i[t+1]?.[0]===s?1:(s-e)/.22,l=Math.min(1,o,a);return{copy:r,opacity:l*l*(3-2*l)}}var B0=["Bore","Bank","Burn","Freight","Moon","Cities","Limits","Source"],Sn={ride:0,along:500,n:1,alt:18,wing:0,nose:1,seconds:2.5,segment:0,progress:50,dry:48.5,eff:70,price:3,interval:1,amort:500,capex:20,track:20,year:4,pax:.5,availability:90,local:1,housing:22.5,section:"E"},Xt=i=>"<p>"+i+"</p>",Ts=(i,e)=>"<small>"+i+"</small><h3>"+e+"</h3>",Fr=i=>'<div class="tiles">'+i.map(([e,t])=>"<div><label>"+e+"</label><b>"+t+"</b></div>").join("")+"</div>",Yi=i=>"<dl>"+i.map(([e,t])=>"<dt>"+e+"</dt><dd>"+t+"</dd>").join("")+"</dl>",Or=(...i)=>'<nav class="refs">'+i.map(e=>'<button data-ref="'+e+'">Appendix '+e+" \u2197</button>").join("")+"</nav>",z0=(i,e)=>'<figure><svg viewBox="0 0 440 198">'+i+"</svg><figcaption>"+e+"</figcaption></figure>",k0=(i,e,t,n,s="#597483",r="")=>'<line stroke="'+s+'" x1="'+i+'" x2="'+t+'" y1="'+e+'" y2="'+n+'" '+r+"/>",Ur=(i,e,t,n="#bed1dd",s="start")=>'<text fill="'+n+'" x="'+i+'" y="'+e+'" text-anchor="'+s+'">'+t+"</text>",V0=(i,e,t=2)=>'<path d="'+i+'" stroke="'+e+'" stroke-width="'+t+'" fill="none"/>',hc="#ffd396",uc="#7ed9ec",Hh="#fff9ec",ui=(i,e,t)=>'<label class="select">'+e+'<select data-param="'+i+'">'+t.map(([n,s])=>"<option "+(Sn[i]==n?"selected":"")+' value="'+n+'">'+s+"</option>").join("")+"</select></label>",qi=(i,e,t,n,s,r)=>'<label class="slider">'+e+'<output data-value="'+i+'">'+Sn[i]+"</output>"+r+'<input type="range" data-param="'+i+'" min="'+t+'" max="'+n+'" step="'+s+'" value="'+Sn[i]+'"></label>';function Gh(i,e,t,n,s){let r="";for(let o=0;o<5;o++)r+=k0(14,13+o*39,426,13+o*39,"#304557");for(let[o,a]of i){let l="";for(let c=0;c<=120;c++)l+=(c?" L":"M")+(14+412*c/120)+" "+(169-156*Ke(o(c/120)));r+=V0(l,a,2.3)}return e!==null&&(r+=k0(14+e*412,5,14+e*412,171,Hh,'stroke-dasharray="3,3"')),z0(r+Ur(14,189,t)+Ur(426,189,n,"#bed1dd","end"),s)}function sS(){let{ride:i,along:e}=Sn,t=fp(),n=e/di,s=bc[i][1],r=i?490:Ii,o=Math.sqrt(s*s+2*9.80665*1e4),a=2*Xr/r,l=di/r,c=2*tr/(r+o),u=2e4/(o+s),h=Math.hypot(1,r/9.80665/(a-(i?.5:2))),d=1+(o-r)/9.80665/(c-(i?.2:.8)),f=y=>Tc(y,r),g=i?58.402:t.peak,v=74,m=163,p="M 18 163 H 74",x="";for(let y=0;y<=100;y++){if(y){let A=As((y-.5)/100);v+=2.06*Math.cos(A),m-=2.06*Math.sin(A),p+=" L"+v+" "+m}y===Math.round(100*n)&&(x='<circle cx="'+v+'" cy="'+m+'" r="5" fill="'+Hh+'"/>')}let _=V0(p+" V 12",hc,2.5)+x+Ur(18,186,"From the hall")+Ur(214,22,"To the shaft")+Ur(265,90,K(e,0)+" m into bend",Hh)+Ur(265,112,K(As(n)*180/Math.PI,1)+"\xB0 above level",hc)+Ur(265,134,K(f(n),2)+" g",uc);return z0(_,"The kilometre where the track turns vertical. The white dot follows the ship at "+r+" m/s. The straight sections continue beyond the drawing.")+Fr([["Departure altitude",K(t.entrance,1)+" m"],["Tightest radius",K(t.r,1)+" m"],["Bend rise",K(t.rise,1)+" m"],["Bend run",K(t.run,1)+" m"]])+Gh([[y=>f(y)/d,uc]],n,"Into the bend \xB7 1 g","Vertical \xB7 1 g","The coils turn the ship and support its weight. The load peaks at "+K(g,2)+" g just before the midpoint. The strongest push comes later.")+Ts("From the valley","Most of the push is vertical")+Yi([["2 km horizontal",K(a,2)+" s \xB7 "+K(h,2)+" g"],["1 km bend",K(l,2)+" s \xB7 "+K(g,2)+" g"],["7.2 km vertical",K(c,2)+" s \xB7 "+K(d,2)+" g"],["Coils end at 8 km",K(a+l+c,2)+" s \xB7 "+K(o,2)+" m/s"],["Free flight in vacuum",K(u,2)+" s"],["Release at 18 km",K(a+l+c+u,2)+" s \xB7 "+K(s,0)+" m/s"]])+Xt("The first three rows give the duration and peak load on each section. Acceleration rises and falls smoothly on the straights. The powered track fits within the available height. The shaft still needs a geological survey.")+Ts("The unpowered climb","Room to move")+Fr([["Clear bore","68 m"],["Summit width","1,200 m"],["Crown width","120 m"],["Frame and liner","11.84 Mt"]])+Xt("The Earth turns beneath both flights. At latitude 28.5\xB0 the passenger ship finishes 5.69 m farther west than fast freight. In still air the centre of the tube follows the midpoint between the two paths.")+Xt("Give each ship a 30 m envelope and another 1.5 m on every side. A minute of wind peaking at 20 m/s and a 10 \xB0C difference across the frame leave 8.38 m to spare. With twice the wind speed the trial falls short by 5.90 m. The model leaves safe limits for flight unresolved.")+Or("E","F","F2")}function rS(){let{n:i,alt:e,wing:t,nose:n,seconds:s}=Sn,r=t?Sc(i,e,3e3,.3,2,n):Sc(i,e,2e3,.5,1.5,n),o=Math.exp(-s/r.tau);return Fr([["Dynamic pressure",K(r.q/1e3,1)+" kPa"],["Initial lift",K(r.lateral/9.80665,2)+" g"],["Full lift impulse",K(r.side,0)+" m/s"],["Lift and drag",K(r.combined,2)+" g"]])+Gh([[a=>Math.exp(-30*a/r.tau),uc],[a=>Math.exp(-15*a/r.tau),hc],[a=>1-Math.exp(-30*a/r.tau),Hh]],s/30,"Exit \xB7 100% load","30 seconds","Blue shows force, gold shows nose heating and white shows accumulated lift impulse. Each curve uses its own peak as 100%.")+Yi([["Lift impulse so far",K(r.gain(s))+" m/s"],["Instantaneous q",K(r.q*o/1e3)+" kPa"],["Nose heat flux now",K(r.heat*Math.sqrt(o)/1e6,3)+" MW/m\xB2"],["Integrated heat to infinity",K(r.heatTotal/1e6,2)+" MJ/m\xB2"],["Exit lift / drag",K(r.F/1e6)+" / "+K(r.D/1e6)+" MN"],["Wing root \xB7 4 m lever",K(r.F*2/1e6)+" MN\xB7m"],["Ideal section stress",K(r.stress/1e6)+" MPa"],["Separate peak in launcher",r.limit+" g"]])+Xt("At "+e+" km the model uses "+K(r.rho,3)+" kg/m\xB3. Dynamic pressure is \xBD\u03C1v\xB2. The lift impulse follows F\u2080\u03C4(1 \u2212 exp(\u2212t/\u03C4))/m with \u03C4 = 7,500/v = "+K(r.tau,2)+" s. Nose heating uses Sutton\u2013Graves at the selected radius.")+Xt("This first estimate holds speed and direction fixed. In the flight calculation the wing turns with the ship and drag slows the climb. At passenger ignition, eleven seconds after release at 18 km, Halcyon is moving east at 82 m/s relative to the air and still climbing at 610 m/s.")+Xt("The controls change only the estimate of aerodynamic loads and heating. The masses and engine duty below belong to the reference flight from 18 km. Changing the route or the wing would require a new trajectory.")+Yi([["Departure mass",K(r.mass,i?1:3)+" t"],["Lifting area",K(r.S,1)+" m\xB2"],["Propellant loaded",K(r.prop,3)+" t"],["Engine duty",K(r.dv/1e3,3)+" km/s"],["Mass in orbit",K(r.arrival,i?2:3)+" t"],[i?"Cargo":"Passenger manifest",K(r.payload,i?1:3)+" t"]])+Or("A","C2","C3","D")}function oS(){let{segment:i,progress:e}=Sn,t=e/100,n=[0,kt,kt+Es][i],s=[kt,Es,ia][i],r=u=>u===1&&i===2?$n:n+u*s,o=r(t),a=wc(o),l=Yr($n),c=u=>u.mass-Ut.dry-Ut.payload;return Fr([["Since ignition",K(o,2)+" s"],["Vehicle mass",K(a.mass,3)+" t"],["Thrust acceleration",K(a.accel,2)+" g"],["Engine \u0394v",K(a.delta/1e3,3)+" km/s"]])+Gh([[u=>Yr(r(u)).mass/Ut.mass,uc],[u=>Yr(r(u)).accel/5,hc]],t,["Ignition","Main cutoff","Restart"][i],K(s,2)+" s","Blue shows mass as a fraction of departure mass. Gold shows thrust acceleration relative to 5 g. Each phase has its own time scale.")+Yi([["Phase",a.phase],["Altitude",K(a.altitude/1e3,2)+" km"],["Climb",K(Math.abs(a.radial)<.05?0:a.radial,1)+" m/s"],["Inertial speed along horizon",K(a.tangent/1e3,3)+" km/s"],["Vacuum specific impulse","452.3 s"],["Mass flow",K(a.flow*1e3,0)+" kg/s"],["Thrust",K(a.thrust,3)+" MN"],["Propellant left",K(c(a),3)+" t"],["Circular speed at 200 km",K(cp,3)+" km/s"]])+Ts("The passenger flight","Waiting for the last 79 m/s")+Xt("Eleven seconds after release the engines light at 25.6 km. They give up to 6.84 MN. After "+K(kt,1)+" seconds the ship is 120 km up and climbing at 145 m/s. It already has almost all the sideways speed it needs.")+Xt("The engines stay silent for "+K(Es,0)+" seconds. Near the top of the arc, a "+K(ia,1)+" second restart at 3 g adds the final 79 m/s. The flight assumes precise throttling and a reliable restart.")+Yi([["Departure",K(Ut.mass,3)+" t"],["Dry ship",K(Ut.dry,3)+" t"],["Twelve travellers and supplies",K(Ut.payload,3)+" t"],["Propellant loaded",K(Ut.prop,3)+" t"],["Propellant in orbit",K(c(l),3)+" t"],["Reserve",K(Ut.reserve,3)+" t"],["Beyond reserve",K((c(l)-Ut.reserve)*1e3,0)+" kg"]])+Xt("A single uninterrupted burn would leave just 0.85 t of propellant in orbit. The two-burn margin is small enough that winds, engine start or a heavier ship could consume it. The planar model stops at insertion.")+Or("B","C","D","Q")}function aS(){let{dry:i,price:e,interval:t,amort:n,capex:s,eff:r}=Sn,o=xp(void 0,i/481.1,r/100),a=481.1*o.fraction,l=a*8760/t;return Fr([["Dry fraction",K(i/481.1*100,2)+"%"],["Mass ratio",K(o.R,3)],["Paying load",o.viable?K(a,1)+" t":"None"],["Cargo per year",o.viable?K(l,0)+" t":"None"]])+(o.viable?Yi([["Launch per kg delivered",K(o.gross,2)+" kg"],["Propellant per kg delivered",K(o.prop,2)+" kg"],["H\u2082 / O\u2082",K(o.hydrogen,2)+" / "+K(o.oxygen,2)+" kg"],["Launcher draw",K(o.launch)+" kWh/kg"],["Propellant production",K(o.fuel)+" kWh/kg"],["Total electricity",K(o.total)+" kWh/kg"],["Energy alone","$"+K(o.total*e/100,2)+"/kg"]]):'<p class="warning">No deliverable payload. The ship alone consumes the 96.1 t available for ship and cargo. A cost per kilogram requires a positive payload.</p>')+Xt("Departure mass stays at 481.1 t. The tanks hold 385 t, including 4.85 t set aside for arrival. Each extra tonne of ship displaces a tonne of freight. The reference flight delivers 47.6 t.")+Xt("Release is vertical at 3 km/s and 18 km altitude. The freight flight assumes 5.85 MN, 465 s specific impulse and an engine duty of 7.120 km/s. The electricity estimate uses 5.5 parts oxygen per part hydrogen and the higher processing inputs from M.")+Ts("From a pulse to a port","What each flight costs")+Yi([["Work including climb","2.249 TJ"],["Powered track","14.29 s"],["Launcher at "+r+"%",K(2.248954/3.6*100/r,3)+" GWh"],["Mean during push",K(2.248954/14.292073*1e3*100/r,1)+" GW"]])+(o.viable?Yi([["Facility over 30 years","$"+K(s*1e9/(l*1e3*30),2)+"/kg"],["$500M ship \xB7 "+K(n,0)+" flights","$"+K(5e5/(n*a),2)+"/kg"]])+Xt("The timetable assumes a full load on every departure. Capital figures exclude financing, labour, inspections and maintenance. The essay budgets $100\u2013300/kg for the first generation."):"")+Or("G","K","M","Q")}function cS(){let{track:i,eff:e,price:t}=Sn,n=ji.v,s=n*n/2,r=s/36e5*100/e;return Fr([["Open rail",K(s/(i*9.80665)/1e3,2)+" km"],["To escape speed",K(n/(i*9.80665),2)+" s"],["Electricity",K(r,3)+" kWh/kg"],["Cost of throw",K(r*t,2)+" \xA2/kg"]])+Gh([[o=>o*o,hc],[o=>o,uc]],null,"Start","2.38 km/s","Blue is the fraction of release velocity. Gold is the fraction of track traversed under constant acceleration.")+Xt("The animation uses the 20 g case. Surface gravity on the Moon is 1.62 m/s\xB2, but the acceleration in the table is measured in Earth gravities. The rail is open to vacuum. The price stops at escape and excludes capture.")+Ts("Apollo sample mix","The greater power bill")+Yi([["Bound oxygen / silicon","45% / 21%"],["Aluminium / calcium","11% / 11%"],["Iron / magnesium","6% / 5%"],["Other elements","1%"],["Launch \xB7 500 Mt/yr at 70%","63.9 GW"],["Processing \xB7 30\u2013100 kWh/kg","1.7\u20135.7 TW"]])+Xt("This is one regolith mix. The heavy processing case is speculative. A 2.6 s round trip to Earth suits supervision. Machines still have to close their own control loops.")+Or("H","J","P")}function lS(){let{year:i,pax:e,availability:t,housing:n,local:s}=Sn,r=cu(i,e,t/100,n,s),o=8760*t/100,a=r.places*1e6/12,l=r.goods*1e6/47.6,c=Math.ceil(a/o),u=Math.ceil(l/o);return Fr([["New places a year",K(r.places,2)+" M"],["Industrial goods",K(r.goods,2)+" Mt/yr"],["Passenger launchers",K(c,0)],["Freight launchers",K(u,0)]])+Xt("Suppose every new resident came from Earth. Each passenger departure carries twelve people. A freight flight delivers 47.6 t. At one departure per available hour the two services together would need "+K(c+u,0)+" launchers.")+Yi([["Lunar exports",r.L+" Mt/yr"],["Parts per resident",K(r.parts,3)+" t"],["Assumed Earth freight capacity",r.capacity+" Mt/yr"],["Capacity / goods needed",K(r.capacity/r.goods,2)+"\xD7"],["Freight flights per year",K(Math.ceil(l),0)],["Passenger flights per year",K(Math.ceil(a),0)],["Cumulative housing since 2070",K(r.built,1)+" M"],["Lunar launch only",K(r.moon,1)+" GW"],["Earth goods \xB7 116 kWh/kg",K(r.average,1)+" GW"],["PV at 34% to 21.4%",K(r.average/.34,0)+"\u2013"+K(r.average/.214,0)+" GW"]])+Xt("The solar estimate covers goods alone. On the learning curve, imports per resident fall towards 0.25 t as workshops mature. Housing assumes all the parts arrive and uses straight lines between lunar export milestones.")+Ts("A larger ferry","What if one flight carried 100 t?")+Xt("In this separate illustration each passenger takes "+K(e,1)+" t of capacity including their share of the cabin and supplies. Pooling passengers and goods gives "+K(r.demand,2)+" Mt a year and "+r.launchers+" hourly launchers. A ship that size has yet to be designed.")+Ts("Two construction cases","A ring for ten thousand")+Xt("The opening city weighs 150,000 t, of which 135,000 t comes from the Moon. Appendix L separately uses 225,000 t of lunar material per city. At 500 m radius, a "+K(Gr(0).period,2)+" s rotation gives 1 g at the deck. The radius, 320 m width, 130 m vault and eight districts are visual assumptions. Their structure, water inventory and mass have not been sized against this budget.")+Xt("With the heavier design, 500 Mt/yr held from 2150 to 2200 yields total housing for "+K(cu(5).built/1e3,2)+" billion, short of the 3.3 billion illustration. A place to live and a fare to reach it are separate constraints.")+Or("L","O","P")}function hS(){return[["The bore","The turn fits below the summit because the ship enters it slowly. The builders would still have to sink a 7.2 km shaft and align the coils in hot, stressed rock.","E"],["The pylon","This trial dispenses with external stays. The frame has to resist buckling, and the supports must let the liner expand without losing vacuum. Loads on real joints and foundations remain open.","F"],["The flight","The passenger flight reaches 6.88 g in the shaft. The climb to orbit assumes an engine restart, leaving about 470 kg beyond reserve. Human tolerance, a reusable heat shield and a three-dimensional trajectory through real winds remain open.","C3"],["The fare","The author\u2019s 2040 test compares sustained prices with $200/kg and $50/kg. Cheap competing launch could remove the economic case for fixed works until volumes grow.","K"],["The atmosphere","The 2035 ozone test concerns a tenfold increase in hydrocarbon activity. Upper-stage water, re-entry metals, land, water supply and orbital debris remain costs. A recovering river is a possible outcome.","N"],["The foundry","A four-cent throw leaves out processing. Early oxygen prototypes near 400 kWh/kg would need at least an order of magnitude improvement in the author\u2019s scenario.","P"],["The rendering","The cameras, geography, surface detail, vehicle attitude and family story are illustrative. The Halcyon concept is approximately 42 \xD7 24.88 \xD7 8 m, with a 16 m root chord, 1 m nose radius and the shared 490 m\xB2 planform. The cabin holds twelve cradles in six pairs. The 68 m bore allows for wind and two separate flight paths. The frame groups small bays for clarity. Earthset uses a moving viewpoint and compressed time.","R"]].map(([i,e,t])=>Ts("Design review",i)+Xt(e)+Or(t)).join("")}function uS(i){let e=ui("wing","Wing",[[0,"490 m\xB2 \xB7 C\u1D38 0.5 \xB7 L/D 1.5"],[1,"327 m\xB2 \xB7 C\u1D38 0.3 \xB7 L/D 2 \xB7 trial"]]),t=qi("eff","Efficiency",60,70,1,"%")+qi("price","Power price",1,10,.5,"\xA2/kWh");return[ui("ride","Flight",[[0,"Passenger"],[1,"Fast freight"]])+qi("along","Into bend",0,1e3,10," m"),ui("n","Load",bc.map(([n,s],r)=>[r,n+" \xB7 "+s+" m/s"]))+e+qi("alt","Exit altitude",15,30,.5," km")+qi("nose","Nose radius",.5,2,.1," m")+qi("seconds","After exit",0,30,.1," s"),ui("segment","Phase",[[0,"Main burn"],[1,"Coast"],[2,"Restart"]])+qi("progress","Through phase",0,100,1,"%"),qi("dry","Dry mass",35,100,.5," t")+t+ui("interval","Departures",[[1,"Hourly"],[6,"Every six hours"],[24,"Daily"]])+ui("amort","Vehicle uses",[50,100,500,2e3].map(n=>[n,n]))+ui("capex","Facility",[[20,"$20 billion"],[50,"$50 billion"]]),ui("track","Acceleration",[10,20,30,50].map(n=>[n,n+" g"]))+t,ui("year","Year",[1,2,3,4].map(n=>[n,$s[n][0]]))+ui("housing","Lunar mass",[[22.5,"22.5 t/person \xB7 L"],[13.5,"13.5 t/person \xB7 first city"]])+ui("local","Earth imports",[[1,"Learning curve"],[0,"Hold at 1.5 t/person"]])+qi("availability","Availability",50,100,1,"%")+qi("pax","Large ferry \xB7 per person",.2,2,.1," t"),"",ui("section","Appendix",appendixText.map(n=>[n.id,n.id+" \xB7 "+n.title]))][i]}var dS={...Sn};function H0(i,e){let t=["Inside the mountain","The exit pulse","Two burns to orbit","Payload and power","The lunar mass driver","How fast can a city fill?","What could stop the Bridge?","Technical appendix"];function n(s,r){let o=()=>i.querySelector("#results");function a(){o().innerHTML=s===7?appendixText.find(l=>l.id===Sn.section).html:[sS,rS,oS,aS,cS,lS,hS][s]()}i.innerHTML='<nav class="tabs">'+B0.map((l,c)=>'<button data-tab="'+c+'" aria-pressed="'+(s===c)+'">'+l+"</button>").join("")+"</nav>"+Ts("Bridge to Infinity \xB7 "+B0[s],t[s])+'<div id="inputs">'+uS(s)+"</div>"+(s<6?'<button id="reset">Reset assumptions \u21BA</button>':"")+'<div id="results" class="'+(s===7?"manuscript":"")+'"></div>',a(),i.closest("dialog").scrollTop=0,r&&i.querySelector("#ref-"+r)?.scrollIntoView({block:"center"}),i.oninput=l=>{let c=l.target.dataset.param;if(!c)return;Sn[c]=c==="section"?l.target.value:+l.target.value;let u=i.querySelector('[data-value="'+c+'"]');u&&(u.textContent=Sn[c]),a()},i.onclick=l=>{let c=l.target.closest("button,a");c&&(c.dataset.tab&&n(+c.dataset.tab),c.id==="reset"&&(Object.assign(Sn,dS),n(s)),c.dataset.ref&&(l.preventDefault(),Sn.section=c.dataset.ref,n(7,c.dataset.num)))}}n(e)}var G0=" \xA0 / \xA0 ",me=i=>document.getElementById(i),Kn=document.body.classList,zr=me("world"),ws=()=>performance.now(),fc=i=>[Math.floor(i/60),Math.floor(i%60)].map(e=>String(e).padStart(2,"0")).join(":"),Zf=i=>Wt[i+1]?.[0]??153,Ys=i=>Wt.findLastIndex(e=>e[0]<=i),Zn=!0,cn=!1,Dn=!1,Et=0,Wf=0,Xf=0,qf=-1,Xh=!1,Gs=!1,Br=!0,tn=null,Y0=0,Z0=0,Hf=0,Gf=0,Xs=!1,Ws=hi,dc=!1,Zo,xt=4,K0=0,Yf="",W0="",qh=!0,Zi=me("panel"),Yn=me("seek"),Ci=(i,e)=>{me(i).textContent!==e&&(me(i).textContent=e)},Yh=window.speechSynthesis;function J0(){let i=Yh?.getVoices().filter(e=>e.localService&&/^en\b/.test(e.lang))||[];return i.find(e=>/premium|enhanced|Samantha|Daniel/i.test(e.name))||i[0]}function j0(){hi?(me("voice").title="Original narration (V)",me("voice").setAttribute("aria-label","Original narration"),me("voice").setAttribute("aria-pressed",Ws)):me("voice").hidden=!J0()}Yh?.addEventListener("voiceschanged",j0);j0();function Zh(){Ws&&!hi&&Yh?.cancel(),Yf=""}var fS=F0(U0),pS=Wt.map(([i],e)=>fS.filter(([t])=>i<=t&&t<Zf(e))),mS=me("caption");function gS(i){let e=qs(Et)-kh(i,Xs)+kh(i,!1),t=O0(pS[i],e),n=t?.copy.replaceAll(`
`," ")??"";if(!hi&&Ws&&cn&&!Gs&&i!==2&&t&&n!==Yf){let s=new SpeechSynthesisUtterance(n);s.voice=J0(),s.rate=1.05,s.volume=.9,Yh.speak(s),Yf=n}Kn.toggle("subtitles",Br&&!!n),Ci("caption",Br?n:""),Br&&t&&(mS.style.opacity=t.opacity)}var vS=Wt.map(([i],e)=>{let t=document.createElement("div");return t.style.flex=Zf(e)-i,me("bars").append(t),t});function Zs(){Xf=ws(),Kn.remove("quiet")}var qs=i=>Xs?qr(i):i,X0=i=>Xs?vp(i):i;function Nn(i,e=Et){Zo&&(Zs(),Zn=!1,Kn.remove("cover"),Kn.toggle("rolling",i),cn=i,Et=Ke(e,0,153),Wf=ws()-qs(Et)*1e3,me("play").innerHTML='<svg viewBox="0 0 24 24"><path fill="currentColor" d="'+(i?"M6 4h4v16H6zM14 4h4v16h-4z":"M6 4l13 8-13 8z")+'"/></svg>',Zh(),Vh(i,ws()-Et*1e3,Wf,Xs))}function Kh(i=!1){Nn(!1,0),Zn=!0,Kn.add("cover"),Kn.remove("subtitles"),qf=-1,Ci("caption",""),me("begin").querySelector("span").textContent=i?"Play again":"Begin journey"}function kr(i){if(i>=10){Kh(!0);return}Nn(!0,Wt[Math.max(0,i)][0])}me("begin").onclick=()=>kr(0);me("brand").onclick=()=>Kh();me("play").onclick=()=>Nn(!cn,Et>=153?0:Et);me("prev").onclick=()=>kr(Ys(Et)-1);me("next").onclick=()=>kr(Ys(Et)+1);me("sound").onclick=()=>{Gs=!Gs,N0(Gs),Zh(),me("sound").setAttribute("aria-pressed",!Gs),me("sound").querySelector("span").textContent=Gs?"Sound off":"Sound on",Gs&&!Br&&me("cc").click()};me("cc").onclick=()=>{Br=!Br,me("cc").setAttribute("aria-pressed",Br)};me("voice").onclick=()=>{Zh(),Ws=!Ws,hi&&R0(Ws),Ws&&Gs&&me("sound").click(),me("voice").setAttribute("aria-pressed",Ws)};me("gauge").onclick=()=>{dc=!dc,Kn.toggle("nosensors",!dc),me("gauge").setAttribute("aria-pressed",dc)};me("speed").onclick=()=>{Xs=!Xs,Ci("speed",Xs?"Flight time":"Cinema time"),xS(),Zn||Nn(cn)};function xS(){me("begin").querySelector("small").textContent=fc(qs(153))}me("full").onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()};document.fullscreenEnabled||(me("full").hidden=!0);function Jh(i=!0){Zi.close(),me("list").onclick=null,me("list").oninput=null,i&&Xh&&!qh&&Nn(!0),Zs()}function $0(i){qh=Zn,Xh=cn,cn&&Nn(!1),Ci("heading",i?"Chapters":"Engineering");let e=me("list");Zi.classList.toggle("tech",!i),i?(e.innerHTML=Wt.map(([t,n,s],r)=>'<button data-id="'+r+'"><small>'+String(r+1).padStart(2,"0")+"</small>"+s+"<time>"+fc(qs(t))+"</time></button>").join(""),e.querySelectorAll("[data-id]").forEach(t=>t.onclick=()=>{Jh(!1),kr(+t.dataset.id)})):H0(e,Zn?0:[0,0,0,1,3,4,5,5,5,6][Ys(Et)]),Zi.showModal(),Zi.scrollTop=0}me("chapters").onclick=()=>$0(!0);me("notes").onclick=()=>$0(!1);me("close").onclick=()=>Jh();Zi.oncancel=i=>{i.preventDefault(),Jh()};Zi.onclick=i=>{i.clientX<Zi.getBoundingClientRect().left&&Jh()};var Ki=me("turnFrame"),Yo=me("turnPlay"),Wh=null;function jh(i){let e=Ke(Math.round(i),0,359),t=Sh(e/24);Ki.value=e;let s="Pitch "+(r=>(180*r/Math.PI).toFixed(1)+"\xB0")(t.pitch)+" \xA0 \xB7 \xA0 "+t.altitude.toFixed(1)+" km \xA0 \xB7 \xA0 "+(e+1)+"/360";Ci("angles",s),Ki.setAttribute("aria-valuetext",s)}function pc(i){i&&+Ki.value==359&&jh(0),Wh=i?ws()-+Ki.value*1e3/24:null,Yo.title=i?"Pause the turn":+Ki.value==359?"Replay the turn":"Play the turn",Yo.setAttribute("aria-label",Yo.title),Yo.querySelector("path").setAttribute("d",i?"M6 4h4v16H6zM14 4h4v16h-4z":"M6 4l13 8-13 8z")}Ki.oninput=()=>{jh(+Ki.value),pc(!1)};Yo.onclick=()=>pc(Wh===null);function Q0(i=!1){if(Zo&&(Xh=cn,qh=Zn,xt=i===!0?7:Zn?4:Ys(Et),!![3,4,6,7].includes(xt))){if(cn&&Nn(!1),Dn=!0,Kn.add("inlab"),me("lab").hidden=!1,K0=ws()/1e3,Zs(),me("turnControls").hidden=xt!==3,me("summitView").hidden=xt!==4,bt.summit=!1,Ci("summitView","Inspect summit"),xt===3&&(jh((Et-Wt[3][0])*24),pc(!1)),xt===7){M0();return}v0(Wt[xt][1]),Ci("labTitle",{3:"Halcyon",4:"Meridian",6:"Between two worlds"}[xt]),Object.assign(bt,{a:xt===4?.25:xt===3?2.15:.78,e:xt===4?.1:xt===3?.055:.43,z:xt===4?.76:xt===3?1.21:1})}}me("summitView").onclick=()=>{bt.summit=!bt.summit,Ci("summitView",bt.summit?"Full tower":"Inspect summit"),Object.assign(bt,bt.summit?{a:.57,e:.19,z:1}:{a:.25,e:.1,z:.76})};me("ringEntry").onclick=()=>Q0(!0);me("land").onclick=$h;me("inspect").onclick=me("pin").onclick=Q0;function $h(){xt===7&&b0(),xt===3&&pc(!1),Dn=!1,Kn.remove("inlab"),me("lab").hidden=!0,Xh&&!qh&&Nn(!0),Zs()}me("back").onclick=$h;function Kf(i){bt.z=Ke(bt.z*i,bt.summit?.63:.44,1.75)}me("minus").onclick=()=>Kf(1.18);me("plus").onclick=()=>Kf(.85);addEventListener("wheel",i=>{Dn&&(Zs(),xt===7?T0(i.deltaY):Kf(Math.exp(i.deltaY*.001)))});var Ko=!1,ev;Yn.onpointerdown=()=>{Ko=!0,ev=cn,Nn(!1)};Yn.oninput=()=>Nn(Ko?!1:cn,+Yn.value);Yn.onchange=Yn.onpointerup=Yn.onpointercancel=()=>{Ko&&(Ko=!1,Nn(ev,+Yn.value))};Yn.onpointermove=i=>{let e=Ke(i.offsetX/Yn.clientWidth),t=me("hint");t.textContent=fc(qs(e*153))+" \xB7 "+Wt[Ys(e*153)][2],t.style.display="block",t.style.left=Ke(i.offsetX-t.offsetWidth/2,0,Yn.clientWidth-t.offsetWidth)+"px"};Yn.onpointerleave=()=>me("hint").style.display="none";addEventListener("pointermove",i=>{if(Zs(),tn&&Dn){if(xt===7){S0(i.clientX-tn.x,i.clientY-tn.y),tn.x=i.clientX,tn.y=i.clientY;return}bt.a-=(i.clientX-tn.x)*.008,bt.e=Ke(bt.e+(i.clientY-tn.y)*.008,xt===4?bt.summit?.036:-.04:-1.53,1.53),tn.x=i.clientX,tn.y=i.clientY}else!Dn&&!Zi.open&&(Y0=1-i.clientX/innerWidth*2,Z0=1-i.clientY/innerHeight*2)});zr.onpointerdown=i=>{tn={x:i.clientX,y:i.clientY,hidden:Kn.contains("quiet")},zr.setPointerCapture(i.pointerId),Zs()};zr.onpointerup=i=>{tn&&!tn.hidden&&!Zn&&!Dn&&Math.abs(i.clientX-tn.x)+Math.abs(i.clientY-tn.y)<6&&me("play").click(),tn=null};zr.onpointercancel=()=>tn=null;addEventListener("keydown",i=>{if(!Zo||Zi.open||i.metaKey||i.altKey||i.ctrlKey)return;if(Zs(),Dn){if(i.key==="Escape"){$h();return}if(xt===7){w0(i);return}if(xt===3&&i.target===Ki&&i.key.startsWith("Arrow"))return;if(xt===3&&i.code==="Space"&&i.target.tagName!=="BUTTON"){i.preventDefault(),Yo.click();return}i.key==="ArrowLeft"&&(bt.a-=.2),i.key==="ArrowRight"&&(bt.a+=.2);return}if(i.target===Yn&&i.key.startsWith("Arrow"))return;i.code==="Space"&&(i.preventDefault(),Zn?kr(0):me("play").click()),i.key==="ArrowRight"&&kr(Zn?0:Ys(Et)+1),i.key==="ArrowLeft"&&kr(Zn?0:Ys(Et)-1),i.key==="Escape"&&Kh();let e={f:"full",m:"sound",c:"cc",v:"voice",t:"gauge",r:"speed",i:"notes",j:"chapters"}[i.key.toLowerCase()];e&&!me(e).hidden&&me(e).click()});document.onvisibilitychange=()=>{document.hidden&&cn&&Nn(!1)};var q0=0;function tv(i){let e=Ke((i-q0)/1e3,0,.085);q0=i,cn&&(Et=Math.max(0,X0((ws()-Wf)/1e3))),Et>=153&&cn&&Kh(!0);let t=Ys(Et),[n,s,r,o]=Wt[t];if(!Zn&&!Dn){if(qf!==t&&(t===2&&Zh(),qf=t,Ci("title",r),Ci("where",String(t+1).padStart(2,"0")+G0+o.split(/\s+\/\s+/).join(G0)),Kn.toggle("showStation",[3,4,6,7].includes(t)),me("inspect").querySelector("span").textContent=t===7?"Explore the ring":"Orbit view"),cn&&!Ko&&!tn&&ws()-Xf>2850&&Kn.add("quiet"),Ko||(Yn.value=Et),Ci("clock",fc(qs(Et))+" / "+fc(qs(153))),vS.forEach((u,h)=>u.style.setProperty("--p",Ke((Et-Wt[h][0])/(Zf(h)-Wt[h][0])))),gS(t),dc){let u=_p(t,Et).map(([h,d])=>"<div><label>"+h+"</label><strong>"+d+"</strong></div>").join("");u!==W0&&(me("telemetry").innerHTML=W0=u)}cn&&Vf(Et,!0,(X0(qs(Et)+.01)-Et)*100)}let a=1-Math.exp(-e*3.8);Hf+=(Y0-Hf)*a,Gf+=(Z0-Gf)*a,Dn&&xt===7&&A0(i,ws()-Xf,tn);let l=Math.max(0,i/1e3-K0);if(Dn&&xt===3&&Wh!==null){let u=Math.floor((ws()-Wh)*.024);u!==+Ki.value&&jh(u),u>=359&&pc(!1)}let c=xt===7?111:xt===6?94+l%17:xt===3?Wt[3][0]+Ki.value/24:65;Zi.open||Zo.paint(Dn?c:Et,Hf,Gf,Dn?"explore":Zn?"cover":cn?"film":"paused",i/1e3,l,Xs&&!Dn),requestAnimationFrame(tv)}function nv(){Dn&&$h(),cn&&Nn(!1),me("failure").hidden=!1,me("begin").disabled=!0,me("ringEntry").disabled=!0,me("pin").hidden=!0,me("chapters").disabled=!0}zr.addEventListener("webglcontextlost",i=>{i.preventDefault(),nv()});zr.addEventListener("webglcontextrestored",()=>location.reload());async function _S(){try{await zg(),Zo=_0(zr),Zo.paint(0,0,0,"cover",0),me("begin").disabled=!1,me("ringEntry").disabled=!1,yS("Begin journey");let i={halcyon:3,meridian:4,waterfall:8}[location.hash.slice(1)];Number.isInteger(i)&&Nn(!1,Wt[i][0]),Kn.add("ready"),requestAnimationFrame(tv)}catch(i){console.error(i),nv()}}function yS(i){me("begin").querySelector("span").textContent=i}_S();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
