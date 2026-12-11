/**
 * EXPLODLE — True Over-and-Under Physical Wire Braid SVG Renderer
 * ----------------------------------------------------------------
 * Hand-drawn / tactile arcade comic aesthetic (bold ink outlines,
 * cel-shaded cable highlights, organic slack, and real segmented
 * over/under z-order weaving at every twist crossing).
 */

window.ExplodleWireRenderer = (function () {
  const SVG_NS = "http://www.w3.org/2000/svg";

  function createSvgEl(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, String(v));
    }
    return el;
  }

  function buildSegmentPath(x0, y0, x1, y1, bowOffset = 0) {
    const dy = y1 - y0;
    const c1x = x0 + bowOffset * 0.6;
    const c1y = y0 + dy * 0.44;
    const c2x = x1 - bowOffset * 0.6;
    const c2y = y0 + dy * 0.56;
    return `M ${x0.toFixed(1)} ${y0.toFixed(1)} C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${x1.toFixed(1)} ${y1.toFixed(1)}`;
  }

  function appendCableSegment(parentGroup, d, wire, isSelected, isOverCrossing) {
    parentGroup.appendChild(
      createSvgEl("path", {
        d,
        fill: "none",
        stroke: "transparent",
        "stroke-width": 32,
        "stroke-linecap": "round"
      })
    );

    if (isOverCrossing) {
      parentGroup.appendChild(
        createSvgEl("path", {
          d,
          fill: "none",
          stroke: "rgba(10, 8, 8, 0.55)",
          "stroke-width": 23,
          "stroke-linecap": "round",
          transform: "translate(2, 3)"
        })
      );
    }

    if (isSelected) {
      parentGroup.appendChild(
        createSvgEl("path", {
          d,
          fill: "none",
          stroke: "#fff7d6",
          "stroke-width": 23,
          "stroke-linecap": "round"
        })
      );
    }

    parentGroup.appendChild(
      createSvgEl("path", {
        d,
        fill: "none",
        stroke: "#14110f",
        "stroke-width": 18,
        "stroke-linecap": "round"
      })
    );

    parentGroup.appendChild(
      createSvgEl("path", {
        d,
        fill: "none",
        stroke: wire.darkHex || "#222",
        "stroke-width": 12.5,
        "stroke-linecap": "round"
      })
    );

    parentGroup.appendChild(
      createSvgEl("path", {
        d,
        fill: "none",
        stroke: wire.hex,
        "stroke-width": 10.5,
        "stroke-linecap": "round",
        transform: "translate(-0.7, -0.5)"
      })
    );

    parentGroup.appendChild(
      createSvgEl("path", {
        d,
        fill: "none",
        stroke: "#ffffff",
        "stroke-width": 2.6,
        "stroke-linecap": "round",
        opacity: isSelected ? "0.85" : "0.55",
        transform: "translate(-2.2, -1.2)"
      })
    );
  }

  function generateClusterWeave(cluster, wireXs, centerX, yTop, yBottom) {
    const wireIds = cluster.wireIds;
    const W = wireIds.length;
    const twists = cluster.sharedTwistsRemaining;
    const spanY = yBottom - yTop;

    if (twists <= 0) {
      return wireIds.map((id, idx) => {
        const baseX = wireXs[idx];
        const naturalSlack = (idx - (W - 1) / 2) * 14 + (idx % 2 === 0 ? 6 : -6);
        const midY = yTop + spanY * 0.52;
        return {
          segIndex: 0,
          drawOrder: idx,
          wireId: id,
          isOver: false,
          dTop: buildSegmentPath(baseX, yTop, baseX + naturalSlack * 0.45, midY, naturalSlack * 0.3),
          dBottom: buildSegmentPath(baseX + naturalSlack * 0.45, midY, baseX, yBottom, -naturalSlack * 0.25),
          dFull: buildSegmentPath(baseX, yTop, baseX, yBottom, naturalSlack),
          midPoint: { x: baseX + naturalSlack * 0.45, y: midY }
        };
      });
    }

    const totalStations = twists + 2;
    const stationYs = [yTop];

    const braidStartRatio = 0.17;
    const braidEndRatio = Math.min(0.83, 0.35 + twists * 0.12);
    for (let k = 1; k <= twists; k++) {
      const frac = twists === 1 ? 0.5 : (k - 1) / (twists - 1);
      const ratio = braidStartRatio + frac * (braidEndRatio - braidStartRatio);
      const jitterY = (k % 2 === 0 ? 1 : -1) * 4;
      stationYs.push(yTop + spanY * ratio + jitterY);
    }
    stationYs.push(yBottom);

    const braidPitch = W === 3 ? 25 : 27;
    const getBraidSlotX = (slotIdx, stationIdx) => {
      if (stationIdx === 0 || stationIdx === totalStations - 1) {
        return wireXs[slotIdx];
      }
      const offsetFromCenter = (slotIdx - (W - 1) / 2) * braidPitch;
      const wobble = ((stationIdx + slotIdx) % 2 === 0 ? 1 : -1) * 3.5;
      return centerX + offsetFromCenter + wobble;
    };

    let currentPerm = wireIds.map((_, i) => i);
    const wireXAtStation = wireIds.map(() => []);
    wireIds.forEach((_, wIdx) => {
      wireXAtStation[wIdx].push(wireXs[wIdx]);
    });

    const stepLayeredSegments = [];

    for (let step = 1; step < totalStations; step++) {
      const y0 = stationYs[step - 1];
      const y1 = stationYs[step];
      const nextPerm = [...currentPerm];
      let overWireIdx = -1;
      let underWireIdx = -1;

      if (step <= twists) {
        if (W === 2) {
          const wLeft = nextPerm[0];
          const wRight = nextPerm[1];
          nextPerm[0] = wRight;
          nextPerm[1] = wLeft;
          overWireIdx = wLeft;
          underWireIdx = wRight;
        } else {
          const swapLeft = step % 2 === 1;
          const slotA = swapLeft ? 0 : 1;
          const slotB = swapLeft ? 1 : 2;
          const wA = nextPerm[slotA];
          const wB = nextPerm[slotB];
          nextPerm[slotA] = wB;
          nextPerm[slotB] = wA;
          overWireIdx = wA;
          underWireIdx = wB;
        }
      }

      const nextXByWire = {};
      if (step === totalStations - 1) {
        wireIds.forEach((_, wIdx) => {
          nextXByWire[wIdx] = wireXs[wIdx];
        });
      } else {
        nextPerm.forEach((wIdx, slotIdx) => {
          nextXByWire[wIdx] = getBraidSlotX(slotIdx, step);
        });
      }

      const sliceOrder = wireIds
        .map((_, wIdx) => wIdx)
        .sort((a, b) => {
          if (a === underWireIdx) return -1;
          if (b === underWireIdx) return 1;
          if (a === overWireIdx) return 1;
          if (b === overWireIdx) return -1;
          return a - b;
        });

      sliceOrder.forEach((wIdx, zRank) => {
        const prevX = wireXAtStation[wIdx][step - 1];
        const nextX = nextXByWire[wIdx];
        wireXAtStation[wIdx].push(nextX);

        const bow = (nextX - prevX) * 0.22;
        stepLayeredSegments.push({
          step,
          totalStations,
          zRank,
          wireIdx: wIdx,
          wireId: wireIds[wIdx],
          isOver: wIdx === overWireIdx,
          x0: prevX,
          y0,
          x1: nextX,
          y1,
          d: buildSegmentPath(prevX, y0, nextX, y1, bow)
        });
      });

      currentPerm = nextPerm;
    }

    return {
      isSegmented: true,
      totalStations,
      segments: stepLayeredSegments
    };
  }

  function renderWiringBay(svgEl, state, onSelectWire) {
    while (svgEl.firstChild) {
      svgEl.removeChild(svgEl.firstChild);
    }

    const width = 940;
    const height = 405;
    const yTop = 64;
    const yBottom = 328;

    svgEl.appendChild(
      createSvgEl("rect", {
        x: 10,
        y: 10,
        width: width - 20,
        height: height - 20,
        rx: 14,
        fill: "#1b1917",
        stroke: "#110f0e",
        "stroke-width": 4
      })
    );

    [
      [26, 26],
      [width - 26, 26],
      [26, height - 26],
      [width - 26, height - 26]
    ].forEach(([rx, ry]) => {
      svgEl.appendChild(
        createSvgEl("circle", {
          cx: rx,
          cy: ry,
          r: 5,
          fill: "#3d3834",
          stroke: "#110f0e",
          "stroke-width": 2
        })
      );
    });

    const clusters = state.clusters;
    const totalWires = state.wires.length;
    const clusterGap = 52;
    const outerPad = 36;
    const innerPad = 46;
    // Symmetrically span all 3 trays from outerPad to (width - outerPad)
    const totalGapWidth = clusterGap * (clusters.length - 1);
    const totalInnerPads = innerPad * 2 * clusters.length;
    const totalInternalSteps = totalWires - clusters.length; // e.g., (2-1) + (3-1) + (2-1) = 4
    const usableWireSpan = width - outerPad * 2 - totalGapWidth - totalInnerPads;
    const wireStep = usableWireSpan / Math.max(1, totalInternalSteps);

    let currentX = outerPad + innerPad;
    const clusterLayouts = [];

    clusters.forEach((cluster, cIdx) => {
      const wireXs = [];
      for (let i = 0; i < cluster.wireIds.length; i++) {
        wireXs.push(currentX);
        if (i < cluster.wireIds.length - 1) {
          currentX += wireStep;
        }
      }
      const centerX = wireXs.reduce((a, b) => a + b, 0) / wireXs.length;
      clusterLayouts.push({
        cluster,
        cIdx,
        wireXs,
        centerX,
        minX: Math.min(...wireXs) - innerPad,
        maxX: Math.max(...wireXs) + innerPad
      });
      currentX += innerPad * 2 + clusterGap;
    });

    clusterLayouts.forEach(({ cluster, cIdx, centerX, minX, maxX }) => {
      const hasSelected = cluster.wireIds.includes(state.selectedWireId);
      const allDefused = cluster.wireIds.every((id) => state.wireMap[id].isDefused);

      svgEl.appendChild(
        createSvgEl("rect", {
          x: minX,
          y: 20,
          width: maxX - minX,
          height: height - 40,
          rx: 12,
          fill: hasSelected ? "#262320" : "#151312",
          stroke: allDefused ? "#17d96f" : hasSelected ? "#ffca18" : "#2e2a27",
          "stroke-width": hasSelected ? 3 : 2
        })
      );

      const labelW = Math.min(maxX - minX - 16, 176);
      svgEl.appendChild(
        createSvgEl("rect", {
          x: centerX - labelW / 2,
          y: 26,
          width: labelW,
          height: 20,
          rx: 4,
          fill: allDefused ? "#17d96f" : cluster.sharedTwistsRemaining > 0 ? "#f4e7c5" : "#38bdf8",
          stroke: "#110f0e",
          "stroke-width": 2
        })
      );

      const headerText = createSvgEl("text", {
        x: centerX,
        y: 40,
        "text-anchor": "middle",
        fill: "#110f0e",
        "font-family": "'Arial Black', 'Impact', system-ui, sans-serif",
        "font-size": "10.5",
        "font-weight": "900",
        "letter-spacing": "0.6"
      });
      headerText.textContent = allDefused
        ? `TANGLE #${cIdx + 1}: CLEARED!`
        : cluster.sharedTwistsRemaining > 0
        ? `TANGLE #${cIdx + 1}: ${cluster.sharedTwistsRemaining} TWIST${cluster.sharedTwistsRemaining === 1 ? "" : "S"}`
        : `TANGLE #${cIdx + 1}: UNTANGLED`;
      svgEl.appendChild(headerText);
    });

    clusterLayouts.forEach(({ cluster, wireXs, centerX }) => {
      const weaveData = generateClusterWeave(cluster, wireXs, centerX, yTop, yBottom);

      cluster.wireIds.forEach((id, idx) => {
        const wire = state.wireMap[id];
        const baseX = wireXs[idx];
        const isSelected = state.selectedWireId === id;

        [yTop, yBottom].forEach((lugY, lugIdx) => {
          const gLug = createSvgEl("g", { style: "cursor: pointer;" });
          gLug.addEventListener("click", () => onSelectWire(id));

          gLug.appendChild(
            createSvgEl("rect", {
              x: baseX - 14,
              y: lugIdx === 0 ? lugY - 11 : lugY - 1,
              width: 30,
              height: 16,
              rx: 4,
              fill: "#0d0b0a"
            })
          );
          gLug.appendChild(
            createSvgEl("rect", {
              x: baseX - 16,
              y: lugIdx === 0 ? lugY - 13 : lugY - 3,
              width: 32,
              height: 16,
              rx: 4,
              fill: isSelected ? "#ffca18" : "#57504a",
              stroke: "#110f0e",
              "stroke-width": 2.5
            })
          );
          gLug.appendChild(
            createSvgEl("rect", {
              x: baseX - 10,
              y: lugIdx === 0 ? lugY - 7 : lugY - 3,
              width: 20,
              height: 5,
              fill: wire.hex,
              stroke: "#110f0e",
              "stroke-width": 1.5
            })
          );
          svgEl.appendChild(gLug);
        });
      });

      if (weaveData.isSegmented) {
        weaveData.segments.forEach((seg) => {
          const wire = state.wireMap[seg.wireId];
          const isSelected = state.selectedWireId === seg.wireId;

          const snipStep = Math.max(1, Math.floor(seg.totalStations / 2));
          if (wire.isDefused && seg.step === snipStep) {
            const midX = (seg.x0 + seg.x1) / 2;
            const midY = (seg.y0 + seg.y1) / 2;
            const topEnd = { x: midX - 6, y: midY - 14 };
            const botEnd = { x: midX + 6, y: midY + 14 };

            const segGroup = createSvgEl("g", { style: "cursor: pointer;" });
            segGroup.addEventListener("click", () => onSelectWire(seg.wireId));

            appendCableSegment(
              segGroup,
              buildSegmentPath(seg.x0, seg.y0, topEnd.x, topEnd.y, 0),
              wire,
              isSelected,
              false
            );
            appendCableSegment(
              segGroup,
              buildSegmentPath(botEnd.x, botEnd.y, seg.x1, seg.y1, 0),
              wire,
              isSelected,
              false
            );

            [topEnd, botEnd].forEach((pt) => {
              segGroup.appendChild(
                createSvgEl("circle", {
                  cx: pt.x,
                  cy: pt.y,
                  r: 5,
                  fill: "#ff9f1c",
                  stroke: "#110f0e",
                  "stroke-width": 2.2
                })
              );
            });

            svgEl.appendChild(segGroup);
            return;
          }

          const segGroup = createSvgEl("g", {
            class: "wire-segment-group",
            style: "cursor: pointer;"
          });
          segGroup.addEventListener("click", () => onSelectWire(seg.wireId));

          appendCableSegment(segGroup, seg.d, wire, isSelected, seg.isOver);
          svgEl.appendChild(segGroup);
        });
      } else {
        weaveData.forEach((item) => {
          const wire = state.wireMap[item.wireId];
          const isSelected = state.selectedWireId === item.wireId;
          const gWire = createSvgEl("g", { style: "cursor: pointer;" });
          gWire.addEventListener("click", () => onSelectWire(item.wireId));

          if (!wire.isDefused) {
            appendCableSegment(gWire, item.dFull, wire, isSelected, false);
          } else {
            const mp = item.midPoint;
            const d1 = buildSegmentPath(
              wireXs[cluster.wireIds.indexOf(item.wireId)],
              yTop,
              mp.x - 6,
              mp.y - 16,
              4
            );
            const d2 = buildSegmentPath(
              mp.x + 6,
              mp.y + 16,
              wireXs[cluster.wireIds.indexOf(item.wireId)],
              yBottom,
              -4
            );
            appendCableSegment(gWire, d1, wire, isSelected, false);
            appendCableSegment(gWire, d2, wire, isSelected, false);

            [
              { x: mp.x - 6, y: mp.y - 16 },
              { x: mp.x + 6, y: mp.y + 16 }
            ].forEach((pt) => {
              gWire.appendChild(
                createSvgEl("circle", {
                  cx: pt.x,
                  cy: pt.y,
                  r: 5,
                  fill: "#ff9f1c",
                  stroke: "#110f0e",
                  "stroke-width": 2.2
                })
              );
            });
          }

          svgEl.appendChild(gWire);
        });
      }

      cluster.wireIds.forEach((id, idx) => {
        const wire = state.wireMap[id];
        const baseX = wireXs[idx];
        const isSelected = state.selectedWireId === id;
        const needed = state.getRemainingForWire(id);
        const canReroute = wire.isDefused && cluster.sharedTwistsRemaining > 0;
        const pillY = yBottom + 18;

        const gPill = createSvgEl("g", { style: "cursor: pointer;" });
        gPill.addEventListener("click", () => onSelectWire(id));

        gPill.appendChild(
          createSvgEl("rect", {
            x: baseX - 27,
            y: pillY + 3,
            width: 58,
            height: 24,
            rx: 6,
            fill: "#0d0b0a"
          })
        );

        gPill.appendChild(
          createSvgEl("rect", {
            x: baseX - 29,
            y: pillY,
            width: 58,
            height: 24,
            rx: 6,
            fill: wire.isDefused
              ? canReroute
                ? "#38bdf8"
                : "#17d96f"
              : isSelected
              ? wire.hex
              : "#f4e7c5",
            stroke: "#110f0e",
            "stroke-width": 2.5
          })
        );

        const pillText = createSvgEl("text", {
          x: baseX,
          y: pillY + 16,
          "text-anchor": "middle",
          fill: "#110f0e",
          "font-family": "'Arial Black', 'Impact', system-ui, sans-serif",
          "font-size": "10.5",
          "font-weight": "900"
        });

        if (wire.isDefused) {
          pillText.textContent = canReroute ? "+UNRAVEL" : "SNIPPED";
        } else {
          pillText.textContent = `${needed} LEFT`;
        }
        gPill.appendChild(pillText);
        svgEl.appendChild(gPill);
      });
    });
  }

  return {
    renderWiringBay
  };
})();
