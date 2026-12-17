(() => {
  function initMindmap() {
    const widget = document.getElementById('skills-mindmap');
    if (!widget) return;

    const canvas = widget.querySelector('.mindmap-canvas');
    const svg = widget.querySelector('.mindmap-connections');

    const CANVAS_W = 940;
    const CANVAS_H = 780;

    const nodesData = [
      // Core Pentagonal Ring
      { id: 'story',       label: 'STORY',                    type: 'core', theme: 'story-core',  x: 465, y: 190 },
      { id: 'design',      label: 'DESIGN',                   type: 'core', theme: 'design-core', x: 575, y: 320 },
      { id: 'experience',  label: 'EXPERIENCE',               type: 'core', theme: 'exp-core',    x: 495, y: 490 },
      { id: 'technology',  label: 'TECHNOLOGY',               type: 'core', theme: 'tech-core',   x: 315, y: 420 },
      { id: 'people',      label: 'PEOPLE',                   type: 'core', theme: 'people-core', x: 335, y: 285 },

      // Story Sub-nodes
      { id: 'concept',     label: 'CONCEPT\nDESIGN',          type: 'sub',  theme: 'story-sub',   x: 495, y: 20 },
      { id: 'narrative',   label: 'NARRATIVE',                type: 'sub',  theme: 'story-sub',   x: 438, y: 103 },

      // Design Sub-nodes
      { id: 'research',    label: 'USER\nRESEARCH',           type: 'sub',  theme: 'design-sub',  x: 690, y: 185 },
      { id: 'ui',          label: 'UI',                       type: 'sub',  theme: 'design-sub',  x: 675, y: 260 },
      { id: 'mr',          label: 'MIXED\nREALITY',           type: 'sub',  theme: 'design-sub',  x: 770, y: 260 },

      // Experience Sub-nodes
      { id: 'projmap',     label: 'PROJECTION\nMAPPING',      type: 'sub',  theme: 'exp-sub',     x: 462, y: 617 },
      { id: 'museums',     label: 'MUSEUMS',                  type: 'sub',  theme: 'exp-sub',     x: 580, y: 590 },
      { id: 'games',       label: 'GAMES',                    type: 'sub',  theme: 'exp-sub',     x: 508, y: 723 },
      { id: 'interactive', label: 'INTERACTIVE\nEXPERIENCES', type: 'sub',  theme: 'exp-sub',     x: 672, y: 617 },
      { id: 'lbe',         label: 'LBE',                      type: 'sub',  theme: 'exp-sub',     x: 752, y: 687 },

      // Technology Sub-nodes
      { id: 'unity',       label: 'UNITY',                    type: 'sub',  theme: 'tech-sub',    x: 178, y: 415 },
      { id: 'threejs',     label: 'THREE.JS',                 type: 'sub',  theme: 'tech-sub',    x: 45,  y: 445 },
      { id: 'arduino',     label: 'ARDUINO',                  type: 'sub',  theme: 'tech-sub',    x: 145, y: 497 },
      { id: 'csharp',      label: 'C#',                       type: 'sub',  theme: 'tech-sub',    x: 115, y: 577 },
      { id: 'touch',       label: 'TOUCHDESIGNER',            type: 'sub',  theme: 'tech-sub',    x: 178, y: 660 },
      { id: 'cad',         label: 'CAD FABRICATION',          type: 'sub',  theme: 'tech-sub',    x: 315, y: 687 },

      // People Sub-nodes
      { id: 'pm',          label: 'PROJECT\nMANAGEMENT',      type: 'sub',  theme: 'people-sub',  x: 145, y: 180 },
      { id: 'cm',          label: 'CLIENT\nMANAGEMENT',       type: 'sub',  theme: 'people-sub',  x: 270, y: 185 },
      { id: 'prod',        label: 'PRODUCTION',               type: 'sub',  theme: 'people-sub',  x: 195, y: 273 }
    ];

    const edgesData = [
      // Inner Core Loop (all positive values curve inward around the clockwise loop)
      { from: 'story',       to: 'design',      color: '#222',    curve: 25 },
      { from: 'design',      to: 'experience',  color: '#222',    curve: 25 },
      { from: 'experience',  to: 'technology',  color: '#222',    curve: 18 },
      { from: 'technology',  to: 'people',      color: '#222',    curve: 22 },
      { from: 'people',      to: 'story',       color: '#222',    curve: 22 },

      // Branch Connections
      { from: 'story',       to: 'concept',     color: '#6bd484', curve: -15 },
      { from: 'story',       to: 'narrative',   color: '#6bd484', curve: 10 },

      { from: 'design',      to: 'research',    color: '#e062ab', curve: -25 },
      { from: 'design',      to: 'ui',          color: '#e062ab', curve: 5 },
      { from: 'design',      to: 'mr',          color: '#e062ab', curve: 25 },

      { from: 'experience',  to: 'projmap',     color: '#eb6546', curve: 10 },
      { from: 'experience',  to: 'museums',     color: '#eb6546', curve: -10 },
      { from: 'experience',  to: 'games',       color: '#eb6546', curve: -15 },
      { from: 'experience',  to: 'interactive', color: '#eb6546', curve: -10 },
      { from: 'interactive', to: 'lbe',         color: '#eb6546', curve: 0 },

      { from: 'technology',  to: 'unity',       color: '#e5b842', curve: 5 },
      { from: 'technology',  to: 'threejs',     color: '#e5b842', curve: -18 },
      { from: 'technology',  to: 'arduino',     color: '#e5b842', curve: 10 },
      { from: 'technology',  to: 'csharp',      color: '#e5b842', curve: 15 },
      { from: 'technology',  to: 'touch',       color: '#e5b842', curve: 15 },
      { from: 'technology',  to: 'cad',         color: '#e5b842', curve: 5 },

      { from: 'people',      to: 'pm',          color: '#9b6ef3', curve: 15 },
      { from: 'people',      to: 'cm',          color: '#9b6ef3', curve: 10 },
      { from: 'people',      to: 'prod',        color: '#9b6ef3', curve: -10 }
    ];

    const nodeElements = {};
    let scale = 1;

    // Fit and center the mindmap inside the container (locked in place, no panning)
    function fitToContainer() {
      const boxW = widget.clientWidth;
      const boxH = widget.clientHeight;
      if (!boxW || !boxH) return;

      scale = Math.min(boxW / CANVAS_W, boxH / CANVAS_H, 1) * 0.94;
      const offsetX = (boxW - CANVAS_W * scale) / 2;
      const offsetY = (boxH - CANVAS_H * scale) / 2;
      canvas.style.transform = `translate(${offsetX}px, ${offsetY}px) scale(${scale})`;
    }

    // Render Nodes
    nodesData.forEach((node) => {
      const el = document.createElement('div');
      el.className = `mindmap-node mindmap-node--${node.type} mindmap-theme--${node.theme}`;
      el.innerText = node.label;
      el.style.left = `${node.x}px`;
      el.style.top = `${node.y}px`;
      canvas.appendChild(el);
      nodeElements[node.id] = el;

      makeDraggable(el);
    });

    // Draw Curved SVG Paths between Node Centers
    function updateLines() {
      svg.innerHTML = '';
      edgesData.forEach((edge) => {
        const el1 = nodeElements[edge.from];
        const el2 = nodeElements[edge.to];
        if (!el1 || !el2) return;

        const x1 = el1.offsetLeft + el1.offsetWidth / 2;
        const y1 = el1.offsetTop + el1.offsetHeight / 2;
        const x2 = el2.offsetLeft + el2.offsetWidth / 2;
        const y2 = el2.offsetTop + el2.offsetHeight / 2;

        const mx = (x1 + x2) / 2;
        const my = (y1 + y2) / 2;
        const dx = x2 - x1;
        const dy = y2 - y1;
        const len = Math.hypot(dx, dy) || 1;
        const cx = mx - (dy / len) * edge.curve;
        const cy = my + (dx / len) * edge.curve;

        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`);
        path.setAttribute('stroke', edge.color);
        path.setAttribute('stroke-width', '1.4');
        path.setAttribute('fill', 'none');
        svg.appendChild(path);
      });
    }

    // Individual Node Dragging (clamped so nodes cannot be dragged off-screen)
    function makeDraggable(el) {
      let isDragging = false;
      let startX, startY, origX, origY;

      el.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        el.setPointerCapture(e.pointerId);
        isDragging = true;
        startX = e.clientX;
        startY = e.clientY;
        origX = el.offsetLeft;
        origY = el.offsetTop;
      });

      el.addEventListener('pointermove', (e) => {
        if (!isDragging) return;
        const maxX = CANVAS_W - el.offsetWidth;
        const maxY = CANVAS_H - el.offsetHeight;
        const nextX = Math.max(0, Math.min(maxX, origX + (e.clientX - startX) / scale));
        const nextY = Math.max(0, Math.min(maxY, origY + (e.clientY - startY) / scale));

        el.style.left = `${nextX}px`;
        el.style.top = `${nextY}px`;
        updateLines();
      });

      el.addEventListener('pointerup', (e) => {
        isDragging = false;
        el.releasePointerCapture(e.pointerId);
      });
    }

    // Initial layout & responsive refit
    fitToContainer();
    requestAnimationFrame(() => {
      fitToContainer();
      updateLines();
    });
    window.addEventListener('load', () => {
      fitToContainer();
      updateLines();
    });
    if ('ResizeObserver' in window) {
      new ResizeObserver(() => {
        fitToContainer();
        updateLines();
      }).observe(widget);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMindmap);
  } else {
    initMindmap();
  }
})();