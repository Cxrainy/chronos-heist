(function () {
  "use strict";

  var ink = "#211b2b";
  var cream = "#fff2cf";
  var gold = "#ffc928";

  function rr(ctx, x, y, w, h, r, fill, stroke, lw) {
    if (!ctx) return;
    r = Math.max(0, Math.min(Number(r) || 0, Math.abs(w) / 2, Math.abs(h) / 2));
    ctx.beginPath();
    if (typeof ctx.roundRect === "function") {
      ctx.roundRect(x, y, w, h, r);
    } else {
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
    }
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lw || 2;
      ctx.lineJoin = "round";
      ctx.stroke();
    }
  }

  function circle(ctx, x, y, r, fill, stroke, lw) {
    if (!ctx) return;
    ctx.beginPath();
    ctx.arc(x, y, Math.max(0, r || 0), 0, Math.PI * 2);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lw || 2;
      ctx.stroke();
    }
  }

  function tri(ctx, x1, y1, x2, y2, x3, y3, fill, stroke, lw) {
    if (!ctx) return;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineTo(x3, y3);
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lw || 2;
      ctx.lineJoin = "round";
      ctx.stroke();
    }
  }

  function line(ctx, x1, y1, x2, y2, color, lw) {
    if (!ctx) return;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = color || ink;
    ctx.lineWidth = lw || 2;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke();
  }

  function text(ctx, str, x, y, size, color, align, weight) {
    if (!ctx) return;
    ctx.save();
    ctx.font = (weight || "700") + " " + (size || 20) + "px sans-serif";
    ctx.textAlign = align || "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = color || ink;
    ctx.fillText(String(str == null ? "" : str), x, y);
    ctx.restore();
  }

  function path(ctx, points, fill, stroke, lw, close) {
    if (!ctx || !points || !points.length) return;
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (var i = 1; i < points.length; i++) {
      ctx.lineTo(points[i][0], points[i][1]);
    }
    if (close !== false) ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lw || 3;
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      ctx.stroke();
    }
  }

  function oval(ctx, x, y, rx, ry, fill, stroke, lw) {
    if (!ctx) return;
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), 0, 0, Math.PI * 2);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lw || 3;
      ctx.stroke();
    }
  }

  function setup(ctx, x, y, s, defaultSize) {
    if (!ctx) return false;
    s = Number(s);
    if (!isFinite(s) || s <= 0) s = defaultSize || 100;
    ctx.save();
    ctx.translate(Number(x) || 0, Number(y) || 0);
    ctx.scale(s / 100, s / 100);
    return true;
  }

  function finish(ctx) {
    ctx.restore();
  }

  function outline(ctx, draw, color, width) {
    ctx.save();
    ctx.strokeStyle = color || ink;
    ctx.lineWidth = width || 3;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    draw();
    ctx.stroke();
    ctx.restore();
  }

  function trex(ctx, x, y, s, variant) {
    if (!setup(ctx, x, y, s, 340)) return;
    variant = variant || "bone";
    var body = variant === "cyber" ? "#26c9d8" : variant === "stone" ? "#9a9aa6" : "#7fd34a";
    var belly = variant === "cyber" ? "#a3f4ed" : variant === "stone" ? "#d0cbd0" : "#d9ee8d";
    var accent = variant === "cyber" ? "#ff4fa3" : variant === "stone" ? "#676775" : "#f28a43";
    var lw = 4;

    oval(ctx, -5, -4, 42, 7, "rgba(33,27,43,0.18)");
    path(ctx, [[-46,-30],[-55,-27],[-64,-25],[-75,-28],[-91,-38],[-86,-25],[-74,-15],[-61,-12],[-52,-10],[-44,0],[-13,1],[9,-7],[19,-22],[34,-25],[43,-35],[39,-48],[26,-57],[9,-58],[-2,-67],[-19,-65],[-25,-53],[-39,-50]], body, ink, lw);
    path(ctx, [[-44,-11],[-22,-8],[-1,-13],[9,-23],[21,-28],[34,-27],[42,-34],[43,-43],[36,-49],[25,-51],[18,-44],[7,-44],[-1,-35],[-13,-34],[-22,-39],[-34,-38]], belly, ink, 3);

    path(ctx, [[9,-57],[14,-72],[28,-82],[45,-83],[57,-77],[64,-66],[78,-64],[91,-58],[92,-51],[84,-46],[65,-44],[58,-38],[44,-37],[34,-43],[24,-45],[19,-52]], body, ink, lw);
    path(ctx, [[56,-59],[69,-56],[84,-55],[87,-52],[82,-50],[64,-51],[54,-49]], belly, ink, 2.5);
    circle(ctx, 48, -72, 4.5, "#fff", ink, 2);
    circle(ctx, 50, -72, 1.8, ink);
    line(ctx, 69, -47, 86, -47, ink, 2.5);

    path(ctx, [[-29,-52],[-40,-57],[-47,-51],[-42,-45],[-31,-44]], body, ink, 3);
    path(ctx, [[-6,-30],[4,-23],[12,-24],[9,-18],[0,-17],[-7,-21]], body, ink, 3);
    path(ctx, [[-24,-10],[-20,0],[-28,8],[-29,11],[-5,11],[-1,7],[-8,2],[-7,-11]], body, ink, 3);
    path(ctx, [[8,-12],[14,-2],[9,5],[11,9],[34,9],[37,5],[29,1],[26,-14]], body, ink, 3);
    line(ctx, -25, 4, -7, 4, ink, 2);
    line(ctx, 12, 4, 31, 4, ink, 2);

    if (variant === "bone") {
      line(ctx, -34, -35, -19, -35, "#fff8e4", 3);
      line(ctx, -30, -40, -30, -30, "#fff8e4", 2);
      line(ctx, -21, -40, -21, -30, "#fff8e4", 2);
      circle(ctx, -4, -48, 2.4, "#fff8e4");
      circle(ctx, 5, -51, 2.4, "#fff8e4");
    } else if (variant === "cyber") {
      line(ctx, 26, -76, 43, -76, "#ff4fa3", 3);
      line(ctx, 30, -71, 41, -80, "#ff4fa3", 2);
      circle(ctx, -8, -49, 3, "#ff4fa3", ink, 1);
      rr(ctx, -35, -30, 13, 8, 2, "#f7e34a", ink, 1.5);
    } else {
      line(ctx, -31, -42, -20, -40, "#66636f", 3);
      line(ctx, -37, -31, -27, -32, "#66636f", 2);
      circle(ctx, -5, -49, 2.5, "#686875");
    }
    finish(ctx);
  }

  function thief(ctx, x, y, s, pose) {
    if (!setup(ctx, x, y, s, 200)) return;
    pose = pose || "run";
    var hidden = pose === "hide";
    oval(ctx, 0, -3, 25, 5, "rgba(33,27,43,0.18)");
    if (hidden) {
      rr(ctx, -30, -42, 60, 39, 8, "#d94c3e", ink, 4);
      rr(ctx, -23, -35, 46, 28, 4, "#b53a38", ink, 2);
      oval(ctx, 0, -44, 18, 19, "#f1b58a", ink, 3);
      rr(ctx, -19, -55, 38, 9, 3, "#292337", ink, 2);
      rr(ctx, -13, -61, 26, 10, 3, "#46344b", ink, 2);
      oval(ctx, 0, -42, 17, 7, "#292337");
      circle(ctx, -5, -43, 2, "#fff");
      circle(ctx, 5, -43, 2, "#fff");
      path(ctx, [[-23,-17],[-37,-10],[-40,-4],[-34,-2],[-25,-8],[-16,-7]], "#f1b58a", ink, 3);
      path(ctx, [[22,-17],[34,-11],[37,-5],[31,-3],[20,-9],[15,-7]], "#f1b58a", ink, 3);
    } else {
      path(ctx, [[-6,-48],[11,-48],[18,-24],[10,-12],[-12,-13],[-17,-28]], "#d94c3e", ink, 4);
      oval(ctx, 0, -58, 18, 19, "#f1b58a", ink, 3);
      rr(ctx, -20, -72, 40, 9, 3, "#292337", ink, 2);
      rr(ctx, -13, -79, 27, 11, 3, "#46344b", ink, 2);
      oval(ctx, 0, -57, 16, 7, "#292337");
      circle(ctx, -6, -58, 2, "#fff");
      circle(ctx, 5, -58, 2, "#fff");
      path(ctx, [[-9,-14],[-20,-5],[-31,-3],[-38,2],[-34,7],[-19,5],[-3,0],[4,-8]], "#273e79", ink, 3);
      path(ctx, [[8,-14],[17,-4],[28,-6],[36,-3],[35,2],[20,5],[7,1],[1,-7]], "#273e79", ink, 3);
      path(ctx, [[-12,-42],[-24,-35],[-30,-25],[-25,-22],[-13,-31],[-5,-34]], "#f1b58a", ink, 3);
      path(ctx, [[13,-42],[25,-37],[30,-28],[26,-24],[15,-32],[8,-34]], "#f1b58a", ink, 3);
      rr(ctx, -41, 1, 15, 5, 2, "#292337", ink, 2);
      rr(ctx, 29, -1, 15, 5, 2, "#292337", ink, 2);
    }
    finish(ctx);
  }

  function egg(ctx, x, y, s, variant) {
    if (!setup(ctx, x, y, s, 70)) return;
    variant = variant || "gold";
    var fill = variant === "stone" ? "#a5a2a3" : variant === "cracked" ? "#fff0c8" : gold;
    oval(ctx, 0, -4, 29, 5, "rgba(33,27,43,0.18)");
    ctx.beginPath();
    ctx.moveTo(0, -7);
    ctx.bezierCurveTo(-12, -7, -22, -19, -21, -38);
    ctx.bezierCurveTo(-20, -57, -10, -76, 0, -77);
    ctx.bezierCurveTo(12, -77, 22, -56, 22, -38);
    ctx.bezierCurveTo(22, -19, 12, -7, 0, -7);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 4;
    ctx.stroke();
    if (variant === "gold") {
      oval(ctx, -7, -48, 5, 13, "#ffe88a");
      circle(ctx, 8, -32, 3, "#fff3b1");
      path(ctx, [[-20,-28],[-10,-32],[-3,-27],[5,-32],[13,-27],[21,-29]], null, "#d78c14", 2);
    } else if (variant === "stone") {
      line(ctx, -12, -47, -3, -54, "#77747b", 2);
      line(ctx, 5, -23, 15, -33, "#77747b", 2);
      circle(ctx, -7, -32, 2, "#77747b");
    } else {
      path(ctx, [[-20,-26],[-11,-32],[-7,-25],[-1,-33],[5,-26],[12,-32],[21,-27]], null, ink, 3);
      path(ctx, [[-4,-28],[-8,-16],[0,-20],[5,-10]], null, "#d58d28", 2);
    }
    finish(ctx);
  }

  function sarcophagus(ctx, x, y, s, open) {
    if (!setup(ctx, x, y, s, 130)) return;
    oval(ctx, 0, -3, 39, 6, "rgba(33,27,43,0.18)");
    rr(ctx, -33, -50, 66, 47, 7, "#d39b43", ink, 4);
    rr(ctx, -27, -44, 54, 35, 4, "#f0ca6c", "#8e562b", 2);
    rr(ctx, -22, -39, 44, 25, 7, "#e7b958", "#8e562b", 2);
    circle(ctx, 0, -29, 5, "#f7e5a0", ink, 2);
    line(ctx, -15, -20, 15, -20, "#9a6434", 2);
    line(ctx, -15, -15, 15, -15, "#9a6434", 2);
    if (open) {
      ctx.save();
      ctx.translate(-18, -52);
      ctx.rotate(-0.45);
      rr(ctx, -27, -14, 58, 23, 6, "#ffc928", ink, 4);
      rr(ctx, -21, -9, 46, 13, 4, "#f6d87c", "#8e562b", 2);
      ctx.restore();
      oval(ctx, 0, -46, 8, 11, "#fff2cf", ink, 2);
    } else {
      rr(ctx, -35, -61, 70, 18, 7, "#ffc928", ink, 4);
      rr(ctx, -29, -57, 58, 10, 4, "#f6d87c", "#8e562b", 2);
      circle(ctx, 0, -52, 4, "#f7e5a0", ink, 1.5);
    }
    finish(ctx);
  }

  function statue(ctx, x, y, s, variant) {
    if (!setup(ctx, x, y, s, 150)) return;
    variant = variant || "marble";
    var stone = variant === "gold" ? "#e9ad28" : variant === "vr" ? "#58c8cf" : "#e4e0d4";
    var shade = variant === "gold" ? "#a96a19" : variant === "vr" ? "#287e9b" : "#aaa8a3";
    oval(ctx, 0, -4, 30, 5, "rgba(33,27,43,0.18)");
    rr(ctx, -27, -12, 54, 12, 3, shade, ink, 3);
    path(ctx, [[-20,-15],[-17,-47],[-10,-57],[10,-57],[18,-47],[21,-15]], stone, ink, 3);
    oval(ctx, 0, -68, 17, 20, stone, ink, 3);
    path(ctx, [[-18,-77],[-16,-89],[-6,-95],[9,-93],[18,-83],[16,-76],[8,-81],[-3,-82],[-12,-77]], shade, ink, 2);
    line(ctx, -7, -68, -3, -68, ink, 2);
    line(ctx, 4, -68, 8, -68, ink, 2);
    line(ctx, -4, -59, 5, -59, shade, 2);
    path(ctx, [[-18,-47],[-32,-34],[-27,-29],[-12,-39]], stone, ink, 3);
    path(ctx, [[18,-47],[31,-35],[27,-30],[12,-39]], stone, ink, 3);
    if (variant === "vr") {
      rr(ctx, -19, -74, 38, 13, 5, "#322b50", ink, 2);
      rr(ctx, -14, -71, 10, 7, "#73f3e7");
      rr(ctx, 4, -71, 10, 7, "#73f3e7");
      line(ctx, -3, -68, 3, -68, "#ff4fa3", 2);
    } else {
      line(ctx, -12, -42, 12, -42, shade, 2);
      line(ctx, -10, -35, 10, -35, shade, 2);
      line(ctx, -6, -28, 6, -28, shade, 2);
    }
    finish(ctx);
  }

  function pyramid(ctx, x, y, s) {
    if (!setup(ctx, x, y, s, 180)) return;
    oval(ctx, 0, -3, 51, 7, "rgba(33,27,43,0.18)");
    path(ctx, [[-53,0],[0,-88],[53,0]], "#e8ac45", ink, 4);
    path(ctx, [[-53,0],[0,-88],[6,0]], "#ffd16a", ink, 2);
    path(ctx, [[6,0],[0,-88],[53,0]], "#c97a34", ink, 2);
    line(ctx, -39, -22, 39, -22, "#9d592b", 2);
    line(ctx, -27, -43, 27, -43, "#9d592b", 2);
    line(ctx, -14, -65, 14, -65, "#9d592b", 2);
    rr(ctx, -8, -20, 16, 20, 2, "#4c3451", ink, 2);
    finish(ctx);
  }

  function plane(ctx, x, y, s, variant) {
    if (!setup(ctx, x, y, s, 180)) return;
    variant = variant || "daVinci";
    if (variant === "jet") {
      path(ctx, [[-54,-37],[8,-35],[34,-61],[43,-60],[34,-35],[60,-31],[64,-25],[34,-22],[24,-7],[14,-8],[17,-22],[-54,-19],[-62,-24],[-54,-29]], "#e64e42", ink, 4);
      path(ctx, [[-9,-32],[4,-32],[12,-27],[-10,-25]], "#fff4d5", ink, 2);
      line(ctx, -45, -28, 48, -28, "#ffc928", 2);
      circle(ctx, 52, -27, 3, "#fff3bc");
    } else {
      path(ctx, [[-55,-27],[50,-27],[60,-23],[51,-18],[-54,-18]], "#f4e3b2", ink, 4);
      path(ctx, [[-14,-26],[-8,-72],[0,-77],[6,-26]], "#d99b42", ink, 3);
      path(ctx, [[3,-25],[29,-48],[35,-47],[25,-24]], "#e9b95c", ink, 3);
      path(ctx, [[-26,-25],[-47,-46],[-42,-48],[-10,-25]], "#e9b95c", ink, 3);
      line(ctx, -38, -20, 34, -20, ink, 2);
      for (var i = -35; i <= 35; i += 17) {
        line(ctx, i, -18, i - 4, -8, ink, 2);
      }
      line(ctx, -5, -71, 2, -54, "#fff4d5", 2);
      circle(ctx, -17, -24, 2, ink);
      circle(ctx, 0, -24, 2, ink);
      circle(ctx, 17, -24, 2, ink);
    }
    finish(ctx);
  }

  function laser(ctx, x1, y1, x2, y2, on) {
    if (!ctx || on === false) return;
    ctx.save();
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = "rgba(255,45,104,0.28)";
    ctx.lineWidth = 12;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = "#ff315e";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = "#fff5d6";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();
  }

  function spot(ctx, x, y, s, on) {
    if (!ctx || on === false) return;
    s = Number(s);
    if (!isFinite(s) || s <= 0) s = 80;
    ctx.save();
    ctx.translate(x || 0, y || 0);
    ctx.scale(s / 100, s / 100);
    ctx.globalAlpha = 0.25;
    tri(ctx, -40, -2, 40, -2, 0, 83, "#ffe65c");
    ctx.globalAlpha = 1;
    circle(ctx, 0, 0, 12, "#ffe65c", ink, 3);
    circle(ctx, 0, 0, 5, "#fff7c6");
    ctx.restore();
  }

  function plant(ctx, x, y, s, variant) {
    if (!setup(ctx, x, y, s, 100)) return;
    variant = variant || "fern";
    oval(ctx, 0, -3, 28, 5, "rgba(33,27,43,0.18)");
    if (variant === "cactus") {
      oval(ctx, 0, -35, 15, 31, "#49b856", ink, 3);
      path(ctx, [[-12,-35],[-25,-40],[-24,-56],[-18,-60],[-14,-54],[-15,-44]], "#49b856", ink, 3);
      path(ctx, [[12,-32],[23,-37],[22,-51],[17,-55],[13,-50],[14,-41]], "#49b856", ink, 3);
      line(ctx, 0, -58, 0, -14, "#a9e27c", 2);
      line(ctx, -7, -50, -4, -48, "#d6f29a", 2);
      line(ctx, 6, -38, 9, -36, "#d6f29a", 2);
      rr(ctx, -24, -10, 48, 10, 3, "#cb7840", ink, 3);
      line(ctx, -17, -6, 17, -6, "#f4ba60", 2);
    } else if (variant === "palm") {
      path(ctx, [[-3,-8],[0,-57],[6,-58],[5,-8]], "#a96b35", ink, 3);
      for (var i = 0; i < 5; i++) {
        var a = Math.PI + i * Math.PI / 4;
        var ex = Math.cos(a) * 35;
        var ey = -61 + Math.sin(a) * 22;
        line(ctx, 3, -57, ex, ey, "#24794d", 5);
        line(ctx, 3, -57, ex, ey, "#62c864", 2);
      }
      oval(ctx, 3, -58, 9, 6, "#f0a72e", ink, 2);
      rr(ctx, -22, -10, 44, 10, 3, "#cb7840", ink, 3);
    } else {
      line(ctx, 0, -9, 0, -52, "#348d47", 4);
      for (var j = 0; j < 5; j++) {
        var yy = -17 - j * 7;
        var dir = j % 2 ? -1 : 1;
        path(ctx, [[0,yy],[dir*8,yy-8],[dir*20,yy-14],[dir*16,yy-4],[dir*7,yy+1]], "#48b95b", ink, 2);
        line(ctx, 0, yy, dir * 16, yy - 8, "#b1e36c", 1.5);
      }
      rr(ctx, -21, -10, 42, 10, 3, "#cb7840", ink, 3);
      line(ctx, -15, -6, 15, -6, "#f4ba60", 2);
    }
    finish(ctx);
  }

  function sign(ctx, x, y, w, label, bg, fg) {
    if (!ctx) return;
    w = Number(w);
    if (!isFinite(w) || w <= 0) w = 140;
    var h = Math.max(30, w * 0.34);
    ctx.save();
    ctx.translate(Number(x) || 0, Number(y) || 0);
    line(ctx, 0, 0, 0, h * 0.56, "#75452e", Math.max(4, w * 0.045));
    rr(ctx, -w / 2, -h, w, h * 0.72, 7, bg || "#ffcf42", ink, Math.max(3, w * 0.035));
    rr(ctx, -w / 2 + 5, -h + 5, w - 10, h * 0.72 - 10, 4, null, "rgba(255,255,255,0.45)", 1.5);
    ctx.font = "800 " + Math.max(11, Math.min(24, h * 0.34)) + "px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = fg || ink;
    ctx.fillText(String(label == null ? "" : label), 0, -h * 0.64, w - 16);
    ctx.restore();
  }

  window.Art = {
    rr: rr,
    circle: circle,
    tri: tri,
    line: line,
    text: text,
    trex: trex,
    thief: thief,
    egg: egg,
    sarcophagus: sarcophagus,
    statue: statue,
    pyramid: pyramid,
    plane: plane,
    laser: laser,
    spot: spot,
    plant: plant,
    sign: sign
  };
})();
