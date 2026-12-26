(() => {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const TILES = [6, 7, 8, 9, 10, 11, 12];
  const TILE_X0 = 62;
  const TILE_W = 108;
  const FLOOR_Y = 238;

  const tileCenter = (x) => TILE_X0 + (x - 6) * TILE_W + TILE_W / 2;

  const el = (tag, attrs = {}, children = []) => {
    const node = document.createElement(tag);
    for (const [key, val] of Object.entries(attrs)) {
      if (val === undefined || val === null) continue;
      if (key === 'text') {
        node.textContent = val;
      } else if (key === 'className') {
        node.className = val;
      } else {
        node.setAttribute(key, String(val));
      }
    }
    for (const child of children) {
      if (child !== null && child !== undefined) {
        node.appendChild(typeof child === 'string' ? document.createTextNode(child) : child);
      }
    }
    return node;
  };

  const svgEl = (tag, attrs = {}, children = []) => {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [key, val] of Object.entries(attrs)) {
      if (val === undefined || val === null) continue;
      if (key === 'text') {
        node.textContent = val;
      } else {
        node.setAttribute(key, String(val));
      }
    }
    for (const child of children) {
      if (child !== null && child !== undefined) {
        node.appendChild(child);
      }
    }
    return node;
  };

  const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
  const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  const prefersReducedMotion = () =>
    Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  /** Build the tiny original orange astronaut with glossy black visor (origin at feet center 0,0) */
  function buildAstronaut(isGhost) {
    const g = svgEl('g', {
      class: isGhost ? 'sgd-bench__ghost' : 'sgd-bench__astro',
      opacity: isGhost ? '0' : '1',
    });

    if (isGhost) {
      // Crisp dashed orange silhouette for the mid-tick overshoot crime scene
      g.append(
        svgEl('ellipse', { cx: 0, cy: 1, rx: 18, ry: 4.5, fill: 'rgba(255, 110, 66, 0.22)' }),
        svgEl('rect', {
          x: -22, y: -44, width: 11, height: 22, rx: 3,
          fill: 'rgba(255, 110, 66, 0.14)', stroke: '#ff6e42', 'stroke-width': 1.8, 'stroke-dasharray': '4 3',
        }),
        svgEl('rect', {
          x: -11, y: -42, width: 22, height: 26, rx: 6,
          fill: 'rgba(255, 110, 66, 0.16)', stroke: '#ff6e42', 'stroke-width': 1.8, 'stroke-dasharray': '4 3',
        }),
        svgEl('rect', {
          x: -13, y: -68, width: 28, height: 27, rx: 12,
          fill: 'rgba(255, 110, 66, 0.18)', stroke: '#ff6e42', 'stroke-width': 1.8, 'stroke-dasharray': '4 3',
        }),
        svgEl('rect', {
          x: -2, y: -61, width: 15, height: 13, rx: 6,
          fill: 'rgba(14, 17, 22, 0.65)', stroke: '#ff8a63', 'stroke-width': 1.2,
        }),
        svgEl('path', {
          d: 'M-9 -16 L-10 -2 L-2 -2 L-2 -16 M4 -16 L4 -2 L12 -2 L11 -16',
          fill: 'rgba(255, 110, 66, 0.15)', stroke: '#ff6e42', 'stroke-width': 1.6, 'stroke-dasharray': '3 3',
        })
      );
      return { root: g };
    }

    const shadow = svgEl('ellipse', {
      cx: 0, cy: 2, rx: 19, ry: 5,
      fill: 'rgba(13, 17, 22, 0.45)',
    });

    const rig = svgEl('g');

    // Dash thruster flame puff (shown only during active motion)
    const thrust = svgEl('g', { opacity: '0' }, [
      svgEl('path', {
        d: 'M-24 -34 L-48 -39 L-38 -32 L-54 -28 L-37 -25 L-45 -20 L-24 -24 Z',
        fill: '#3cd1c2',
        opacity: '0.88',
      }),
      svgEl('path', {
        d: 'M-24 -32 L-38 -34 L-32 -29 L-40 -26 L-24 -26 Z',
        fill: '#fff7e8',
      }),
    ]);

    // EVA backpack + stamina cell
    const pack = svgEl('g', {}, [
      svgEl('rect', {
        x: -23, y: -45, width: 13, height: 24, rx: 4,
        fill: '#e8decb', stroke: '#14181d', 'stroke-width': 2,
      }),
      svgEl('rect', {
        x: -20, y: -41, width: 5, height: 15, rx: 2,
        fill: '#232a33',
      }),
    ]);

    const staminaCell = svgEl('rect', {
      x: -19, y: -39.5, width: 3, height: 12, rx: 1.5,
      fill: '#3cd1c2',
      filter: 'url(#sgd-bench-teal-glow)',
    });
    pack.appendChild(staminaCell);

    // Back leg
    const backLeg = svgEl('g', {}, [
      svgEl('rect', {
        x: -11, y: -19, width: 9, height: 15, rx: 3,
        fill: '#c9431d', stroke: '#14181d', 'stroke-width': 2,
      }),
      svgEl('path', {
        d: 'M-12 -7 L-1 -7 L0 -1 Q0 1 -2 1 L-12 1 Q-13 1 -13 -1 Z',
        fill: '#262d36', stroke: '#14181d', 'stroke-width': 2,
      }),
    ]);

    // Front leg
    const frontLeg = svgEl('g', {}, [
      svgEl('rect', {
        x: 1, y: -19, width: 9.5, height: 15, rx: 3,
        fill: '#ee5a2f', stroke: '#14181d', 'stroke-width': 2,
      }),
      svgEl('rect', {
        x: 1, y: -10, width: 9.5, height: 3.5,
        fill: '#efe7d8',
      }),
      svgEl('path', {
        d: 'M0 -7 L12 -7 L14 -1 Q14 1 11.5 1 L0 1 Q-1 1 -1 -1 Z',
        fill: '#2c343e', stroke: '#14181d', 'stroke-width': 2,
      }),
    ]);

    // Chunky orange spacesuit torso
    const torso = svgEl('g', {}, [
      svgEl('rect', {
        x: -12, y: -43, width: 24, height: 27, rx: 7,
        fill: '#ee5a2f', stroke: '#14181d', 'stroke-width': 2.2,
      }),
      // Top-left suit highlight
      svgEl('path', {
        d: 'M-8 -40 L4 -40 Q9 -40 9 -35 L9 -33 L-8 -33 Z',
        fill: '#ff7d52',
        opacity: '0.55',
      }),
      // Cream chest strap & buckle
      svgEl('rect', {
        x: -11, y: -33, width: 22, height: 5.5,
        fill: '#efe7d8', stroke: '#14181d', 'stroke-width': 1.5,
      }),
      svgEl('rect', {
        x: 1, y: -34.2, width: 7, height: 8, rx: 2,
        fill: '#232a33', stroke: '#14181d', 'stroke-width': 1.4,
      }),
      svgEl('circle', { cx: 4.5, cy: -30.2, r: 1.6, fill: '#3cd1c2' }),
    ]);

    // Front arm
    const arm = svgEl('g', {}, [
      svgEl('rect', {
        x: -3, y: -37, width: 15, height: 8, rx: 4,
        fill: '#f26539', stroke: '#14181d', 'stroke-width': 2,
        transform: 'rotate(14 0 -33)',
      }),
      svgEl('circle', {
        cx: 12, cy: -30, r: 3.5,
        fill: '#2c343e', stroke: '#14181d', 'stroke-width': 1.8,
      }),
    ]);

    // Oversized rounded helmet + glossy black visor
    const helmet = svgEl('g', {}, [
      // Tiny comm antenna
      svgEl('line', {
        x1: -8, y1: -67, x2: -10, y2: -76,
        stroke: '#efe7d8', 'stroke-width': 2, 'stroke-linecap': 'round',
      }),
      svgEl('circle', {
        cx: -10, cy: -77.5, r: 2.4,
        fill: '#3cd1c2', stroke: '#14181d', 'stroke-width': 1.2,
      }),
      // Helmet collar ring
      svgEl('rect', {
        x: -11, y: -46, width: 22, height: 5, rx: 2.5,
        fill: '#efe7d8', stroke: '#14181d', 'stroke-width': 1.8,
      }),
      // Helmet shell
      svgEl('rect', {
        x: -14, y: -70, width: 30, height: 27, rx: 12.5,
        fill: '#f05c30', stroke: '#14181d', 'stroke-width': 2.2,
      }),
      // Warm helmet crown sheen
      svgEl('path', {
        d: 'M-8 -66.5 Q1 -69 9 -65',
        fill: 'none', stroke: '#ff9672', 'stroke-width': 2.2, 'stroke-linecap': 'round',
      }),
      // Ear bolt detail
      svgEl('circle', {
        cx: -10, cy: -56.5, r: 3.6,
        fill: '#efe7d8', stroke: '#14181d', 'stroke-width': 1.6,
      }),
      // Glossy black visor
      svgEl('rect', {
        x: -1.5, y: -63.5, width: 16.5, height: 14.5, rx: 6.5,
        fill: '#0b0e13', stroke: '#14181d', 'stroke-width': 2,
      }),
      // Crisp white specular glint on black visor
      svgEl('path', {
        d: 'M3 -59.8 Q8.5 -61 11.5 -57.8',
        fill: 'none', stroke: '#f5fbff', 'stroke-width': 2.1, 'stroke-linecap': 'round',
      }),
      svgEl('circle', { cx: 11.8, cy: -54.5, r: 1.1, fill: '#9fece4', opacity: '0.85' }),
    ]);

    rig.append(thrust, pack, backLeg, torso, frontLeg, arm, helmet);
    g.append(shadow, rig);

    return { root: g, rig, thrust, staminaCell };
  }

  /** Build the entire 2.5D side-view chamber inline SVG and return dynamic handles */
  function buildScene() {
    const svg = svgEl('svg', {
      class: 'sgd-bench__stage',
      viewBox: '0 0 880 332',
      role: 'img',
      'aria-labelledby': 'sgd-bench-svg-title sgd-bench-svg-desc',
    });

    const title = svgEl('title', {
      id: 'sgd-bench-svg-title',
      text: '2.5D side-view studio chamber showing an orange astronaut, a striped gate at x=9, and a glowing teal switch at x=10',
    });
    const desc = svgEl('desc', {
      id: 'sgd-bench-svg-desc',
      text: 'Interactive diagram comparing a faulty dash that overshoots through a locked gate from x=7 to x=11 and snaps back to x=8 against a swept fix that stops cleanly at the gate.',
    });

    // Defs: gradients, hazard stripes, soft teal & orange glows
    const defs = svgEl('defs', {}, [
      svgEl('linearGradient', { id: 'sgd-bench-bg', x1: '0', y1: '0', x2: '0', y2: '1' }, [
        svgEl('stop', { offset: '0%', 'stop-color': '#13181e' }),
        svgEl('stop', { offset: '70%', 'stop-color': '#1a2028' }),
        svgEl('stop', { offset: '100%', 'stop-color': '#12161c' }),
      ]),
      svgEl('linearGradient', { id: 'sgd-bench-tile-top', x1: '0', y1: '0', x2: '0', y2: '1' }, [
        svgEl('stop', { offset: '0%', 'stop-color': '#f5eedf' }),
        svgEl('stop', { offset: '100%', 'stop-color': '#e4d9c4' }),
      ]),
      svgEl('linearGradient', { id: 'sgd-bench-tile-front', x1: '0', y1: '0', x2: '0', y2: '1' }, [
        svgEl('stop', { offset: '0%', 'stop-color': '#d7cab4' }),
        svgEl('stop', { offset: '100%', 'stop-color': '#bfb097' }),
      ]),
      svgEl('pattern', {
        id: 'sgd-bench-hazard',
        width: '18', height: '18',
        patternUnits: 'userSpaceOnUse',
        patternTransform: 'rotate(38)',
      }, [
        svgEl('rect', { width: '18', height: '18', fill: '#232830' }),
        svgEl('rect', { width: '9', height: '18', fill: '#ea572c' }),
      ]),
      svgEl('filter', { id: 'sgd-bench-teal-glow', x: '-40%', y: '-40%', width: '180%', height: '180%' }, [
        svgEl('feGaussianBlur', { stdDeviation: '3.2', result: 'blur' }),
        svgEl('feMerge', {}, [
          svgEl('feMergeNode', { in: 'blur' }),
          svgEl('feMergeNode', { in: 'SourceGraphic' }),
        ]),
      ]),
      svgEl('filter', { id: 'sgd-bench-orange-glow', x: '-40%', y: '-40%', width: '180%', height: '180%' }, [
        svgEl('feGaussianBlur', { stdDeviation: '3.4', result: 'blur' }),
        svgEl('feMerge', {}, [
          svgEl('feMergeNode', { in: 'blur' }),
          svgEl('feMergeNode', { in: 'SourceGraphic' }),
        ]),
      ]),
      svgEl('clipPath', { id: 'sgd-bench-gate-clip' }, [
        svgEl('rect', { x: 406, y: 66, width: 68, height: 184 }),
      ]),
      svgEl('marker', {
        id: 'sgd-bench-arrow-orange',
        viewBox: '0 0 10 10', refX: '8', refY: '5',
        markerWidth: '6.5', markerHeight: '6.5', orient: 'auto-start-reverse',
      }, [
        svgEl('path', { d: 'M1 1.5 L8.5 5 L1 8.5 Z', fill: '#ff6e42' }),
      ]),
      svgEl('marker', {
        id: 'sgd-bench-arrow-teal',
        viewBox: '0 0 10 10', refX: '8', refY: '5',
        markerWidth: '6.5', markerHeight: '6.5', orient: 'auto-start-reverse',
      }, [
        svgEl('path', { d: 'M1 1.5 L8.5 5 L1 8.5 Z', fill: '#3cd1c2' }),
      ]),
    ]);

    // Layer 1: Architectural backdrop & subtle drafting grid
    const backdrop = svgEl('g', {}, [
      svgEl('rect', { x: 0, y: 0, width: 880, height: 332, fill: 'url(#sgd-bench-bg)' }),
      // Upper bulkhead ceiling soffit
      svgEl('rect', { x: 0, y: 0, width: 880, height: 42, fill: '#1e242c' }),
      svgEl('line', { x1: 0, y1: 42, x2: 880, y2: 42, stroke: '#343e4a', 'stroke-width': 1.5 }),
      // Left & right structural columns
      svgEl('rect', { x: 0, y: 42, width: 44, height: 248, fill: '#191f26' }),
      svgEl('rect', { x: 836, y: 42, width: 44, height: 248, fill: '#191f26' }),
      svgEl('line', { x1: 44, y1: 42, x2: 44, y2: 290, stroke: '#2c3440', 'stroke-width': 1.5 }),
      svgEl('line', { x1: 836, y1: 42, x2: 836, y2: 290, stroke: '#2c3440', 'stroke-width': 1.5 }),
      // Subtle recessed backwall panels
      svgEl('rect', { x: 64, y: 58, width: 336, height: 152, rx: 4, fill: '#161c23', stroke: '#252d37', 'stroke-width': 1.2 }),
      svgEl('rect', { x: 480, y: 58, width: 336, height: 152, rx: 4, fill: '#161c23', stroke: '#252d37', 'stroke-width': 1.2 }),
      // Delicate recessed ceiling teal accent bar strips
      svgEl('rect', { x: 118, y: 36, width: 92, height: 3.5, rx: 1.5, fill: '#3cd1c2', opacity: '0.45' }),
      svgEl('rect', { x: 670, y: 36, width: 92, height: 3.5, rx: 1.5, fill: '#3cd1c2', opacity: '0.45' }),
      // Chamber zone labels on back wall
      svgEl('text', {
        class: 'sgd-bench__svg-mono',
        x: 80, y: 78, fill: '#6c7785', 'font-size': 11,
        'letter-spacing': '0.1em', text: 'ZONE A · APPROACH',
      }),
      svgEl('text', {
        class: 'sgd-bench__svg-mono',
        x: 496, y: 78, fill: '#6c7785', 'font-size': 11,
        'letter-spacing': '0.1em', text: 'ZONE B · BEHIND GATE',
      }),
      // Lower maintenance trench
      svgEl('rect', { x: 0, y: 288, width: 880, height: 44, fill: '#0e1216' }),
    ]);

    // Subtle vertical coordinate hairlines on back wall
    for (const t of TILES) {
      const cx = tileCenter(t);
      backdrop.appendChild(svgEl('line', {
        x1: cx, y1: 44, x2: cx, y2: 222,
        stroke: '#efe7d8', 'stroke-opacity': t === 9 ? '0.11' : '0.045',
        'stroke-dasharray': t === 9 ? '4 4' : '2 6',
      }));
    }

    // Layer 2: Back-wall conduit wire + Vault/Switch Beacon (connected to switch at x=10)
    const switchX = tileCenter(10);
    const conduitBase = svgEl('path', {
      d: `M ${switchX} 226 L ${switchX} 122 Q ${switchX} 112 ${switchX + 10} 112 L 716 112`,
      fill: 'none', stroke: '#2c3540', 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
    });
    const conduitWire = svgEl('path', {
      class: 'sgd-bench__conduit',
      d: `M ${switchX} 226 L ${switchX} 122 Q ${switchX} 112 ${switchX + 10} 112 L 716 112`,
      fill: 'none', stroke: '#2d6864', 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
    });

    const beaconBox = svgEl('g', { transform: 'translate(716, 92)' }, [
      svgEl('rect', {
        x: 0, y: 0, width: 92, height: 42, rx: 6,
        fill: '#20262f', stroke: '#394350', 'stroke-width': 1.6,
      }),
      svgEl('text', {
        class: 'sgd-bench__svg-mono',
        x: 10, y: 15, fill: '#8e99a6', 'font-size': 9.5,
        'letter-spacing': '0.07em', text: 'SWITCH EVENT',
      }),
    ]);
    const beaconDot = svgEl('circle', {
      cx: 15, cy: 29, r: 4.5, fill: '#3cd1c2',
    });
    const beaconLabel = svgEl('text', {
      class: 'sgd-bench__svg-mono',
      x: 26, y: 33, fill: '#c8f5ef',
      'font-size': 11, 'font-weight': '700', text: 'IDLE',
    });
    beaconBox.append(beaconDot, beaconLabel);

    // Layer 3: Chunky Cream 2.5D Modular Mechanical Floor Tiles (x=6 .. x=12)
    const floorGroup = svgEl('g');

    // Continuous recessed teal floor trim strip under the modular blocks
    floorGroup.appendChild(svgEl('rect', {
      x: TILE_X0 + 4, y: 291, width: TILE_W * TILES.length - 8, height: 3, rx: 1.5,
      fill: '#3cd1c2', opacity: '0.35',
    }));

    for (const xVal of TILES) {
      const left = TILE_X0 + (xVal - 6) * TILE_W;
      const right = left + TILE_W;
      const cx = left + TILE_W / 2;

      const tileG = svgEl('g');

      // 2.5D Top Bevel Surface (trapezoid for warm crisp depth)
      tileG.appendChild(svgEl('polygon', {
        points: `${left + 5},222 ${right - 5},222 ${right - 1},250 ${left + 1},250`,
        fill: 'url(#sgd-bench-tile-top)',
        stroke: '#161a1f',
        'stroke-width': 1.8,
        'stroke-linejoin': 'round',
      }));

      // Top rim specular highlight
      tileG.appendChild(svgEl('line', {
        x1: left + 6, y1: 223.8, x2: right - 6, y2: 223.8,
        stroke: '#fffcf5', 'stroke-width': 1.4, opacity: '0.85',
      }));

      // Chunky Front Mechanical Face
      tileG.appendChild(svgEl('rect', {
        x: left + 1, y: 250, width: TILE_W - 2, height: 39, rx: 3,
        fill: 'url(#sgd-bench-tile-front)',
        stroke: '#161a1f', 'stroke-width': 1.8,
      }));

      // Recessed center panel groove & rivets on the chunky tile
      tileG.append(
        svgEl('rect', {
          x: left + 12, y: 257, width: TILE_W - 24, height: 25, rx: 3,
          fill: '#cec0a8', stroke: '#9f917a', 'stroke-width': 1,
        }),
        svgEl('circle', { cx: left + 7, cy: 257, r: 1.7, fill: '#887b66' }),
        svgEl('circle', { cx: right - 7, cy: 257, r: 1.7, fill: '#887b66' }),
        svgEl('circle', { cx: left + 7, cy: 282, r: 1.7, fill: '#887b66' }),
        svgEl('circle', { cx: right - 7, cy: 282, r: 1.7, fill: '#887b66' })
      );

      // Glowing teal accent bar on target stop tile (x=8) & switch tile (x=10)
      if (xVal === 8 || xVal === 10) {
        tileG.appendChild(svgEl('rect', {
          x: left + 22, y: 251.5, width: TILE_W - 44, height: 3, rx: 1.5,
          fill: '#1b9e95', opacity: '0.9',
        }));
      }

      // Start chevron pad on x=7
      if (xVal === 7) {
        tileG.appendChild(svgEl('path', {
          d: `M ${cx - 16} 233 L ${cx - 8} 238 L ${cx - 16} 243 M ${cx - 4} 233 L ${cx + 4} 238 L ${cx - 4} 243`,
          fill: 'none', stroke: '#1b8a82', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
          opacity: '0.55',
        }));
      }

      // Gate floor lock socket on x=9
      if (xVal === 9) {
        tileG.appendChild(svgEl('rect', {
          x: cx - 27, y: 229, width: 54, height: 15, rx: 3,
          fill: '#232830', stroke: '#14181d', 'stroke-width': 1.5,
        }));
      }

      // Silkscreened coordinate stamp on front face
      const isKey = xVal === 7 || xVal === 8 || xVal === 9 || xVal === 10 || xVal === 11;
      tileG.appendChild(svgEl('text', {
        class: 'sgd-bench__svg-mono',
        x: cx, y: 274,
        'text-anchor': 'middle',
        fill: isKey ? '#181c21' : '#585146',
        'font-size': 13,
        'font-weight': isKey ? '700' : '600',
        text: `x=${xVal}`,
      }));

      // Subtle role micro-tag in trench below key tiles
      const subLabel =
        xVal === 7 ? 'START' :
        xVal === 8 ? 'STOP' :
        xVal === 9 ? 'GATE' :
        xVal === 10 ? 'SWITCH' :
        xVal === 11 ? 'OVERSHOOT' : null;
      if (subLabel) {
        tileG.appendChild(svgEl('text', {
          class: 'sgd-bench__svg-mono',
          x: cx, y: 313,
          'text-anchor': 'middle',
          fill: xVal === 9 || xVal === 11 ? '#d48268' : '#79b8b2',
          'font-size': 10.5,
          'font-weight': '600',
          'letter-spacing': '0.07em',
          text: subLabel,
        }));
      }

      floorGroup.appendChild(tileG);
    }

    // Layer 4: Pressure Switch Pad at x=10 (glowing teal actuator + shockwave ring)
    const switchGroup = svgEl('g', { transform: `translate(${switchX}, 238)` });
    const switchRing = svgEl('ellipse', {
      class: 'sgd-bench__ring',
      cx: 0, cy: -4, rx: 28, ry: 9,
      fill: 'none', stroke: '#ff6e42', 'stroke-width': 3,
    });
    const switchCap = svgEl('g', { class: 'sgd-bench__switch-cap' });
    const switchTop = svgEl('rect', {
      x: -24, y: -11, width: 48, height: 10, rx: 3.5,
      fill: '#3cd1c2', stroke: '#12161c', 'stroke-width': 1.8,
      filter: 'url(#sgd-bench-teal-glow)',
    });
    const switchSheen = svgEl('rect', {
      x: -18, y: -9, width: 36, height: 3, rx: 1.5,
      fill: '#d9fffa', opacity: '0.8',
    });
    switchCap.append(switchTop, switchSheen);
    const switchBase = svgEl('rect', {
      x: -30, y: -3, width: 60, height: 9, rx: 2.5,
      fill: '#232931', stroke: '#12161c', 'stroke-width': 1.6,
    });
    switchGroup.append(switchRing, switchCap, switchBase);

    // Layer 5: Swept Check & Faulty Overshoot Trace Overlays (drawn behind/around astronaut)
    const traceLayer = svgEl('g');

    // Faulty overshoot arc (7 -> 11)
    const faultyArc = svgEl('path', {
      d: `M ${tileCenter(7)} 186 Q ${tileCenter(9)} 82 ${tileCenter(11)} 182`,
      fill: 'none', stroke: '#ff6e42', 'stroke-width': 3.2,
      'stroke-dasharray': '8 6', 'stroke-linecap': 'round',
      'marker-end': 'url(#sgd-bench-arrow-orange)',
      opacity: '0',
    });

    // Faulty snapback arrow (11 -> 8)
    const snapArrow = svgEl('path', {
      d: `M ${tileCenter(11) - 22} 190 L ${tileCenter(8) + 24} 190`,
      fill: 'none', stroke: '#f2b84b', 'stroke-width': 2.8,
      'stroke-linecap': 'round',
      'marker-end': 'url(#sgd-bench-arrow-orange)',
      opacity: '0',
    });

    // Swept teal check beam
    const sweptBeam = svgEl('line', {
      x1: tileCenter(7), y1: 204, x2: tileCenter(7), y2: 204,
      stroke: '#3cd1c2', 'stroke-width': 4, 'stroke-linecap': 'round',
      filter: 'url(#sgd-bench-teal-glow)',
      'marker-end': 'url(#sgd-bench-arrow-teal)',
      opacity: '0',
    });

    // Contact spark at gate face (for Swept Fix locked)
    const gateSpark = svgEl('g', { transform: 'translate(412, 204)', opacity: '0' }, [
      svgEl('line', { x1: 0, y1: -16, x2: 0, y2: 16, stroke: '#3cd1c2', 'stroke-width': 3, 'stroke-linecap': 'round' }),
      svgEl('path', {
        d: 'M-11 -9 L-3 -3 M-13 0 L-4 0 M-11 9 L-3 3',
        stroke: '#c9fff8', 'stroke-width': 2.2, 'stroke-linecap': 'round',
      }),
    ]);

    // Callout badges inside the viewport (clean, non-overlapping high-contrast pills)
    const makeCallout = (x, y, w, text, border, fill, ink) =>
      svgEl('g', { transform: `translate(${x}, ${y})`, opacity: '0' }, [
        svgEl('rect', {
          x: -w / 2, y: -13, width: w, height: 26, rx: 5,
          fill, stroke: border, 'stroke-width': 1.6,
        }),
        svgEl('text', {
          class: 'sgd-bench__svg-mono',
          x: 0, y: 4, 'text-anchor': 'middle', fill: ink,
          'font-size': 11.5, 'font-weight': '700',
          text,
        }),
      ]);

    const badgeCrossed = makeCallout(tileCenter(9), 102, 152, '× CROSSED GATE', '#ff6e42', '#261514', '#ffd0c0');
    const badgeOvershoot = makeCallout(tileCenter(11), 152, 134, 'OVERSHOOT x=11', '#ff6e42', '#261514', '#ffd0c0');
    const badgeSnap = makeCallout(tileCenter(9.5), 168, 134, 'SNAPS BACK 11→8', '#f2b84b', '#241e12', '#ffe6b0');
    const badgeTripped = makeCallout(tileCenter(10), 213, 134, '! SWITCH TRIPPED', '#ff6e42', '#2b1514', '#ffd5c7');
    const badgeStopped = makeCallout(tileCenter(8) - 16, 134, 148, '✓ STOPPED AT GATE', '#3cd1c2', '#122424', '#c9fff8');
    const badgeValid = makeCallout(tileCenter(10), 148, 142, '✓ VALID TRIGGER', '#3cd1c2', '#122424', '#c9fff8');

    traceLayer.append(
      faultyArc, snapArrow, sweptBeam, gateSpark,
      badgeCrossed, badgeOvershoot, badgeSnap, badgeTripped, badgeStopped, badgeValid
    );

    // Layer 6: Ghost astronaut (at x=11) & Live Orange Astronaut
    const ghost = buildAstronaut(true);
    ghost.root.setAttribute('transform', `translate(${tileCenter(11)}, ${FLOOR_Y})`);

    const astro = buildAstronaut(false);
    astro.root.setAttribute('transform', `translate(${tileCenter(7)}, ${FLOOR_Y})`);

    // Layer 7: Solid Orange-Striped Gate at x=9 (in front of astronaut track for authentic 2.5D occlusion!)
    const gateX = tileCenter(9);
    const gateClipWrap = svgEl('g', { 'clip-path': 'url(#sgd-bench-gate-clip)' });

    const gateSlab = svgEl('g', { class: 'sgd-bench__gate-slab' }, [
      // Heavy outer frame of sliding door
      svgEl('rect', {
        x: gateX - 24, y: 68, width: 48, height: 170, rx: 3,
        fill: '#232830', stroke: '#111418', 'stroke-width': 2.2,
      }),
      // Orange-and-charcoal diagonal hazard stripes core
      svgEl('rect', {
        x: gateX - 18, y: 74, width: 36, height: 152, rx: 2,
        fill: 'url(#sgd-bench-hazard)', stroke: '#14181d', 'stroke-width': 1.6,
      }),
      // Left metallic bumper edge (where swept dash stops)
      svgEl('rect', {
        x: gateX - 24, y: 76, width: 5, height: 150,
        fill: '#efe7d8', opacity: '0.85',
      }),
      // Locking teeth seated into floor slot
      svgEl('rect', { x: gateX - 18, y: 233, width: 12, height: 10, rx: 1.5, fill: '#cfc3ae', stroke: '#14181d', 'stroke-width': 1.5 }),
      svgEl('rect', { x: gateX + 6, y: 233, width: 12, height: 10, rx: 1.5, fill: '#cfc3ae', stroke: '#14181d', 'stroke-width': 1.5 }),
      // Center lock emblem
      svgEl('rect', {
        x: gateX - 13, y: 142, width: 26, height: 22, rx: 4,
        fill: '#181c22', stroke: '#efe7d8', 'stroke-width': 1.5,
      }),
      svgEl('circle', { cx: gateX, cy: 153, r: 4.5, fill: '#ff6e42' }),
    ]);
    gateClipWrap.appendChild(gateSlab);

    // Chunky cream/slate top gate housing box (sits above clip area)
    const gateHousing = svgEl('g', {}, [
      svgEl('rect', {
        x: gateX - 36, y: 26, width: 72, height: 42, rx: 5,
        fill: '#dfd3be', stroke: '#14181d', 'stroke-width': 2,
      }),
      svgEl('rect', {
        x: gateX - 29, y: 33, width: 58, height: 26, rx: 3,
        fill: '#1b2027', stroke: '#14181d', 'stroke-width': 1.4,
      }),
    ]);
    const gateLamp = svgEl('rect', {
      x: gateX - 22, y: 39, width: 44, height: 6, rx: 3,
      fill: '#ff6e42', filter: 'url(#sgd-bench-orange-glow)',
    });
    const gateStatusText = svgEl('text', {
      class: 'sgd-bench__svg-mono',
      x: gateX, y: 55, 'text-anchor': 'middle', fill: '#ffd5c7',
      'font-size': 9.5, 'font-weight': '700',
      'letter-spacing': '0.06em', text: 'LOCKED',
    });
    gateHousing.append(gateLamp, gateStatusText);

    // Subtle open-gate teal clearance chevron (visible only when gateOpen = true)
    const gateClearance = svgEl('path', {
      d: `M ${gateX - 8} 194 L ${gateX + 4} 204 L ${gateX - 8} 214`,
      fill: 'none', stroke: '#3cd1c2', 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
      opacity: '0',
    });

    svg.append(
      title, desc, defs,
      backdrop,
      conduitBase, conduitWire, beaconBox,
      floorGroup,
      switchGroup,
      ghost.root,
      astro.root,
      gateClearance,
      gateClipWrap,
      gateHousing,
      traceLayer
    );

    return {
      svg,
      astro,
      ghost,
      gateSlab,
      gateLamp,
      gateStatusText,
      gateClearance,
      switchCap,
      switchTop,
      switchRing,
      conduitWire,
      beaconDot,
      beaconLabel,
      faultyArc,
      snapArrow,
      sweptBeam,
      gateSpark,
      badgeCrossed,
      badgeOvershoot,
      badgeSnap,
      badgeTripped,
      badgeStopped,
      badgeValid,
    };
  }

  function mountBench(mount) {
    const state = {
      mode: 'faulty', // 'faulty' | 'fixed'
      gateOpen: false,
      phase: 0,       // 0=start, 1=mid-step, 2=resolve, 3=verdict
      playing: false,
      rafId: 0,
    };

    const scene = buildScene();

    // Build HUD
    const posVal = el('strong', { text: 'x=7' });
    const stamVal = el('strong', { text: '1/1' });

    const btnFaulty = el('button', {
      type: 'button',
      className: 'sgd-bench__btn',
      'data-mode': 'faulty',
      'aria-pressed': 'true',
      text: 'Faulty Dash',
    });
    const btnFixed = el('button', {
      type: 'button',
      className: 'sgd-bench__btn',
      'data-mode': 'fixed',
      'aria-pressed': 'false',
      text: 'Swept Fix',
    });

    const gateBtnLabel = el('span', { text: 'Gate: Locked' });
    const btnGate = el('button', {
      type: 'button',
      className: 'sgd-bench__btn sgd-bench__gate-btn',
      'aria-pressed': 'false',
    }, [
      el('span', { className: 'sgd-bench__dot', 'aria-hidden': 'true' }),
      gateBtnLabel,
    ]);

    const hud = el('div', { className: 'sgd-bench__hud' }, [
      el('div', { className: 'sgd-bench__brand' }, [
        el('span', { className: 'sgd-bench__plate' }, [
          el('span', { className: 'sgd-bench__led', 'aria-hidden': 'true' }),
          'DASH REPLAY',
        ]),
        el('div', { className: 'sgd-bench__telemetry', 'aria-label': 'Live simulation readout' }, [
          el('span', { className: 'sgd-bench__chip' }, ['POS ', posVal]),
          el('span', { className: 'sgd-bench__chip' }, ['STAMINA ', stamVal]),
        ]),
      ]),
      el('div', { className: 'sgd-bench__switches' }, [
        el('div', { className: 'sgd-bench__seg', role: 'group', 'aria-label': 'Dash implementation' }, [
          btnFaulty,
          btnFixed,
        ]),
        btnGate,
      ]),
    ]);

    // Stage wrapper
    const stageWrap = el('div', { className: 'sgd-bench__stage-wrap' }, [scene.svg]);

    // Transport & Sub-step controls
    const btnRun = el('button', {
      type: 'button',
      className: 'sgd-bench__btn sgd-bench__btn--run',
      text: '▶ Run Dash',
    });
    const btnStep = el('button', {
      type: 'button',
      className: 'sgd-bench__btn sgd-bench__btn--util',
      text: 'Step →',
    });
    const btnReset = el('button', {
      type: 'button',
      className: 'sgd-bench__btn sgd-bench__btn--util',
      text: '↺ Reset',
    });

    const stepDefs = [
      { idx: 0, label: 'Start' },
      { idx: 1, label: 'Mid-step' },
      { idx: 2, label: 'End state' },
      { idx: 3, label: 'Verdict' },
    ];
    const stepButtons = stepDefs.map(({ idx, label }) =>
      el('button', {
        type: 'button',
        className: 'sgd-bench__step-btn',
        'data-step': String(idx),
        'aria-current': idx === 0 ? 'step' : 'false',
      }, [
        el('span', { className: 'sgd-bench__step-num', 'aria-hidden': 'true', text: String(idx) }),
        label,
      ])
    );

    const controls = el('div', { className: 'sgd-bench__controls' }, [
      el('div', { className: 'sgd-bench__actions' }, [btnRun, btnStep, btnReset]),
      el('div', { className: 'sgd-bench__steps', role: 'group', 'aria-label': 'Inspect sub-steps of one dash tick' }, stepButtons),
    ]);

    // Plain-English narrative bar
    const captionLead = el('strong', { text: 'Ready at x=7.' });
    const captionBody = el('span', {
      text: ' Press Run Dash (or Step) to watch what happens inside a single tick before the astronaut lands.',
    });
    const story = el('div', { className: 'sgd-bench__story' }, [
      el('p', { className: 'sgd-bench__caption' }, [captionLead, captionBody]),
      el('p', { className: 'sgd-bench__kbd-hint', text: 'Keys: D dash · ←/→ step · G gate · R reset' }),
    ]);

    // Verdict comparison deck
    const buildVerdictCard = (titleText) => {
      const badge = el('span', { className: 'sgd-bench__badge', 'data-state': 'idle', text: 'WAITING' });
      const list = el('ul', { className: 'sgd-bench__checks' });
      const note = el('p', { className: 'sgd-bench__note' });
      const card = el('section', { className: 'sgd-bench__card', 'data-tone': 'idle' }, [
        el('div', { className: 'sgd-bench__card-head' }, [
          el('h3', { className: 'sgd-bench__card-title', text: titleText }),
          badge,
        ]),
        list,
        note,
      ]);
      return { card, badge, list, note };
    };

    const endCard = buildVerdictCard('Endpoint Test (after the dash)');
    const sweptCard = buildVerdictCard('Swept Path Test (during the dash)');
    const verdicts = el('div', { className: 'sgd-bench__verdicts' }, [endCard.card, sweptCard.card]);

    const liveRegion = el('div', { className: 'sgd-bench__sr', 'aria-live': 'polite', 'aria-atomic': 'true' });

    const root = el('div', {
      className: 'sgd-bench',
      'data-mode': 'faulty',
      'data-gate': 'locked',
      'data-alert': 'none',
      tabindex: '-1',
    }, [hud, stageWrap, controls, story, verdicts, liveRegion]);

    const setChecks = (listEl, rows) => {
      const frag = document.createDocumentFragment();
      for (const row of rows) {
        const markClass =
          row.kind === 'ok' ? 'sgd-bench__mark sgd-bench__mark--ok' :
          row.kind === 'bad' ? 'sgd-bench__mark sgd-bench__mark--bad' :
          'sgd-bench__mark sgd-bench__mark--idle';
        const sym = row.kind === 'ok' ? '✓' : row.kind === 'bad' ? '✗' : '·';
        frag.appendChild(
          el('li', {}, [
            el('span', { className: markClass, 'aria-hidden': 'true', text: sym }),
            el('span', { text: row.text }),
          ])
        );
      }
      listEl.replaceChildren(frag);
    };

    const hideAllOverlays = () => {
      scene.ghost.root.setAttribute('opacity', '0');
      scene.faultyArc.setAttribute('opacity', '0');
      scene.snapArrow.setAttribute('opacity', '0');
      scene.sweptBeam.setAttribute('opacity', '0');
      scene.gateSpark.setAttribute('opacity', '0');
      scene.badgeCrossed.setAttribute('opacity', '0');
      scene.badgeOvershoot.setAttribute('opacity', '0');
      scene.badgeSnap.setAttribute('opacity', '0');
      scene.badgeTripped.setAttribute('opacity', '0');
      scene.badgeStopped.setAttribute('opacity', '0');
      scene.badgeValid.setAttribute('opacity', '0');
    };

    const setSwitchState = (mode, pulse) => {
      // mode: 'idle' | 'fault' | 'valid'
      if (mode === 'idle') {
        scene.switchCap.setAttribute('transform', 'translate(0, 0)');
        scene.switchTop.setAttribute('fill', '#3cd1c2');
        scene.switchTop.setAttribute('filter', 'url(#sgd-bench-teal-glow)');
        scene.conduitWire.setAttribute('stroke', '#2d6864');
        scene.beaconDot.setAttribute('fill', '#3cd1c2');
        scene.beaconLabel.setAttribute('fill', '#c8f5ef');
        scene.beaconLabel.textContent = 'IDLE';
        scene.switchRing.classList.remove('sgd-bench__ring--active');
        return;
      }

      scene.switchCap.setAttribute('transform', 'translate(0, 5)');
      if (mode === 'fault') {
        scene.switchTop.setAttribute('fill', '#ff6e42');
        scene.switchTop.setAttribute('filter', 'url(#sgd-bench-orange-glow)');
        scene.conduitWire.setAttribute('stroke', '#ff6e42');
        scene.beaconDot.setAttribute('fill', '#ff6e42');
        scene.beaconLabel.setAttribute('fill', '#ffd0c0');
        scene.beaconLabel.textContent = 'TRIPPED!';
        scene.switchRing.setAttribute('stroke', '#ff6e42');
      } else {
        scene.switchTop.setAttribute('fill', '#5ef2e3');
        scene.switchTop.setAttribute('filter', 'url(#sgd-bench-teal-glow)');
        scene.conduitWire.setAttribute('stroke', '#3cd1c2');
        scene.beaconDot.setAttribute('fill', '#3cd1c2');
        scene.beaconLabel.setAttribute('fill', '#c9fff8');
        scene.beaconLabel.textContent = 'ACTIVATED';
        scene.switchRing.setAttribute('stroke', '#3cd1c2');
      }

      if (pulse && !prefersReducedMotion()) {
        scene.switchRing.classList.remove('sgd-bench__ring--active');
        void scene.switchRing.getBoundingClientRect();
        scene.switchRing.classList.add('sgd-bench__ring--active');
      }
    };

    const setAstroPose = (xCoord, leanDeg, thrustOpacity, staminaSpent) => {
      scene.astro.root.setAttribute('transform', `translate(${tileCenter(xCoord).toFixed(1)}, ${FLOOR_Y})`);
      scene.astro.rig.setAttribute('transform', leanDeg ? `skewX(${(-leanDeg).toFixed(1)})` : '');
      scene.astro.thrust.setAttribute('opacity', String(thrustOpacity));
      scene.astro.staminaCell.setAttribute('fill', staminaSpent ? '#3c4754' : '#3cd1c2');
      scene.astro.staminaCell.setAttribute('filter', staminaSpent ? 'none' : 'url(#sgd-bench-teal-glow)');
      posVal.textContent = `x=${Number(xCoord.toFixed(1))}`;
      stamVal.textContent = staminaSpent ? '0/1' : '1/1';
    };

    const updateGateVisual = () => {
      if (state.gateOpen) {
        scene.gateSlab.setAttribute('transform', 'translate(0, -142)');
        scene.gateLamp.setAttribute('fill', '#3cd1c2');
        scene.gateLamp.setAttribute('filter', 'url(#sgd-bench-teal-glow)');
        scene.gateStatusText.setAttribute('fill', '#c9fff8');
        scene.gateStatusText.textContent = 'OPEN';
        scene.gateClearance.setAttribute('opacity', '0.75');
        gateBtnLabel.textContent = 'Gate: Open';
        btnGate.setAttribute('aria-pressed', 'true');
        root.setAttribute('data-gate', 'open');
      } else {
        scene.gateSlab.setAttribute('transform', 'translate(0, 0)');
        scene.gateLamp.setAttribute('fill', '#ff6e42');
        scene.gateLamp.setAttribute('filter', 'url(#sgd-bench-orange-glow)');
        scene.gateStatusText.setAttribute('fill', '#ffd5c7');
        scene.gateStatusText.textContent = 'LOCKED';
        scene.gateClearance.setAttribute('opacity', '0');
        gateBtnLabel.textContent = 'Gate: Locked';
        btnGate.setAttribute('aria-pressed', 'false');
        root.setAttribute('data-gate', 'locked');
      }
    };

    const updateCardsAndStory = (announce) => {
      const { mode, gateOpen, phase } = state;
      const isFaultyLocked = mode === 'faulty' && !gateOpen;
      const isFixedLocked = mode === 'fixed' && !gateOpen;

      root.setAttribute('data-mode', mode);
      root.setAttribute('data-alert', isFaultyLocked && phase >= 1 ? 'fault' : 'none');

      btnFaulty.setAttribute('aria-pressed', mode === 'faulty' ? 'true' : 'false');
      btnFixed.setAttribute('aria-pressed', mode === 'fixed' ? 'true' : 'false');

      for (const b of stepButtons) {
        const idx = Number(b.getAttribute('data-step'));
        b.setAttribute('aria-current', idx === phase ? 'step' : 'false');
      }

      if (phase === 0) {
        captionLead.textContent = gateOpen ? 'Gate is open at x=9.' : 'Ready at x=7.';
        captionBody.textContent = gateOpen
          ? ' Run the dash to verify a valid path through the open doorway still triggers the switch at x=10.'
          : mode === 'faulty'
            ? ' Press Run Dash (or Step) to see how a buggy dash breaks through the locked gate and still fools a simple test.'
            : ' Press Run Dash (or Step) to see the swept fix stop cleanly against the locked gate without touching the switch.';

        endCard.card.setAttribute('data-tone', 'idle');
        endCard.badge.setAttribute('data-state', 'idle');
        endCard.badge.textContent = 'WAITING';
        setChecks(endCard.list, [
          { kind: 'idle', text: gateOpen ? 'Expects finish at x=11' : 'Expects finish at x=8' },
          { kind: 'idle', text: 'Expects 1 stamina charge spent' },
        ]);
        endCard.note.textContent = 'Looks only at the final resting tile and stamina counter once the tick ends.';

        sweptCard.card.setAttribute('data-tone', 'idle');
        sweptCard.badge.setAttribute('data-state', 'idle');
        sweptCard.badge.textContent = 'WAITING';
        setChecks(sweptCard.list, [
          { kind: 'idle', text: gateOpen ? 'Traces clear path through open gate (x=9)' : 'Asserts zero overlap with locked gate (x=9)' },
          { kind: 'idle', text: gateOpen ? 'Verifies valid switch trigger at x=10' : 'Asserts zero switch events behind gate (x=10)' },
        ]);
        sweptCard.note.textContent = 'Traces every swept segment and trigger event across the whole step.';
        if (announce) liveRegion.textContent = `${captionLead.textContent}${captionBody.textContent}`;
        return;
      }

      if (gateOpen) {
        if (phase === 1) {
          captionLead.textContent = 'Mid-step (x=7 → x=10): ';
          captionBody.textContent = 'The doorway at x=9 is open, so the astronaut passes cleanly and depresses the teal switch at x=10.';
        } else if (phase === 2) {
          captionLead.textContent = 'End of tick (x=11): ';
          captionBody.textContent = 'Dash completes cleanly at x=11 with 1 stamina spent and the switch legitimately activated.';
        } else {
          captionLead.textContent = 'Valid open-gate path confirmed: ';
          captionBody.textContent = 'The switch should fire here. Lock the gate and run the same dash to compare.';
        }

        const done = phase >= 2;
        endCard.card.setAttribute('data-tone', done ? 'pass' : 'idle');
        endCard.badge.setAttribute('data-state', done ? 'pass' : 'idle');
        endCard.badge.textContent = done ? 'PASS' : 'RUNNING';
        setChecks(endCard.list, [
          { kind: done ? 'ok' : 'idle', text: done ? 'Finished at x=11' : 'In motion toward x=11' },
          { kind: done ? 'ok' : 'idle', text: '1 stamina charge spent' },
        ]);
        endCard.note.textContent = 'Final position and stamina match the open-gate expectation.';

        sweptCard.card.setAttribute('data-tone', done ? 'pass' : 'idle');
        sweptCard.badge.setAttribute('data-state', done ? 'pass' : 'idle');
        sweptCard.badge.textContent = done ? 'OPEN PATH OK' : 'TRACING';
        setChecks(sweptCard.list, [
          { kind: 'ok', text: 'Open gate at x=9 cleared with 0 illegal overlaps' },
          { kind: 'ok', text: 'Switch at x=10 triggered on valid path' },
        ]);
        sweptCard.note.textContent = mode === 'faulty'
          ? 'This open path works. Lock the gate to expose the bug.'
          : 'The fixed dash still crosses the doorway when the gate opens.';
        if (announce) liveRegion.textContent = `${captionLead.textContent}${captionBody.textContent}`;
        return;
      }

      if (isFaultyLocked) {
        if (phase === 1) {
          captionLead.textContent = 'Mid-step overshoot (7 → 11): ';
          captionBody.textContent = 'Inside one physics tick, the astronaut tunnels right past the locked gate (x=9) and trips the switch at x=10!';
        } else if (phase === 2) {
          captionLead.textContent = 'Correction snap-back (11 → 8): ';
          captionBody.textContent = 'The astronaut snaps back to x=8. The switch behind the gate is still on.';
        } else {
          captionLead.textContent = 'The dash that passed every endpoint test: ';
          captionBody.textContent = 'The final position and stamina look right, but the switch fired behind a locked gate. Try Swept Fix next.';
        }

        const finished = phase >= 2;
        endCard.card.setAttribute('data-tone', finished ? 'warn' : 'idle');
        endCard.badge.setAttribute('data-state', finished ? 'fooled' : 'idle');
        endCard.badge.textContent = finished ? 'PASS (FOOLED)' : 'WAITING';
        setChecks(endCard.list, [
          { kind: finished ? 'ok' : 'idle', text: finished ? 'Finished at x=8 (looks right!)' : 'Has not checked yet (waits for end of tick)' },
          { kind: finished ? 'ok' : 'idle', text: finished ? '1 stamina charge spent' : 'Ignores intermediate positions' },
        ]);
        endCard.note.textContent = finished
          ? 'Green checkmarks hide the bug: sampling only the start and finish cannot see the 7 → 11 → 8 detour.'
          : 'Endpoint checks do not inspect what happens mid-tick.';

        sweptCard.card.setAttribute('data-tone', 'fail');
        sweptCard.badge.setAttribute('data-state', 'caught');
        sweptCard.badge.textContent = 'BUG CAUGHT';
        setChecks(sweptCard.list, [
          { kind: 'bad', text: 'Forbidden overlap: crossed locked gate at x=9' },
          { kind: 'bad', text: 'Forbidden trigger: tripped switch at x=10' },
        ]);
        sweptCard.note.textContent = 'Checking the full path reveals an event that the final position hides.';
        if (announce) liveRegion.textContent = `${captionLead.textContent}${captionBody.textContent}`;
        return;
      }

      if (isFixedLocked) {
        if (phase === 1) {
          captionLead.textContent = 'Swept contact check (7 → 8): ';
          captionBody.textContent = 'The fix checks the whole route before moving and detects the locked gate at x=9.';
        } else if (phase === 2) {
          captionLead.textContent = 'Clean stop at x=8: ';
          captionBody.textContent = 'Astronaut clamps smoothly in front of the gate, spends 1 stamina charge, and leaves the switch at x=10 untouched.';
        } else {
          captionLead.textContent = 'Verified across the whole path: ';
          captionBody.textContent = 'The player stops at the gate. The switch stays off. Open the gate to test the other route.';
        }

        const finished = phase >= 2;
        endCard.card.setAttribute('data-tone', finished ? 'pass' : 'idle');
        endCard.badge.setAttribute('data-state', finished ? 'pass' : 'idle');
        endCard.badge.textContent = finished ? 'PASS' : 'RUNNING';
        setChecks(endCard.list, [
          { kind: finished ? 'ok' : 'idle', text: finished ? 'Finished at x=8' : 'Clamping at x=8' },
          { kind: finished ? 'ok' : 'idle', text: '1 stamina charge spent' },
        ]);
        endCard.note.textContent = 'Final destination and stamina match the specification.';

        sweptCard.card.setAttribute('data-tone', 'pass');
        sweptCard.badge.setAttribute('data-state', 'pass');
        sweptCard.badge.textContent = 'VERIFIED';
        setChecks(sweptCard.list, [
          { kind: 'ok', text: '0 overlaps with locked gate (clamped before x=9)' },
          { kind: 'ok', text: '0 switch events behind gate (x=10 stayed idle)' },
        ]);
        sweptCard.note.textContent = 'Every swept segment is clean—no hidden side effects, no tunneling.';
        if (announce) liveRegion.textContent = `${captionLead.textContent}${captionBody.textContent}`;
      }
    };

    /** Render an exact discrete phase (0, 1, 2, or 3) immediately */
    const renderPhase = (phase, announce = false) => {
      state.phase = phase;
      hideAllOverlays();
      updateGateVisual();

      if (phase === 0) {
        setAstroPose(7, 0, 0, false);
        setSwitchState('idle', false);
        updateCardsAndStory(announce);
        return;
      }

      if (state.gateOpen) {
        if (phase === 1) {
          setAstroPose(10, 11, 0.85, true);
          scene.sweptBeam.setAttribute('x1', tileCenter(7));
          scene.sweptBeam.setAttribute('x2', tileCenter(10) - 8);
          scene.sweptBeam.setAttribute('opacity', '0.9');
          setSwitchState('valid', true);
          scene.badgeValid.setAttribute('opacity', '1');
        } else {
          setAstroPose(11, 0, 0, true);
          scene.sweptBeam.setAttribute('x1', tileCenter(7));
          scene.sweptBeam.setAttribute('x2', tileCenter(11) - 18);
          scene.sweptBeam.setAttribute('opacity', '0.85');
          setSwitchState('valid', false);
          scene.badgeValid.setAttribute('opacity', '1');
        }
        updateCardsAndStory(announce);
        return;
      }

      if (state.mode === 'faulty') {
        if (phase === 1) {
          setAstroPose(11, 12, 0.9, true);
          scene.faultyArc.setAttribute('opacity', '1');
          scene.badgeCrossed.setAttribute('opacity', '1');
          scene.badgeOvershoot.setAttribute('opacity', '1');
          scene.badgeTripped.setAttribute('opacity', '1');
          setSwitchState('fault', true);
        } else {
          setAstroPose(8, 0, 0, true);
          scene.ghost.root.setAttribute('opacity', '0.92');
          scene.faultyArc.setAttribute('opacity', '0.95');
          scene.snapArrow.setAttribute('opacity', '1');
          scene.badgeCrossed.setAttribute('opacity', '1');
          scene.badgeOvershoot.setAttribute('opacity', '1');
          scene.badgeSnap.setAttribute('opacity', phase >= 2 ? '1' : '0');
          scene.badgeTripped.setAttribute('opacity', '1');
          setSwitchState('fault', false);
        }
        updateCardsAndStory(announce);
        return;
      }

      // Swept Fix, Gate Locked
      scene.sweptBeam.setAttribute('x1', tileCenter(7));
      scene.sweptBeam.setAttribute('x2', '406');
      scene.sweptBeam.setAttribute('opacity', '0.95');
      scene.gateSpark.setAttribute('opacity', '1');
      scene.badgeStopped.setAttribute('opacity', '1');
      setSwitchState('idle', false);
      if (phase === 1) {
        setAstroPose(8, 9, 0.75, true);
      } else {
        setAstroPose(8, 0, 0, true);
      }
      updateCardsAndStory(announce);
    };

    const stopPlayback = () => {
      if (state.rafId) {
        cancelAnimationFrame(state.rafId);
        state.rafId = 0;
      }
      state.playing = false;
      btnRun.textContent = '▶ Run Dash';
    };

    const runAnimation = () => {
      stopPlayback();

      // Respect reduced motion: jump straight to the complete annotated verdict cleanly
      if (prefersReducedMotion()) {
        renderPhase(3, true);
        return;
      }

      renderPhase(0, false);
      state.playing = true;
      btnRun.textContent = 'Playing…';
      hideAllOverlays();
      setSwitchState('idle', false);
      setAstroPose(7, 0, 0, false);

      const isFaultyLocked = state.mode === 'faulty' && !state.gateOpen;
      const duration = isFaultyLocked ? 1550 : state.gateOpen ? 1200 : 1080;
      const startTs = performance.now();
      let triggeredMid = false;
      let triggeredEnd = false;

      const tick = (now) => {
        const u = clamp01((now - startTs) / duration);

        if (state.gateOpen) {
          if (u < 0.14) {
            setAstroPose(7, 5 * (u / 0.14), 0.35, false);
          } else if (u < 0.76) {
            const p = easeInOutCubic((u - 0.14) / 0.62);
            const x = 7 + 4 * p;
            setAstroPose(x, 12 * (1 - p * 0.4), 0.9, true);
            scene.sweptBeam.setAttribute('x1', tileCenter(7));
            scene.sweptBeam.setAttribute('x2', String(Math.max(tileCenter(7) + 8, tileCenter(x) - 14)));
            scene.sweptBeam.setAttribute('opacity', '0.9');
            if (x >= 9.85 && !triggeredMid) {
              triggeredMid = true;
              state.phase = 1;
              setSwitchState('valid', true);
              scene.badgeValid.setAttribute('opacity', '1');
              updateCardsAndStory(false);
            }
          } else {
            const p = easeOutCubic((u - 0.76) / 0.24);
            setAstroPose(11, 7 * (1 - p), 0, true);
            scene.sweptBeam.setAttribute('x2', String(tileCenter(11) - 18));
            if (!triggeredEnd) {
              triggeredEnd = true;
              state.phase = 2;
              updateCardsAndStory(false);
            }
          }
        } else if (isFaultyLocked) {
          if (u < 0.12) {
            setAstroPose(7, 6 * (u / 0.12), 0.4, false);
          } else if (u < 0.48) {
            const p = easeInOutCubic((u - 0.12) / 0.36);
            const x = 7 + 4 * p;
            setAstroPose(x, 15, 0.95, true);
            scene.faultyArc.setAttribute('opacity', String(Math.min(1, p * 1.4)));
            if (x >= 9.0) {
              scene.badgeCrossed.setAttribute('opacity', '1');
            }
            if (x >= 9.9 && !triggeredMid) {
              triggeredMid = true;
              state.phase = 1;
              setSwitchState('fault', true);
              scene.badgeTripped.setAttribute('opacity', '1');
              updateCardsAndStory(false);
            }
          } else if (u < 0.65) {
            // Brief dramatic hold at x=11 so the eye catches the overshoot
            setAstroPose(11, 6, 0.25, true);
            scene.ghost.root.setAttribute('opacity', '0.92');
            scene.badgeOvershoot.setAttribute('opacity', '1');
          } else if (u < 0.9) {
            const p = easeInOutCubic((u - 0.65) / 0.25);
            const x = 11 - 3 * p;
            setAstroPose(x, -9 * (1 - p), 0, true);
            scene.ghost.root.setAttribute('opacity', '0.92');
            scene.snapArrow.setAttribute('opacity', String(Math.min(1, p * 1.4)));
            scene.badgeSnap.setAttribute('opacity', p > 0.35 ? '1' : '0');
          } else {
            setAstroPose(8, 0, 0, true);
            scene.snapArrow.setAttribute('opacity', '1');
            scene.badgeSnap.setAttribute('opacity', '1');
            if (!triggeredEnd) {
              triggeredEnd = true;
              state.phase = 2;
              updateCardsAndStory(false);
            }
          }
        } else {
          // Swept Fix, Gate Locked
          if (u < 0.16) {
            const p = u / 0.16;
            setAstroPose(7, 6 * p, 0.4, false);
            scene.sweptBeam.setAttribute('x1', tileCenter(7));
            scene.sweptBeam.setAttribute('x2', String(tileCenter(7) + (406 - tileCenter(7)) * easeOutCubic(p)));
            scene.sweptBeam.setAttribute('opacity', '0.95');
          } else if (u < 0.56) {
            const p = easeOutCubic((u - 0.16) / 0.4);
            const x = 7 + p;
            setAstroPose(x, 11 * (1 - p * 0.4), 0.85 * (1 - p * 0.5), true);
            scene.sweptBeam.setAttribute('x2', '406');
            if (p > 0.72 && !triggeredMid) {
              triggeredMid = true;
              state.phase = 1;
              scene.gateSpark.setAttribute('opacity', '1');
              scene.badgeStopped.setAttribute('opacity', '1');
              updateCardsAndStory(false);
            }
          } else {
            const p = easeOutCubic((u - 0.56) / 0.44);
            const x = 8;
            setAstroPose(x, 4 * (1 - p), 0, true);
            scene.gateSpark.setAttribute('opacity', '1');
            scene.badgeStopped.setAttribute('opacity', '1');
            if (!triggeredEnd) {
              triggeredEnd = true;
              state.phase = 2;
              updateCardsAndStory(false);
            }
          }
        }

        if (u < 1) {
          state.rafId = requestAnimationFrame(tick);
        } else {
          stopPlayback();
          renderPhase(3, true);
        }
      };

      state.rafId = requestAnimationFrame(tick);
    };

    // Event bindings
    btnFaulty.addEventListener('click', () => {
      if (state.mode === 'faulty' && !state.playing) return;
      stopPlayback();
      state.mode = 'faulty';
      renderPhase(0, true);
    });

    btnFixed.addEventListener('click', () => {
      if (state.mode === 'fixed' && !state.playing) return;
      stopPlayback();
      state.mode = 'fixed';
      renderPhase(0, true);
    });

    btnGate.addEventListener('click', () => {
      stopPlayback();
      state.gateOpen = !state.gateOpen;
      renderPhase(0, true);
    });

    btnRun.addEventListener('click', () => {
      runAnimation();
    });

    btnStep.addEventListener('click', () => {
      stopPlayback();
      const next = (state.phase + 1) % 4;
      renderPhase(next, true);
    });

    btnReset.addEventListener('click', () => {
      stopPlayback();
      renderPhase(0, true);
    });

    for (const b of stepButtons) {
      b.addEventListener('click', () => {
        stopPlayback();
        renderPhase(Number(b.getAttribute('data-step')), true);
      });
    }

    // Scoped keyboard shortcuts when interacting within the bench
    root.addEventListener('keydown', (ev) => {
      if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
      const key = ev.key.toLowerCase();
      if (key === 'd') {
        ev.preventDefault();
        runAnimation();
      } else if (key === 'r') {
        ev.preventDefault();
        stopPlayback();
        renderPhase(0, true);
      } else if (key === 'g') {
        ev.preventDefault();
        stopPlayback();
        state.gateOpen = !state.gateOpen;
        renderPhase(0, true);
      } else if (ev.key === 'ArrowRight') {
        ev.preventDefault();
        stopPlayback();
        renderPhase(Math.min(3, state.phase + 1), true);
      } else if (ev.key === 'ArrowLeft') {
        ev.preventDefault();
        stopPlayback();
        renderPhase(Math.max(0, state.phase - 1), true);
      }
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && state.playing) {
        stopPlayback();
        renderPhase(3, false);
      }
    });

    // Initialize in clean idle state (no autoplay!)
    renderPhase(0, false);

    // Atomically replace fallback content only now that the bench is completely ready
    mount.replaceChildren(root);
  }

  const init = () => {
    const mount = document.getElementById('bench-demo');
    if (!mount) return;
    mountBench(mount);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
