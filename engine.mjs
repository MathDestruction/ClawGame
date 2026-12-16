var
  p = function (e, t) {
    return (
      (p =
        Object.setPrototypeOf ||
        ({ __proto__: [] } instanceof Array &&
          function (e, t) {
            e.__proto__ = t;
          }) ||
        function (e, t) {
          for (var n in t)
            Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
        }),
      p(e, t)
    );
  };
function m(e, t) {
  if (typeof t != `function` && t !== null)
    throw TypeError(
      `Class extends value ` + String(t) + ` is not a constructor or null`,
    );
  p(e, t);
  function n() {
    this.constructor = e;
  }
  e.prototype =
    t === null ? Object.create(t) : ((n.prototype = t.prototype), new n());
}
var h = function () {
    return (
      (h =
        Object.assign ||
        function (e) {
          for (var t, n = 1, r = arguments.length; n < r; n++)
            for (var i in ((t = arguments[n]), t))
              Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
          return e;
        }),
      h.apply(this, arguments)
    );
  },
  g = function (e, t) {
    e ??= {};
    var n = h({}, e);
    for (var r in t) t.hasOwnProperty(r) && e[r] === void 0 && (n[r] = t[r]);
    if (typeof Object.getOwnPropertySymbols == `function`)
      for (var i = Object.getOwnPropertySymbols(t), a = 0; a < i.length; a++) {
        var o = i[a];
        t.propertyIsEnumerable(o) && e[o] === void 0 && (n[o] = t[o]);
      }
    return n;
  },
  _ = Math.random,
  v = 1e-9,
  y = Number.isFinite;
function b(e, t, n) {
  return (
    t === void 0 ? ((n = 1), (t = 0)) : n === void 0 && ((n = t), (t = 0)),
    n > t
      ? ((e = (e - t) % (n - t)), e + (e < 0 ? n : t))
      : ((e = (e - n) % (t - n)), e + (e <= 0 ? t : n))
  );
}
function x(e, t, n) {
  return e < t ? t : e > n ? n : e;
}
var S = Object.create(Math);
((S.EPSILON = v),
  (S.isFinite = y),
  (S.nextPowerOfTwo = function (e) {
    return (
      (e |= e >> 1),
      (e |= e >> 2),
      (e |= e >> 4),
      (e |= e >> 8),
      (e |= e >> 16),
      e + 1
    );
  }),
  (S.isPowerOfTwo = function (e) {
    return e > 0 && !(e & (e - 1));
  }),
  (S.mod = b),
  (S.clamp = x),
  (S.random = function (e, t) {
    return (
      e === void 0 ? ((t = 1), (e = 0)) : t === void 0 && ((t = e), (e = 0)),
      e === t ? e : _() * (t - e) + e
    );
  }));
var C = Math.abs,
  w = Math.sqrt,
  T = Math.max,
  E = Math.min,
  D = (function () {
    function e(t, n) {
      if (!(this instanceof e)) return new e(t, n);
      t === void 0
        ? ((this.x = 0), (this.y = 0))
        : typeof t == `object`
          ? ((this.x = t.x), (this.y = t.y))
          : ((this.x = t), (this.y = n));
    }
    return (
      (e.prototype._serialize = function () {
        return { x: this.x, y: this.y };
      }),
      (e._deserialize = function (t) {
        var n = Object.create(e.prototype);
        return ((n.x = t.x), (n.y = t.y), n);
      }),
      (e.zero = function () {
        var t = Object.create(e.prototype);
        return ((t.x = 0), (t.y = 0), t);
      }),
      (e.neo = function (t, n) {
        var r = Object.create(e.prototype);
        return ((r.x = t), (r.y = n), r);
      }),
      (e.clone = function (t) {
        return e.neo(t.x, t.y);
      }),
      (e.prototype.toString = function () {
        return JSON.stringify(this);
      }),
      (e.isValid = function (e) {
        return e != null && Number.isFinite(e.x) && Number.isFinite(e.y);
      }),
      (e.assert = function (e) {}),
      (e.prototype.clone = function () {
        return e.clone(this);
      }),
      (e.prototype.setZero = function () {
        return ((this.x = 0), (this.y = 0), this);
      }),
      (e.prototype.set = function (e, t) {
        return (
          typeof e == `object`
            ? ((this.x = e.x), (this.y = e.y))
            : ((this.x = e), (this.y = t)),
          this
        );
      }),
      (e.prototype.setNum = function (e, t) {
        return ((this.x = e), (this.y = t), this);
      }),
      (e.prototype.setVec2 = function (e) {
        return ((this.x = e.x), (this.y = e.y), this);
      }),
      (e.prototype.wSet = function (e, t, n, r) {
        return n !== void 0 || r !== void 0
          ? this.setCombine(e, t, n, r)
          : this.setMul(e, t);
      }),
      (e.prototype.setCombine = function (e, t, n, r) {
        var i = e * t.x + n * r.x,
          a = e * t.y + n * r.y;
        return ((this.x = i), (this.y = a), this);
      }),
      (e.prototype.setMul = function (e, t) {
        var n = e * t.x,
          r = e * t.y;
        return ((this.x = n), (this.y = r), this);
      }),
      (e.prototype.add = function (e) {
        return ((this.x += e.x), (this.y += e.y), this);
      }),
      (e.prototype.wAdd = function (e, t, n, r) {
        return n !== void 0 || r !== void 0
          ? this.addCombine(e, t, n, r)
          : this.addMul(e, t);
      }),
      (e.prototype.addCombine = function (e, t, n, r) {
        var i = e * t.x + n * r.x,
          a = e * t.y + n * r.y;
        return ((this.x += i), (this.y += a), this);
      }),
      (e.prototype.addMul = function (e, t) {
        var n = e * t.x,
          r = e * t.y;
        return ((this.x += n), (this.y += r), this);
      }),
      (e.prototype.wSub = function (e, t, n, r) {
        return n !== void 0 || r !== void 0
          ? this.subCombine(e, t, n, r)
          : this.subMul(e, t);
      }),
      (e.prototype.subCombine = function (e, t, n, r) {
        var i = e * t.x + n * r.x,
          a = e * t.y + n * r.y;
        return ((this.x -= i), (this.y -= a), this);
      }),
      (e.prototype.subMul = function (e, t) {
        var n = e * t.x,
          r = e * t.y;
        return ((this.x -= n), (this.y -= r), this);
      }),
      (e.prototype.sub = function (e) {
        return ((this.x -= e.x), (this.y -= e.y), this);
      }),
      (e.prototype.mul = function (e) {
        return ((this.x *= e), (this.y *= e), this);
      }),
      (e.prototype.length = function () {
        return e.lengthOf(this);
      }),
      (e.prototype.lengthSquared = function () {
        return e.lengthSquared(this);
      }),
      (e.prototype.normalize = function () {
        var e = this.length();
        if (e < v) return 0;
        var t = 1 / e;
        return ((this.x *= t), (this.y *= t), e);
      }),
      (e.normalize = function (t) {
        var n = e.lengthOf(t);
        if (n < v) return e.zero();
        var r = 1 / n;
        return e.neo(t.x * r, t.y * r);
      }),
      (e.lengthOf = function (e) {
        return w(e.x * e.x + e.y * e.y);
      }),
      (e.lengthSquared = function (e) {
        return e.x * e.x + e.y * e.y;
      }),
      (e.distance = function (e, t) {
        var n = e.x - t.x,
          r = e.y - t.y;
        return w(n * n + r * r);
      }),
      (e.distanceSquared = function (e, t) {
        var n = e.x - t.x,
          r = e.y - t.y;
        return n * n + r * r;
      }),
      (e.areEqual = function (e, t) {
        return (
          e === t || (typeof t == `object` && !!t && e.x === t.x && e.y === t.y)
        );
      }),
      (e.skew = function (t) {
        return e.neo(-t.y, t.x);
      }),
      (e.dot = function (e, t) {
        return e.x * t.x + e.y * t.y;
      }),
      (e.cross = function (t, n) {
        return typeof n == `number`
          ? e.neo(n * t.y, -n * t.x)
          : typeof t == `number`
            ? e.neo(-t * n.y, t * n.x)
            : t.x * n.y - t.y * n.x;
      }),
      (e.crossVec2Vec2 = function (e, t) {
        return e.x * t.y - e.y * t.x;
      }),
      (e.crossVec2Num = function (t, n) {
        return e.neo(n * t.y, -n * t.x);
      }),
      (e.crossNumVec2 = function (t, n) {
        return e.neo(-t * n.y, t * n.x);
      }),
      (e.addCross = function (t, n, r) {
        if (typeof r == `number`) return e.neo(r * n.y + t.x, -r * n.x + t.y);
        if (typeof n == `number`) return e.neo(-n * r.y + t.x, n * r.x + t.y);
      }),
      (e.addCrossVec2Num = function (t, n, r) {
        return e.neo(r * n.y + t.x, -r * n.x + t.y);
      }),
      (e.addCrossNumVec2 = function (t, n, r) {
        return e.neo(-n * r.y + t.x, n * r.x + t.y);
      }),
      (e.add = function (t, n) {
        return e.neo(t.x + n.x, t.y + n.y);
      }),
      (e.wAdd = function (t, n, r, i) {
        return r !== void 0 || i !== void 0
          ? e.combine(t, n, r, i)
          : e.mulNumVec2(t, n);
      }),
      (e.combine = function (t, n, r, i) {
        return e.zero().setCombine(t, n, r, i);
      }),
      (e.sub = function (t, n) {
        return e.neo(t.x - n.x, t.y - n.y);
      }),
      (e.mul = function (t, n) {
        if (typeof t == `object`) return e.neo(t.x * n, t.y * n);
        if (typeof n == `object`) return e.neo(t * n.x, t * n.y);
      }),
      (e.mulVec2Num = function (t, n) {
        return e.neo(t.x * n, t.y * n);
      }),
      (e.mulNumVec2 = function (t, n) {
        return e.neo(t * n.x, t * n.y);
      }),
      (e.prototype.neg = function () {
        return ((this.x = -this.x), (this.y = -this.y), this);
      }),
      (e.neg = function (t) {
        return e.neo(-t.x, -t.y);
      }),
      (e.abs = function (t) {
        return e.neo(C(t.x), C(t.y));
      }),
      (e.mid = function (t, n) {
        return e.neo((t.x + n.x) * 0.5, (t.y + n.y) * 0.5);
      }),
      (e.upper = function (t, n) {
        return e.neo(T(t.x, n.x), T(t.y, n.y));
      }),
      (e.lower = function (t, n) {
        return e.neo(E(t.x, n.x), E(t.y, n.y));
      }),
      (e.prototype.clamp = function (e) {
        var t = this.x * this.x + this.y * this.y;
        if (t > e * e) {
          var n = e / w(t);
          ((this.x *= n), (this.y *= n));
        }
        return this;
      }),
      (e.clamp = function (t, n) {
        var r = e.neo(t.x, t.y);
        return (r.clamp(n), r);
      }),
      (e.clampVec2 = function (e, t, n) {
        return { x: x(e.x, t?.x, n?.x), y: x(e.y, t?.y, n?.y) };
      }),
      (e.scaleFn = function (t, n) {
        return function (r) {
          return e.neo(r.x * t, r.y * n);
        };
      }),
      (e.translateFn = function (t, n) {
        return function (r) {
          return e.neo(r.x + t, r.y + n);
        };
      }),
      e
    );
  })(),
  O = Math.max,
  k = Math.min,
  A = (function () {
    function e(t, n) {
      if (!(this instanceof e)) return new e(t, n);
      ((this.lowerBound = D.zero()),
        (this.upperBound = D.zero()),
        typeof t == `object` && this.lowerBound.setVec2(t),
        typeof n == `object`
          ? this.upperBound.setVec2(n)
          : typeof t == `object` && this.upperBound.setVec2(t));
    }
    return (
      (e.prototype.isValid = function () {
        return e.isValid(this);
      }),
      (e.isValid = function (e) {
        return (
          e != null &&
          D.isValid(e.lowerBound) &&
          D.isValid(e.upperBound) &&
          D.sub(e.upperBound, e.lowerBound).lengthSquared() >= 0
        );
      }),
      (e.assert = function (e) {}),
      (e.prototype.getCenter = function () {
        return D.neo(
          (this.lowerBound.x + this.upperBound.x) * 0.5,
          (this.lowerBound.y + this.upperBound.y) * 0.5,
        );
      }),
      (e.prototype.getExtents = function () {
        return D.neo(
          (this.upperBound.x - this.lowerBound.x) * 0.5,
          (this.upperBound.y - this.lowerBound.y) * 0.5,
        );
      }),
      (e.prototype.getPerimeter = function () {
        return (
          2 *
          (this.upperBound.x -
            this.lowerBound.x +
            this.upperBound.y -
            this.lowerBound.y)
        );
      }),
      (e.prototype.combine = function (e, t) {
        t ||= this;
        var n = e.lowerBound,
          r = e.upperBound,
          i = t.lowerBound,
          a = t.upperBound,
          o = k(n.x, i.x),
          s = k(n.y, i.y),
          c = O(a.x, r.x),
          l = O(a.y, r.y);
        (this.lowerBound.setNum(o, s), this.upperBound.setNum(c, l));
      }),
      (e.prototype.combinePoints = function (e, t) {
        (this.lowerBound.setNum(k(e.x, t.x), k(e.y, t.y)),
          this.upperBound.setNum(O(e.x, t.x), O(e.y, t.y)));
      }),
      (e.prototype.set = function (e) {
        (this.lowerBound.setNum(e.lowerBound.x, e.lowerBound.y),
          this.upperBound.setNum(e.upperBound.x, e.upperBound.y));
      }),
      (e.prototype.contains = function (e) {
        var t = !0;
        return (
          (t &&= this.lowerBound.x <= e.lowerBound.x),
          (t &&= this.lowerBound.y <= e.lowerBound.y),
          (t &&= e.upperBound.x <= this.upperBound.x),
          (t &&= e.upperBound.y <= this.upperBound.y),
          t
        );
      }),
      (e.prototype.extend = function (t) {
        return (e.extend(this, t), this);
      }),
      (e.extend = function (e, t) {
        return (
          (e.lowerBound.x -= t),
          (e.lowerBound.y -= t),
          (e.upperBound.x += t),
          (e.upperBound.y += t),
          e
        );
      }),
      (e.testOverlap = function (e, t) {
        var n = t.lowerBound.x - e.upperBound.x,
          r = e.lowerBound.x - t.upperBound.x,
          i = t.lowerBound.y - e.upperBound.y,
          a = e.lowerBound.y - t.upperBound.y;
        return !(n > 0 || i > 0 || r > 0 || a > 0);
      }),
      (e.areEqual = function (e, t) {
        return (
          D.areEqual(e.lowerBound, t.lowerBound) &&
          D.areEqual(e.upperBound, t.upperBound)
        );
      }),
      (e.diff = function (e, t) {
        var n = O(
            0,
            k(e.upperBound.x, t.upperBound.x) -
              O(t.lowerBound.x, e.lowerBound.x),
          ),
          r = O(
            0,
            k(e.upperBound.y, t.upperBound.y) -
              O(t.lowerBound.y, e.lowerBound.y),
          ),
          i = e.upperBound.x - e.lowerBound.x,
          a = e.upperBound.y - e.lowerBound.y,
          o = t.upperBound.x - t.lowerBound.x,
          s = t.upperBound.y - t.lowerBound.y;
        return i * a + o * s - n * r;
      }),
      (e.prototype.rayCast = function (e, t) {
        var n = -1 / 0,
          r = 1 / 0,
          i = t.p1,
          a = D.sub(t.p2, t.p1),
          o = D.abs(a),
          s = D.zero();
        if (o.x < v) {
          if (i.x < this.lowerBound.x || this.upperBound.x < i.x) return !1;
        } else {
          var c = 1 / a.x,
            l = (this.lowerBound.x - i.x) * c,
            u = (this.upperBound.x - i.x) * c,
            d = -1;
          if (l > u) {
            var f = l;
            ((l = u), (u = f), (d = 1));
          }
          if (
            (l > n && (s.setZero(), (s.x = d), (n = l)), (r = k(r, u)), n > r)
          )
            return !1;
        }
        if (o.y < v) {
          if (i.y < this.lowerBound.y || this.upperBound.y < i.y) return !1;
        } else {
          var c = 1 / a.y,
            l = (this.lowerBound.y - i.y) * c,
            u = (this.upperBound.y - i.y) * c,
            d = -1;
          if (l > u) {
            var f = l;
            ((l = u), (u = f), (d = 1));
          }
          if (
            (l > n && (s.setZero(), (s.y = d), (n = l)), (r = k(r, u)), n > r)
          )
            return !1;
        }
        return n < 0 || t.maxFraction < n
          ? !1
          : ((e.fraction = n), (e.normal = s), !0);
      }),
      (e.prototype.toString = function () {
        return JSON.stringify(this);
      }),
      (e.combinePoints = function (e, t, n) {
        return (
          (e.lowerBound.x = k(t.x, n.x)),
          (e.lowerBound.y = k(t.y, n.y)),
          (e.upperBound.x = O(t.x, n.x)),
          (e.upperBound.y = O(t.y, n.y)),
          e
        );
      }),
      (e.combinedPerimeter = function (e, t) {
        var n = k(e.lowerBound.x, t.lowerBound.x),
          r = k(e.lowerBound.y, t.lowerBound.y),
          i = O(e.upperBound.x, t.upperBound.x),
          a = O(e.upperBound.y, t.upperBound.y);
        return 2 * (i - n + a - r);
      }),
      e
    );
  })(),
  ee = Math.PI,
  j = (function () {
    function e() {}
    return (
      Object.defineProperty(e, "polygonRadius", {
        get: function () {
          return 2 * e.linearSlop;
        },
        enumerable: !1,
        configurable: !0,
      }),
      (e.lengthUnitsPerMeter = 1),
      (e.maxManifoldPoints = 2),
      (e.maxPolygonVertices = 12),
      (e.aabbExtension = 0.1),
      (e.aabbMultiplier = 2),
      (e.linearSlop = 0.005),
      (e.angularSlop = (2 / 180) * ee),
      (e.maxSubSteps = 8),
      (e.maxTOIContacts = 32),
      (e.maxTOIIterations = 20),
      (e.maxDistanceIterations = 20),
      (e.velocityThreshold = 1),
      (e.maxLinearCorrection = 0.2),
      (e.maxAngularCorrection = (8 / 180) * ee),
      (e.maxTranslation = 2),
      (e.maxRotation = 0.5 * ee),
      (e.baumgarte = 0.2),
      (e.toiBaugarte = 0.75),
      (e.timeToSleep = 0.5),
      (e.linearSleepTolerance = 0.01),
      (e.angularSleepTolerance = (2 / 180) * ee),
      e
    );
  })(),
  M = (function () {
    function e() {}
    return (
      Object.defineProperty(e, "maxManifoldPoints", {
        get: function () {
          return j.maxManifoldPoints;
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(e, "maxPolygonVertices", {
        get: function () {
          return j.maxPolygonVertices;
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(e, "aabbExtension", {
        get: function () {
          return j.aabbExtension * j.lengthUnitsPerMeter;
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(e, "aabbMultiplier", {
        get: function () {
          return j.aabbMultiplier;
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(e, "linearSlop", {
        get: function () {
          return j.linearSlop * j.lengthUnitsPerMeter;
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(e, "linearSlopSquared", {
        get: function () {
          return (
            j.linearSlop *
            j.lengthUnitsPerMeter *
            j.linearSlop *
            j.lengthUnitsPerMeter
          );
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(e, "angularSlop", {
        get: function () {
          return j.angularSlop;
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(e, "polygonRadius", {
        get: function () {
          return 2 * j.linearSlop;
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(e, "maxSubSteps", {
        get: function () {
          return j.maxSubSteps;
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(e, "maxTOIContacts", {
        get: function () {
          return j.maxTOIContacts;
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(e, "maxTOIIterations", {
        get: function () {
          return j.maxTOIIterations;
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(e, "maxDistanceIterations", {
        get: function () {
          return j.maxDistanceIterations;
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(e, "velocityThreshold", {
        get: function () {
          return j.velocityThreshold * j.lengthUnitsPerMeter;
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(e, "maxLinearCorrection", {
        get: function () {
          return j.maxLinearCorrection * j.lengthUnitsPerMeter;
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(e, "maxAngularCorrection", {
        get: function () {
          return j.maxAngularCorrection;
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(e, "maxTranslation", {
        get: function () {
          return j.maxTranslation * j.lengthUnitsPerMeter;
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(e, "maxTranslationSquared", {
        get: function () {
          return (
            j.maxTranslation *
            j.lengthUnitsPerMeter *
            j.maxTranslation *
            j.lengthUnitsPerMeter
          );
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(e, "maxRotation", {
        get: function () {
          return j.maxRotation;
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(e, "maxRotationSquared", {
        get: function () {
          return j.maxRotation * j.maxRotation;
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(e, "baumgarte", {
        get: function () {
          return j.baumgarte;
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(e, "toiBaugarte", {
        get: function () {
          return j.toiBaugarte;
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(e, "timeToSleep", {
        get: function () {
          return j.timeToSleep;
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(e, "linearSleepTolerance", {
        get: function () {
          return j.linearSleepTolerance * j.lengthUnitsPerMeter;
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(e, "linearSleepToleranceSqr", {
        get: function () {
          return (
            j.linearSleepTolerance *
            j.lengthUnitsPerMeter *
            j.linearSleepTolerance *
            j.lengthUnitsPerMeter
          );
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(e, "angularSleepTolerance", {
        get: function () {
          return j.angularSleepTolerance;
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(e, "angularSleepToleranceSqr", {
        get: function () {
          return j.angularSleepTolerance * j.angularSleepTolerance;
        },
        enumerable: !1,
        configurable: !0,
      }),
      e
    );
  })(),
  te = (function () {
    function e(e) {
      ((this._list = []),
        (this._max = 1 / 0),
        (this._hasCreateFn = !1),
        (this._createCount = 0),
        (this._hasAllocateFn = !1),
        (this._allocateCount = 0),
        (this._hasReleaseFn = !1),
        (this._releaseCount = 0),
        (this._hasDisposeFn = !1),
        (this._disposeCount = 0),
        (this._list = []),
        (this._max = e.max || this._max),
        (this._createFn = e.create),
        (this._hasCreateFn = typeof this._createFn == `function`),
        (this._allocateFn = e.allocate),
        (this._hasAllocateFn = typeof this._allocateFn == `function`),
        (this._releaseFn = e.release),
        (this._hasReleaseFn = typeof this._releaseFn == `function`),
        (this._disposeFn = e.dispose),
        (this._hasDisposeFn = typeof this._disposeFn == `function`));
    }
    return (
      (e.prototype.max = function (e) {
        return typeof e == `number` ? ((this._max = e), this) : this._max;
      }),
      (e.prototype.size = function () {
        return this._list.length;
      }),
      (e.prototype.allocate = function () {
        var e;
        return (
          this._list.length > 0
            ? (e = this._list.shift())
            : (this._createCount++,
              (e = this._hasCreateFn ? this._createFn() : {})),
          this._allocateCount++,
          this._hasAllocateFn && this._allocateFn(e),
          e
        );
      }),
      (e.prototype.release = function (e) {
        this._list.length < this._max
          ? (this._releaseCount++,
            this._hasReleaseFn && this._releaseFn(e),
            this._list.push(e))
          : (this._disposeCount++,
            this._hasDisposeFn && (e = this._disposeFn(e)));
      }),
      (e.prototype.toString = function () {
        return (
          ` +` +
          this._createCount +
          ` >` +
          this._allocateCount +
          ` <` +
          this._releaseCount +
          ` -` +
          this._disposeCount +
          ` =` +
          this._list.length +
          `/` +
          this._max
        );
      }),
      e
    );
  })(),
  ne = Math.abs,
  re = Math.max,
  ie = (function () {
    function e(e) {
      ((this.aabb = new A()),
        (this.userData = null),
        (this.parent = null),
        (this.child1 = null),
        (this.child2 = null),
        (this.height = -1),
        (this.id = e));
    }
    return (
      (e.prototype.toString = function () {
        return this.id + `: ` + this.userData;
      }),
      (e.prototype.isLeaf = function () {
        return this.child1 == null;
      }),
      e
    );
  })(),
  ae = new te({
    create: function () {
      return new ie();
    },
    release: function (e) {
      ((e.userData = null),
        (e.parent = null),
        (e.child1 = null),
        (e.child2 = null),
        (e.height = -1),
        (e.id = void 0));
    },
  }),
  oe = (function () {
    function e() {
      ((this.inputPool = new te({
        create: function () {
          return {};
        },
        release: function (e) {},
      })),
        (this.stackPool = new te({
          create: function () {
            return [];
          },
          release: function (e) {
            e.length = 0;
          },
        })),
        (this.iteratorPool = new te({
          create: function () {
            return new se();
          },
          release: function (e) {
            e.close();
          },
        })),
        (this.m_root = null),
        (this.m_nodes = {}),
        (this.m_lastProxyId = 0));
    }
    return (
      (e.prototype.getUserData = function (e) {
        return this.m_nodes[e].userData;
      }),
      (e.prototype.getFatAABB = function (e) {
        return this.m_nodes[e].aabb;
      }),
      (e.prototype.allocateNode = function () {
        var e = ae.allocate();
        return ((e.id = ++this.m_lastProxyId), (this.m_nodes[e.id] = e), e);
      }),
      (e.prototype.freeNode = function (e) {
        (delete this.m_nodes[e.id], ae.release(e));
      }),
      (e.prototype.createProxy = function (e, t) {
        var n = this.allocateNode();
        return (
          n.aabb.set(e),
          A.extend(n.aabb, M.aabbExtension),
          (n.userData = t),
          (n.height = 0),
          this.insertLeaf(n),
          n.id
        );
      }),
      (e.prototype.destroyProxy = function (e) {
        var t = this.m_nodes[e];
        (this.removeLeaf(t), this.freeNode(t));
      }),
      (e.prototype.moveProxy = function (e, t, n) {
        var r = this.m_nodes[e];
        return (
          !r.aabb.contains(t) &&
          (this.removeLeaf(r),
          r.aabb.set(t),
          (t = r.aabb),
          A.extend(t, M.aabbExtension),
          n.x < 0
            ? (t.lowerBound.x += n.x * M.aabbMultiplier)
            : (t.upperBound.x += n.x * M.aabbMultiplier),
          n.y < 0
            ? (t.lowerBound.y += n.y * M.aabbMultiplier)
            : (t.upperBound.y += n.y * M.aabbMultiplier),
          this.insertLeaf(r),
          !0)
        );
      }),
      (e.prototype.insertLeaf = function (e) {
        if (this.m_root == null)
          ((this.m_root = e), (this.m_root.parent = null));
        else {
          for (var t = e.aabb, n = this.m_root; !n.isLeaf();) {
            var r = n.child1,
              i = n.child2,
              a = n.aabb.getPerimeter(),
              o = A.combinedPerimeter(n.aabb, t),
              s = 2 * o,
              c = 2 * (o - a),
              l = A.combinedPerimeter(t, r.aabb) + c;
            if (!r.isLeaf()) {
              var u = r.aabb.getPerimeter();
              l -= u;
            }
            var d = A.combinedPerimeter(t, i.aabb) + c;
            if (!i.isLeaf()) {
              var u = i.aabb.getPerimeter();
              d -= u;
            }
            if (s < l && s < d) break;
            n = l < d ? r : i;
          }
          var f = n,
            p = f.parent,
            m = this.allocateNode();
          for (
            m.parent = p,
              m.userData = null,
              m.aabb.combine(t, f.aabb),
              m.height = f.height + 1,
              p == null
                ? ((m.child1 = f),
                  (m.child2 = e),
                  (f.parent = m),
                  (e.parent = m),
                  (this.m_root = m))
                : (p.child1 === f ? (p.child1 = m) : (p.child2 = m),
                  (m.child1 = f),
                  (m.child2 = e),
                  (f.parent = m),
                  (e.parent = m)),
              n = e.parent;
            n != null;
          ) {
            n = this.balance(n);
            var r = n.child1,
              i = n.child2;
            ((n.height = 1 + re(r.height, i.height)),
              n.aabb.combine(r.aabb, i.aabb),
              (n = n.parent));
          }
        }
      }),
      (e.prototype.removeLeaf = function (e) {
        if (e === this.m_root) this.m_root = null;
        else {
          var t = e.parent,
            n = t.parent,
            r = t.child1 === e ? t.child2 : t.child1;
          if (n != null) {
            (n.child1 === t ? (n.child1 = r) : (n.child2 = r),
              (r.parent = n),
              this.freeNode(t));
            for (var i = n; i != null;) {
              i = this.balance(i);
              var a = i.child1,
                o = i.child2;
              (i.aabb.combine(a.aabb, o.aabb),
                (i.height = 1 + re(a.height, o.height)),
                (i = i.parent));
            }
          } else ((this.m_root = r), (r.parent = null), this.freeNode(t));
        }
      }),
      (e.prototype.balance = function (e) {
        var t = e;
        if (t.isLeaf() || t.height < 2) return e;
        var n = t.child1,
          r = t.child2,
          i = r.height - n.height;
        if (i > 1) {
          var a = r.child1,
            o = r.child2;
          return (
            (r.child1 = t),
            (r.parent = t.parent),
            (t.parent = r),
            r.parent == null
              ? (this.m_root = r)
              : r.parent.child1 === e
                ? (r.parent.child1 = r)
                : (r.parent.child2 = r),
            a.height > o.height
              ? ((r.child2 = a),
                (t.child2 = o),
                (o.parent = t),
                t.aabb.combine(n.aabb, o.aabb),
                r.aabb.combine(t.aabb, a.aabb),
                (t.height = 1 + re(n.height, o.height)),
                (r.height = 1 + re(t.height, a.height)))
              : ((r.child2 = o),
                (t.child2 = a),
                (a.parent = t),
                t.aabb.combine(n.aabb, a.aabb),
                r.aabb.combine(t.aabb, o.aabb),
                (t.height = 1 + re(n.height, a.height)),
                (r.height = 1 + re(t.height, o.height))),
            r
          );
        }
        if (i < -1) {
          var s = n.child1,
            c = n.child2;
          return (
            (n.child1 = t),
            (n.parent = t.parent),
            (t.parent = n),
            n.parent == null
              ? (this.m_root = n)
              : n.parent.child1 === t
                ? (n.parent.child1 = n)
                : (n.parent.child2 = n),
            s.height > c.height
              ? ((n.child2 = s),
                (t.child1 = c),
                (c.parent = t),
                t.aabb.combine(r.aabb, c.aabb),
                n.aabb.combine(t.aabb, s.aabb),
                (t.height = 1 + re(r.height, c.height)),
                (n.height = 1 + re(t.height, s.height)))
              : ((n.child2 = c),
                (t.child1 = s),
                (s.parent = t),
                t.aabb.combine(r.aabb, s.aabb),
                n.aabb.combine(t.aabb, c.aabb),
                (t.height = 1 + re(r.height, s.height)),
                (n.height = 1 + re(t.height, c.height))),
            n
          );
        }
        return t;
      }),
      (e.prototype.getHeight = function () {
        return this.m_root == null ? 0 : this.m_root.height;
      }),
      (e.prototype.getAreaRatio = function () {
        if (this.m_root == null) return 0;
        for (
          var e = this.m_root.aabb.getPerimeter(),
            t = 0,
            n,
            r = this.iteratorPool.allocate().preorder(this.m_root);
          (n = r.next());
        )
          n.height < 0 || (t += n.aabb.getPerimeter());
        return (this.iteratorPool.release(r), t / e);
      }),
      (e.prototype.computeHeight = function (e) {
        var t = e === void 0 ? this.m_root : this.m_nodes[e];
        return t.isLeaf()
          ? 0
          : 1 +
              re(
                this.computeHeight(t.child1.id),
                this.computeHeight(t.child2.id),
              );
      }),
      (e.prototype.validateStructure = function (e) {
        if (e != null) {
          this.m_root;
          var t = e.child1,
            n = e.child2;
          e.isLeaf() || (this.validateStructure(t), this.validateStructure(n));
        }
      }),
      (e.prototype.validateMetrics = function (e) {
        if (e != null) {
          var t = e.child1,
            n = e.child2;
          e.isLeaf() || (this.validateMetrics(t), this.validateMetrics(n));
        }
      }),
      (e.prototype.validate = function () {}),
      (e.prototype.getMaxBalance = function () {
        for (
          var e = 0, t, n = this.iteratorPool.allocate().preorder(this.m_root);
          (t = n.next());
        )
          if (!(t.height <= 1)) {
            var r = ne(t.child2.height - t.child1.height);
            e = re(e, r);
          }
        return (this.iteratorPool.release(n), e);
      }),
      (e.prototype.rebuildBottomUp = function () {
        for (
          var e = [],
            t = 0,
            n,
            r = this.iteratorPool.allocate().preorder(this.m_root);
          (n = r.next());
        )
          n.height < 0 ||
            (n.isLeaf()
              ? ((n.parent = null), (e[t] = n), ++t)
              : this.freeNode(n));
        for (this.iteratorPool.release(r); t > 1;) {
          for (var i = 1 / 0, a = -1, o = -1, s = 0; s < t; ++s)
            for (var c = e[s].aabb, l = s + 1; l < t; ++l) {
              var u = e[l].aabb,
                d = A.combinedPerimeter(c, u);
              d < i && ((a = s), (o = l), (i = d));
            }
          var f = e[a],
            p = e[o],
            m = this.allocateNode();
          ((m.child1 = f),
            (m.child2 = p),
            (m.height = 1 + re(f.height, p.height)),
            m.aabb.combine(f.aabb, p.aabb),
            (m.parent = null),
            (f.parent = m),
            (p.parent = m),
            (e[o] = e[t - 1]),
            (e[a] = m),
            --t);
        }
        this.m_root = e[0];
      }),
      (e.prototype.shiftOrigin = function (e) {
        for (
          var t, n = this.iteratorPool.allocate().preorder(this.m_root);
          (t = n.next());
        ) {
          var r = t.aabb;
          ((r.lowerBound.x -= e.x),
            (r.lowerBound.y -= e.y),
            (r.upperBound.x -= e.x),
            (r.upperBound.y -= e.y));
        }
        this.iteratorPool.release(n);
      }),
      (e.prototype.query = function (e, t) {
        var n = this.stackPool.allocate();
        for (n.push(this.m_root); n.length > 0;) {
          var r = n.pop();
          if (r != null && A.testOverlap(r.aabb, e)) {
            if (r.isLeaf()) {
              if (t(r.id) === !1) return;
            } else (n.push(r.child1), n.push(r.child2));
          }
        }
        this.stackPool.release(n);
      }),
      (e.prototype.rayCast = function (e, t) {
        var n = e.p1,
          r = e.p2,
          i = D.sub(r, n);
        i.normalize();
        var a = D.crossNumVec2(1, i),
          o = D.abs(a),
          s = e.maxFraction,
          c = new A(),
          l = D.combine(1 - s, n, s, r);
        c.combinePoints(n, l);
        var u = this.stackPool.allocate(),
          d = this.inputPool.allocate();
        for (u.push(this.m_root); u.length > 0;) {
          var f = u.pop();
          if (f != null && A.testOverlap(f.aabb, c) !== !1) {
            var p = f.aabb.getCenter(),
              m = f.aabb.getExtents();
            if (!(ne(D.dot(a, D.sub(n, p))) - D.dot(o, m) > 0)) {
              if (f.isLeaf()) {
                ((d.p1 = D.clone(e.p1)),
                  (d.p2 = D.clone(e.p2)),
                  (d.maxFraction = s));
                var h = t(d, f.id);
                if (h === 0) break;
                h > 0 &&
                  ((s = h),
                  (l = D.combine(1 - s, n, s, r)),
                  c.combinePoints(n, l));
              } else (u.push(f.child1), u.push(f.child2));
            }
          }
        }
        (this.stackPool.release(u), this.inputPool.release(d));
      }),
      e
    );
  })(),
  se = (function () {
    function e() {
      ((this.parents = []), (this.states = []));
    }
    return (
      (e.prototype.preorder = function (e) {
        return (
          (this.parents.length = 0),
          this.parents.push(e),
          (this.states.length = 0),
          this.states.push(0),
          this
        );
      }),
      (e.prototype.next = function () {
        for (; this.parents.length > 0;) {
          var e = this.parents.length - 1,
            t = this.parents[e];
          if (this.states[e] === 0) return ((this.states[e] = 1), t);
          if (this.states[e] === 1 && ((this.states[e] = 2), t.child1))
            return (this.parents.push(t.child1), this.states.push(1), t.child1);
          if (this.states[e] === 2 && ((this.states[e] = 3), t.child2))
            return (this.parents.push(t.child2), this.states.push(1), t.child2);
          (this.parents.pop(), this.states.pop());
        }
      }),
      (e.prototype.close = function () {
        this.parents.length = 0;
      }),
      e
    );
  })(),
  ce = Math.max,
  le = Math.min,
  ue = (function () {
    function e() {
      var e = this;
      ((this.m_tree = new oe()),
        (this.m_moveBuffer = []),
        (this.query = function (t, n) {
          e.m_tree.query(t, n);
        }),
        (this.queryCallback = function (t) {
          if (t === e.m_queryProxyId) return !0;
          var n = le(t, e.m_queryProxyId),
            r = ce(t, e.m_queryProxyId),
            i = e.m_tree.getUserData(n),
            a = e.m_tree.getUserData(r);
          return (e.m_callback(i, a), !0);
        }));
    }
    return (
      (e.prototype.getUserData = function (e) {
        return this.m_tree.getUserData(e);
      }),
      (e.prototype.testOverlap = function (e, t) {
        var n = this.m_tree.getFatAABB(e),
          r = this.m_tree.getFatAABB(t);
        return A.testOverlap(n, r);
      }),
      (e.prototype.getFatAABB = function (e) {
        return this.m_tree.getFatAABB(e);
      }),
      (e.prototype.getProxyCount = function () {
        return this.m_moveBuffer.length;
      }),
      (e.prototype.getTreeHeight = function () {
        return this.m_tree.getHeight();
      }),
      (e.prototype.getTreeBalance = function () {
        return this.m_tree.getMaxBalance();
      }),
      (e.prototype.getTreeQuality = function () {
        return this.m_tree.getAreaRatio();
      }),
      (e.prototype.rayCast = function (e, t) {
        this.m_tree.rayCast(e, t);
      }),
      (e.prototype.shiftOrigin = function (e) {
        this.m_tree.shiftOrigin(e);
      }),
      (e.prototype.createProxy = function (e, t) {
        var n = this.m_tree.createProxy(e, t);
        return (this.bufferMove(n), n);
      }),
      (e.prototype.destroyProxy = function (e) {
        (this.unbufferMove(e), this.m_tree.destroyProxy(e));
      }),
      (e.prototype.moveProxy = function (e, t, n) {
        this.m_tree.moveProxy(e, t, n) && this.bufferMove(e);
      }),
      (e.prototype.touchProxy = function (e) {
        this.bufferMove(e);
      }),
      (e.prototype.bufferMove = function (e) {
        this.m_moveBuffer.push(e);
      }),
      (e.prototype.unbufferMove = function (e) {
        for (var t = 0; t < this.m_moveBuffer.length; ++t)
          this.m_moveBuffer[t] === e && (this.m_moveBuffer[t] = null);
      }),
      (e.prototype.updatePairs = function (e) {
        for (this.m_callback = e; this.m_moveBuffer.length > 0;)
          if (
            ((this.m_queryProxyId = this.m_moveBuffer.pop()),
            this.m_queryProxyId !== null)
          ) {
            var t = this.m_tree.getFatAABB(this.m_queryProxyId);
            this.m_tree.query(t, this.queryCallback);
          }
      }),
      e
    );
  })(),
  de = Math.sin,
  fe = Math.cos,
  pe = Math.sqrt;
function N(e, t) {
  return { x: e, y: t };
}
function me(e) {
  return { s: de(e), c: fe(e) };
}
function he(e, t, n) {
  return ((e.x = t), (e.y = n), e);
}
function P(e, t) {
  return ((e.x = t.x), (e.y = t.y), e);
}
function F(e) {
  return ((e.x = 0), (e.y = 0), e);
}
function ge(e) {
  return ((e.x = -e.x), (e.y = -e.y), e);
}
function _e(e, t) {
  return ((e.x += t.x), (e.y += t.y), e);
}
function ve(e, t, n) {
  return ((e.x = t.x + n.x), (e.y = t.x + n.y), e);
}
function ye(e, t) {
  return ((e.x -= t.x), (e.y -= t.y), e);
}
function I(e, t, n) {
  return ((e.x = t.x - n.x), (e.y = t.y - n.y), e);
}
function be(e, t) {
  return ((e.x *= t), (e.y *= t), e);
}
function L(e, t, n) {
  return ((e.x = t * n.x), (e.y = t * n.y), e);
}
function xe(e, t, n) {
  return ((e.x += t * n.x), (e.y += t * n.y), e);
}
function Se(e, t, n) {
  return ((e.x -= t * n.x), (e.y -= t * n.y), e);
}
function R(e, t, n, r, i) {
  return ((e.x = t * n.x + r * i.x), (e.y = t * n.y + r * i.y), e);
}
function Ce(e, t, n, r, i, a, o) {
  return (
    (e.x = t * n.x + r * i.x + a * o.x),
    (e.y = t * n.y + r * i.y + a * o.y),
    e
  );
}
function we(e) {
  var t = pe(e.x * e.x + e.y * e.y);
  if (t !== 0) {
    var n = 1 / t;
    ((e.x *= n), (e.y *= n));
  }
  return t;
}
function Te(e) {
  var t = pe(e.x * e.x + e.y * e.y);
  if (t > 0) {
    var n = 1 / t;
    ((e.x *= n), (e.y *= n));
  }
  return e;
}
function Ee(e, t, n) {
  var r = n * t.y,
    i = -n * t.x;
  return ((e.x = r), (e.y = i), e);
}
function De(e, t, n) {
  var r = -t * n.y,
    i = t * n.x;
  return ((e.x = r), (e.y = i), e);
}
function z(e, t) {
  return e.x * t.y - e.y * t.x;
}
function B(e, t) {
  return e.x * t.x + e.y * t.y;
}
function Oe(e) {
  return e.x * e.x + e.y * e.y;
}
function ke(e, t) {
  var n = e.x - t.x,
    r = e.y - t.y;
  return pe(n * n + r * r);
}
function Ae(e, t) {
  var n = e.x - t.x,
    r = e.y - t.y;
  return n * n + r * r;
}
function je(e, t) {
  return ((e.c = fe(t)), (e.s = de(t)), e);
}
function Me(e, t, n) {
  return ((e.x = t.c * n.x - t.s * n.y), (e.y = t.s * n.x + t.c * n.y), e);
}
function Ne(e, t, n) {
  var r = t.c * n.x + t.s * n.y,
    i = -t.s * n.x + t.c * n.y;
  return ((e.x = r), (e.y = i), e);
}
function Pe(e, t, n, r) {
  var i = t.c * r.x + t.s * r.y,
    a = -t.s * r.x + t.c * r.y,
    o = n.c * i - n.s * a,
    s = n.s * i + n.c * a;
  return ((e.x = o), (e.y = s), e);
}
function Fe(e, t, n) {
  return { p: N(e, t), q: me(n) };
}
function Ie(e, t) {
  return (
    (e.p.x = t.p.x),
    (e.p.y = t.p.y),
    (e.q.s = t.q.s),
    (e.q.c = t.q.c),
    e
  );
}
function V(e, t, n) {
  var r = t.q.c * n.x - t.q.s * n.y + t.p.x,
    i = t.q.s * n.x + t.q.c * n.y + t.p.y;
  return ((e.x = r), (e.y = i), e);
}
function Le(e, t, n) {
  var r = n.x - t.p.x,
    i = n.y - t.p.y,
    a = t.q.c * r + t.q.s * i,
    o = -t.q.s * r + t.q.c * i;
  return ((e.x = a), (e.y = o), e);
}
function Re(e, t, n, r) {
  var i = t.q.c * r.x - t.q.s * r.y + t.p.x,
    a = t.q.s * r.x + t.q.c * r.y + t.p.y,
    o = i - n.p.x,
    s = a - n.p.y,
    c = n.q.c * o + n.q.s * s,
    l = -n.q.s * o + n.q.c * s;
  return ((e.x = c), (e.y = l), e);
}
function ze(e, t, n) {
  var r = t.q.c * n.q.c + t.q.s * n.q.s,
    i = t.q.c * n.q.s - t.q.s * n.q.c,
    a = t.q.c * (n.p.x - t.p.x) + t.q.s * (n.p.y - t.p.y),
    o = -t.q.s * (n.p.x - t.p.x) + t.q.c * (n.p.y - t.p.y);
  return ((e.q.c = r), (e.q.s = i), (e.p.x = a), (e.p.y = o), e);
}
var Be = Math.sin,
  Ve = Math.cos,
  He = Math.atan2,
  H = (function () {
    function e(t) {
      if (!(this instanceof e)) return new e(t);
      typeof t == `number`
        ? this.setAngle(t)
        : typeof t == `object`
          ? this.setRot(t)
          : this.setIdentity();
    }
    return (
      (e.neo = function (t) {
        var n = Object.create(e.prototype);
        return (n.setAngle(t), n);
      }),
      (e.clone = function (t) {
        var n = Object.create(e.prototype);
        return ((n.s = t.s), (n.c = t.c), n);
      }),
      (e.identity = function () {
        var t = Object.create(e.prototype);
        return ((t.s = 0), (t.c = 1), t);
      }),
      (e.isValid = function (e) {
        return e != null && Number.isFinite(e.s) && Number.isFinite(e.c);
      }),
      (e.assert = function (e) {}),
      (e.prototype.setIdentity = function () {
        ((this.s = 0), (this.c = 1));
      }),
      (e.prototype.set = function (e) {
        typeof e == `object`
          ? ((this.s = e.s), (this.c = e.c))
          : ((this.s = Be(e)), (this.c = Ve(e)));
      }),
      (e.prototype.setRot = function (e) {
        ((this.s = e.s), (this.c = e.c));
      }),
      (e.prototype.setAngle = function (e) {
        ((this.s = Be(e)), (this.c = Ve(e)));
      }),
      (e.prototype.getAngle = function () {
        return He(this.s, this.c);
      }),
      (e.prototype.getXAxis = function () {
        return D.neo(this.c, this.s);
      }),
      (e.prototype.getYAxis = function () {
        return D.neo(-this.s, this.c);
      }),
      (e.mul = function (t, n) {
        if (`c` in n && `s` in n) {
          var r = e.identity();
          return (
            (r.s = t.s * n.c + t.c * n.s),
            (r.c = t.c * n.c - t.s * n.s),
            r
          );
        }
        if (`x` in n && `y` in n)
          return D.neo(t.c * n.x - t.s * n.y, t.s * n.x + t.c * n.y);
      }),
      (e.mulRot = function (t, n) {
        var r = e.identity();
        return (
          (r.s = t.s * n.c + t.c * n.s),
          (r.c = t.c * n.c - t.s * n.s),
          r
        );
      }),
      (e.mulVec2 = function (e, t) {
        return D.neo(e.c * t.x - e.s * t.y, e.s * t.x + e.c * t.y);
      }),
      (e.mulSub = function (e, t, n) {
        var r = e.c * (t.x - n.x) - e.s * (t.y - n.y),
          i = e.s * (t.x - n.x) + e.c * (t.y - n.y);
        return D.neo(r, i);
      }),
      (e.mulT = function (t, n) {
        if (`c` in n && `s` in n) {
          var r = e.identity();
          return (
            (r.s = t.c * n.s - t.s * n.c),
            (r.c = t.c * n.c + t.s * n.s),
            r
          );
        }
        if (`x` in n && `y` in n)
          return D.neo(t.c * n.x + t.s * n.y, -t.s * n.x + t.c * n.y);
      }),
      (e.mulTRot = function (t, n) {
        var r = e.identity();
        return (
          (r.s = t.c * n.s - t.s * n.c),
          (r.c = t.c * n.c + t.s * n.s),
          r
        );
      }),
      (e.mulTVec2 = function (e, t) {
        return D.neo(e.c * t.x + e.s * t.y, -e.s * t.x + e.c * t.y);
      }),
      e
    );
  })(),
  Ue = Math.atan2,
  We = Math.PI,
  Ge = N(0, 0),
  Ke = (function () {
    function e() {
      ((this.localCenter = D.zero()),
        (this.c = D.zero()),
        (this.a = 0),
        (this.alpha0 = 0),
        (this.c0 = D.zero()),
        (this.a0 = 0));
    }
    return (
      (e.prototype.recycle = function () {
        (F(this.localCenter),
          F(this.c),
          (this.a = 0),
          (this.alpha0 = 0),
          F(this.c0),
          (this.a0 = 0));
      }),
      (e.prototype.setTransform = function (e) {
        (V(Ge, e, this.localCenter),
          P(this.c, Ge),
          P(this.c0, Ge),
          (this.a = this.a0 = Ue(e.q.s, e.q.c)));
      }),
      (e.prototype.setLocalCenter = function (e, t) {
        (P(this.localCenter, e),
          V(Ge, t, this.localCenter),
          P(this.c, Ge),
          P(this.c0, Ge));
      }),
      (e.prototype.getTransform = function (e, t) {
        (t === void 0 && (t = 0),
          je(e.q, (1 - t) * this.a0 + t * this.a),
          R(e.p, 1 - t, this.c0, t, this.c),
          ye(e.p, Me(Ge, e.q, this.localCenter)));
      }),
      (e.prototype.advance = function (e) {
        var t = (e - this.alpha0) / (1 - this.alpha0);
        (R(this.c0, t, this.c, 1 - t, this.c0),
          (this.a0 = t * this.a + (1 - t) * this.a0),
          (this.alpha0 = e));
      }),
      (e.prototype.forward = function () {
        ((this.a0 = this.a), P(this.c0, this.c));
      }),
      (e.prototype.normalize = function () {
        var e = b(this.a0, -We, +We);
        ((this.a -= this.a0 - e), (this.a0 = e));
      }),
      (e.prototype.set = function (e) {
        (P(this.localCenter, e.localCenter),
          P(this.c, e.c),
          (this.a = e.a),
          (this.alpha0 = e.alpha0),
          P(this.c0, e.c0),
          (this.a0 = e.a0));
      }),
      e
    );
  })(),
  qe = (function () {
    function e(t, n) {
      if (!(this instanceof e)) return new e(t, n);
      ((this.p = D.zero()),
        (this.q = H.identity()),
        t !== void 0 && this.p.setVec2(t),
        n !== void 0 && this.q.setAngle(n));
    }
    return (
      (e.clone = function (t) {
        var n = Object.create(e.prototype);
        return ((n.p = D.clone(t.p)), (n.q = H.clone(t.q)), n);
      }),
      (e.neo = function (t, n) {
        var r = Object.create(e.prototype);
        return ((r.p = D.clone(t)), (r.q = H.clone(n)), r);
      }),
      (e.identity = function () {
        var t = Object.create(e.prototype);
        return ((t.p = D.zero()), (t.q = H.identity()), t);
      }),
      (e.prototype.setIdentity = function () {
        (this.p.setZero(), this.q.setIdentity());
      }),
      (e.prototype.set = function (e, t) {
        t === void 0
          ? (this.p.set(e.p), this.q.set(e.q))
          : (this.p.set(e), this.q.set(t));
      }),
      (e.prototype.setNum = function (e, t) {
        (this.p.setVec2(e), this.q.setAngle(t));
      }),
      (e.prototype.setTransform = function (e) {
        (this.p.setVec2(e.p), this.q.setRot(e.q));
      }),
      (e.isValid = function (e) {
        return e != null && D.isValid(e.p) && H.isValid(e.q);
      }),
      (e.assert = function (e) {}),
      (e.mul = function (t, n) {
        if (Array.isArray(n)) {
          for (var r = [], i = 0; i < n.length; i++) r[i] = e.mul(t, n[i]);
          return r;
        }
        if (`x` in n && `y` in n) return e.mulVec2(t, n);
        if (`p` in n && `q` in n) return e.mulXf(t, n);
      }),
      (e.mulAll = function (t, n) {
        for (var r = [], i = 0; i < n.length; i++) r[i] = e.mul(t, n[i]);
        return r;
      }),
      (e.mulFn = function (t) {
        return function (n) {
          return e.mul(t, n);
        };
      }),
      (e.mulVec2 = function (e, t) {
        var n = e.q.c * t.x - e.q.s * t.y + e.p.x,
          r = e.q.s * t.x + e.q.c * t.y + e.p.y;
        return D.neo(n, r);
      }),
      (e.mulXf = function (t, n) {
        var r = e.identity();
        return (
          (r.q = H.mulRot(t.q, n.q)),
          (r.p = D.add(H.mulVec2(t.q, n.p), t.p)),
          r
        );
      }),
      (e.mulT = function (t, n) {
        if (`x` in n && `y` in n) return e.mulTVec2(t, n);
        if (`p` in n && `q` in n) return e.mulTXf(t, n);
      }),
      (e.mulTVec2 = function (e, t) {
        var n = t.x - e.p.x,
          r = t.y - e.p.y,
          i = e.q.c * n + e.q.s * r,
          a = -e.q.s * n + e.q.c * r;
        return D.neo(i, a);
      }),
      (e.mulTXf = function (t, n) {
        var r = e.identity();
        return (
          r.q.setRot(H.mulTRot(t.q, n.q)),
          r.p.setVec2(H.mulTVec2(t.q, D.sub(n.p, t.p))),
          r
        );
      }),
      e
    );
  })(),
  Je = (function () {
    function e() {
      ((this.v = D.zero()), (this.w = 0));
    }
    return e;
  })(),
  Ye = Math.sin,
  Xe = Math.cos,
  Ze = (function () {
    function e() {
      ((this.c = D.zero()), (this.a = 0));
    }
    return (
      (e.prototype.getTransform = function (e, t) {
        return (
          (e.q.c = Xe(this.a)),
          (e.q.s = Ye(this.a)),
          (e.p.x = this.c.x - (e.q.c * t.x - e.q.s * t.y)),
          (e.p.y = this.c.y - (e.q.s * t.x + e.q.c * t.y)),
          e
        );
      }),
      e
    );
  })();
function Qe(e, t, n, r) {
  return (
    (e.q.c = Xe(r)),
    (e.q.s = Ye(r)),
    (e.p.x = n.x - (e.q.c * t.x - e.q.s * t.y)),
    (e.p.y = n.y - (e.q.s * t.x + e.q.c * t.y)),
    e
  );
}
var $e = (function () {
    function e() {
      ((this.style = {}), (this.appData = {}));
    }
    return (
      (e.isValid = function (e) {
        return (
          e != null &&
          typeof e.m_type == `string` &&
          typeof e.m_radius == `number`
        );
      }),
      e
    );
  })(),
  et = new A(),
  tt = new A(),
  nt = N(0, 0),
  rt = {
    userData: null,
    friction: 0.2,
    restitution: 0,
    density: 0,
    isSensor: !1,
    filterGroupIndex: 0,
    filterCategoryBits: 1,
    filterMaskBits: 65535,
  },
  it = (function () {
    function e(e, t) {
      ((this.aabb = new A()), (this.fixture = e), (this.childIndex = t));
    }
    return e;
  })(),
  at = (function () {
    function e(e, t, n) {
      ((this.style = {}),
        (this.appData = {}),
        t.shape
          ? ((n = t), (t = t.shape))
          : typeof n == `number` && (n = { density: n }),
        (n = g(n, rt)),
        (this.m_body = e),
        (this.m_friction = n.friction),
        (this.m_restitution = n.restitution),
        (this.m_density = n.density),
        (this.m_isSensor = n.isSensor),
        (this.m_filterGroupIndex = n.filterGroupIndex),
        (this.m_filterCategoryBits = n.filterCategoryBits),
        (this.m_filterMaskBits = n.filterMaskBits),
        (this.m_shape = t),
        (this.m_next = null),
        (this.m_proxies = []),
        (this.m_proxyCount = 0));
      for (var r = this.m_shape.getChildCount(), i = 0; i < r; ++i)
        this.m_proxies[i] = new it(this, i);
      ((this.m_userData = n.userData),
        typeof n.style == `object` &&
          n.style !== null &&
          (this.style = n.style));
    }
    return (
      (e.prototype._reset = function () {
        var e = this.getBody(),
          t = e.m_world.m_broadPhase;
        (this.destroyProxies(t), this.m_shape._reset && this.m_shape._reset());
        for (var n = this.m_shape.getChildCount(), r = 0; r < n; ++r)
          this.m_proxies[r] = new it(this, r);
        (this.createProxies(t, e.m_xf), e.resetMassData());
      }),
      (e.prototype._serialize = function () {
        return {
          friction: this.m_friction,
          restitution: this.m_restitution,
          density: this.m_density,
          isSensor: this.m_isSensor,
          filterGroupIndex: this.m_filterGroupIndex,
          filterCategoryBits: this.m_filterCategoryBits,
          filterMaskBits: this.m_filterMaskBits,
          shape: this.m_shape,
        };
      }),
      (e._deserialize = function (t, n, r) {
        var i = r($e, t.shape);
        return i && new e(n, i, t);
      }),
      (e.prototype.getType = function () {
        return this.m_shape.m_type;
      }),
      (e.prototype.getShape = function () {
        return this.m_shape;
      }),
      (e.prototype.isSensor = function () {
        return this.m_isSensor;
      }),
      (e.prototype.setSensor = function (e) {
        e != this.m_isSensor &&
          (this.m_body.setAwake(!0), (this.m_isSensor = e));
      }),
      (e.prototype.getUserData = function () {
        return this.m_userData;
      }),
      (e.prototype.setUserData = function (e) {
        this.m_userData = e;
      }),
      (e.prototype.getBody = function () {
        return this.m_body;
      }),
      (e.prototype.getNext = function () {
        return this.m_next;
      }),
      (e.prototype.getDensity = function () {
        return this.m_density;
      }),
      (e.prototype.setDensity = function (e) {
        this.m_density = e;
      }),
      (e.prototype.getFriction = function () {
        return this.m_friction;
      }),
      (e.prototype.setFriction = function (e) {
        this.m_friction = e;
      }),
      (e.prototype.getRestitution = function () {
        return this.m_restitution;
      }),
      (e.prototype.setRestitution = function (e) {
        this.m_restitution = e;
      }),
      (e.prototype.testPoint = function (e) {
        return this.m_shape.testPoint(this.m_body.getTransform(), e);
      }),
      (e.prototype.rayCast = function (e, t, n) {
        return this.m_shape.rayCast(e, t, this.m_body.getTransform(), n);
      }),
      (e.prototype.getMassData = function (e) {
        this.m_shape.computeMass(e, this.m_density);
      }),
      (e.prototype.getAABB = function (e) {
        return this.m_proxies[e].aabb;
      }),
      (e.prototype.createProxies = function (e, t) {
        this.m_proxyCount = this.m_shape.getChildCount();
        for (var n = 0; n < this.m_proxyCount; ++n) {
          var r = this.m_proxies[n];
          (this.m_shape.computeAABB(r.aabb, t, n),
            (r.proxyId = e.createProxy(r.aabb, r)));
        }
      }),
      (e.prototype.destroyProxies = function (e) {
        for (var t = 0; t < this.m_proxyCount; ++t) {
          var n = this.m_proxies[t];
          (e.destroyProxy(n.proxyId), (n.proxyId = null));
        }
        this.m_proxyCount = 0;
      }),
      (e.prototype.synchronize = function (e, t, n) {
        for (var r = 0; r < this.m_proxyCount; ++r) {
          var i = this.m_proxies[r];
          (this.m_shape.computeAABB(et, t, i.childIndex),
            this.m_shape.computeAABB(tt, n, i.childIndex),
            i.aabb.combine(et, tt),
            I(nt, n.p, t.p),
            e.moveProxy(i.proxyId, i.aabb, nt));
        }
      }),
      (e.prototype.setFilterData = function (e) {
        ((this.m_filterGroupIndex = e.groupIndex),
          (this.m_filterCategoryBits = e.categoryBits),
          (this.m_filterMaskBits = e.maskBits),
          this.refilter());
      }),
      (e.prototype.getFilterGroupIndex = function () {
        return this.m_filterGroupIndex;
      }),
      (e.prototype.setFilterGroupIndex = function (e) {
        ((this.m_filterGroupIndex = e), this.refilter());
      }),
      (e.prototype.getFilterCategoryBits = function () {
        return this.m_filterCategoryBits;
      }),
      (e.prototype.setFilterCategoryBits = function (e) {
        ((this.m_filterCategoryBits = e), this.refilter());
      }),
      (e.prototype.getFilterMaskBits = function () {
        return this.m_filterMaskBits;
      }),
      (e.prototype.setFilterMaskBits = function (e) {
        ((this.m_filterMaskBits = e), this.refilter());
      }),
      (e.prototype.refilter = function () {
        if (this.m_body != null) {
          for (var e = this.m_body.getContactList(); e;) {
            var t = e.contact,
              n = t.getFixtureA(),
              r = t.getFixtureB();
            ((n == this || r == this) && t.flagForFiltering(), (e = e.next));
          }
          var i = this.m_body.getWorld();
          if (i != null)
            for (var a = i.m_broadPhase, o = 0; o < this.m_proxyCount; ++o)
              a.touchProxy(this.m_proxies[o].proxyId);
        }
      }),
      (e.prototype.shouldCollide = function (e) {
        if (
          e.m_filterGroupIndex === this.m_filterGroupIndex &&
          e.m_filterGroupIndex !== 0
        )
          return e.m_filterGroupIndex > 0;
        var t = (e.m_filterMaskBits & this.m_filterCategoryBits) !== 0,
          n = (e.m_filterCategoryBits & this.m_filterMaskBits) !== 0;
        return t && n;
      }),
      e
    );
  })(),
  ot = `static`,
  st = `kinematic`,
  ct = `dynamic`,
  lt = N(0, 0),
  ut = N(0, 0),
  dt = N(0, 0),
  ft = N(0, 0),
  pt = Fe(0, 0, 0),
  mt = {
    type: ot,
    position: D.zero(),
    angle: 0,
    linearVelocity: D.zero(),
    angularVelocity: 0,
    linearDamping: 0,
    angularDamping: 0,
    fixedRotation: !1,
    bullet: !1,
    gravityScale: 1,
    allowSleep: !0,
    awake: !0,
    active: !0,
    userData: null,
  },
  U = (function () {
    function e(e, t) {
      ((this.style = {}),
        (this.appData = {}),
        (t = g(t, mt)),
        (this.m_world = e),
        (this.m_awakeFlag = t.awake),
        (this.m_autoSleepFlag = t.allowSleep),
        (this.m_bulletFlag = t.bullet),
        (this.m_fixedRotationFlag = t.fixedRotation),
        (this.m_activeFlag = t.active),
        (this.m_islandFlag = !1),
        (this.m_toiFlag = !1),
        (this.m_userData = t.userData),
        (this.m_type = t.type),
        this.m_type == ct
          ? ((this.m_mass = 1), (this.m_invMass = 1))
          : ((this.m_mass = 0), (this.m_invMass = 0)),
        (this.m_I = 0),
        (this.m_invI = 0),
        (this.m_xf = qe.identity()),
        this.m_xf.p.setVec2(t.position),
        this.m_xf.q.setAngle(t.angle),
        (this.m_sweep = new Ke()),
        this.m_sweep.setTransform(this.m_xf),
        (this.c_velocity = new Je()),
        (this.c_position = new Ze()),
        (this.m_force = D.zero()),
        (this.m_torque = 0),
        (this.m_linearVelocity = D.clone(t.linearVelocity)),
        (this.m_angularVelocity = t.angularVelocity),
        (this.m_linearDamping = t.linearDamping),
        (this.m_angularDamping = t.angularDamping),
        (this.m_gravityScale = t.gravityScale),
        (this.m_sleepTime = 0),
        (this.m_jointList = null),
        (this.m_contactList = null),
        (this.m_fixtureList = null),
        (this.m_prev = null),
        (this.m_next = null),
        (this.m_destroyed = !1),
        typeof t.style == `object` &&
          t.style !== null &&
          (this.style = t.style));
    }
    return (
      (e.prototype._serialize = function () {
        for (var e = [], t = this.m_fixtureList; t; t = t.m_next) e.push(t);
        return {
          type: this.m_type,
          bullet: this.m_bulletFlag,
          position: this.m_xf.p,
          angle: this.m_xf.q.getAngle(),
          linearVelocity: this.m_linearVelocity,
          angularVelocity: this.m_angularVelocity,
          fixtures: e,
        };
      }),
      (e._deserialize = function (t, n, r) {
        var i = new e(n, t);
        if (t.fixtures)
          for (var a = t.fixtures.length - 1; a >= 0; a--) {
            var o = r(at, t.fixtures[a], i);
            i._addFixture(o);
          }
        return i;
      }),
      (e.prototype.isWorldLocked = function () {
        return !!(this.m_world && this.m_world.isLocked());
      }),
      (e.prototype.getWorld = function () {
        return this.m_world;
      }),
      (e.prototype.getNext = function () {
        return this.m_next;
      }),
      (e.prototype.setUserData = function (e) {
        this.m_userData = e;
      }),
      (e.prototype.getUserData = function () {
        return this.m_userData;
      }),
      (e.prototype.getFixtureList = function () {
        return this.m_fixtureList;
      }),
      (e.prototype.getJointList = function () {
        return this.m_jointList;
      }),
      (e.prototype.getContactList = function () {
        return this.m_contactList;
      }),
      (e.prototype.isStatic = function () {
        return this.m_type == ot;
      }),
      (e.prototype.isDynamic = function () {
        return this.m_type == ct;
      }),
      (e.prototype.isKinematic = function () {
        return this.m_type == st;
      }),
      (e.prototype.setStatic = function () {
        return (this.setType(ot), this);
      }),
      (e.prototype.setDynamic = function () {
        return (this.setType(ct), this);
      }),
      (e.prototype.setKinematic = function () {
        return (this.setType(st), this);
      }),
      (e.prototype.getType = function () {
        return this.m_type;
      }),
      (e.prototype.setType = function (e) {
        if (this.isWorldLocked() != 1 && this.m_type != e) {
          ((this.m_type = e),
            this.resetMassData(),
            this.m_type == ot &&
              (this.m_linearVelocity.setZero(),
              (this.m_angularVelocity = 0),
              this.m_sweep.forward(),
              this.synchronizeFixtures()),
            this.setAwake(!0),
            this.m_force.setZero(),
            (this.m_torque = 0));
          for (var t = this.m_contactList; t;) {
            var n = t;
            ((t = t.next), this.m_world.destroyContact(n.contact));
          }
          this.m_contactList = null;
          for (
            var r = this.m_world.m_broadPhase, i = this.m_fixtureList;
            i;
            i = i.m_next
          )
            for (var a = 0; a < i.m_proxyCount; ++a)
              r.touchProxy(i.m_proxies[a].proxyId);
        }
      }),
      (e.prototype.isBullet = function () {
        return this.m_bulletFlag;
      }),
      (e.prototype.setBullet = function (e) {
        this.m_bulletFlag = !!e;
      }),
      (e.prototype.isSleepingAllowed = function () {
        return this.m_autoSleepFlag;
      }),
      (e.prototype.setSleepingAllowed = function (e) {
        ((this.m_autoSleepFlag = !!e),
          this.m_autoSleepFlag == 0 && this.setAwake(!0));
      }),
      (e.prototype.isAwake = function () {
        return this.m_awakeFlag;
      }),
      (e.prototype.setAwake = function (e) {
        e
          ? ((this.m_awakeFlag = !0), (this.m_sleepTime = 0))
          : ((this.m_awakeFlag = !1),
            (this.m_sleepTime = 0),
            this.m_linearVelocity.setZero(),
            (this.m_angularVelocity = 0),
            this.m_force.setZero(),
            (this.m_torque = 0));
      }),
      (e.prototype.isActive = function () {
        return this.m_activeFlag;
      }),
      (e.prototype.setActive = function (e) {
        if (e != this.m_activeFlag) {
          if (((this.m_activeFlag = !!e), this.m_activeFlag)) {
            for (
              var t = this.m_world.m_broadPhase, n = this.m_fixtureList;
              n;
              n = n.m_next
            )
              n.createProxies(t, this.m_xf);
            this.m_world.m_newFixture = !0;
          } else {
            for (
              var t = this.m_world.m_broadPhase, n = this.m_fixtureList;
              n;
              n = n.m_next
            )
              n.destroyProxies(t);
            for (var r = this.m_contactList; r;) {
              var i = r;
              ((r = r.next), this.m_world.destroyContact(i.contact));
            }
            this.m_contactList = null;
          }
        }
      }),
      (e.prototype.isFixedRotation = function () {
        return this.m_fixedRotationFlag;
      }),
      (e.prototype.setFixedRotation = function (e) {
        this.m_fixedRotationFlag != e &&
          ((this.m_fixedRotationFlag = !!e),
          (this.m_angularVelocity = 0),
          this.resetMassData());
      }),
      (e.prototype.getTransform = function () {
        return this.m_xf;
      }),
      (e.prototype.setTransform = function (e, t) {
        if (this.isWorldLocked() != 1) {
          (typeof t == `number`
            ? this.m_xf.setNum(e, t)
            : this.m_xf.setTransform(e),
            this.m_sweep.setTransform(this.m_xf));
          for (
            var n = this.m_world.m_broadPhase, r = this.m_fixtureList;
            r;
            r = r.m_next
          )
            r.synchronize(n, this.m_xf, this.m_xf);
          this.setAwake(!0);
        }
      }),
      (e.prototype.synchronizeTransform = function () {
        this.m_sweep.getTransform(this.m_xf, 1);
      }),
      (e.prototype.synchronizeFixtures = function () {
        this.m_sweep.getTransform(pt, 0);
        for (
          var e = this.m_world.m_broadPhase, t = this.m_fixtureList;
          t;
          t = t.m_next
        )
          t.synchronize(e, pt, this.m_xf);
      }),
      (e.prototype.advance = function (e) {
        (this.m_sweep.advance(e),
          P(this.m_sweep.c, this.m_sweep.c0),
          (this.m_sweep.a = this.m_sweep.a0),
          this.m_sweep.getTransform(this.m_xf, 1));
      }),
      (e.prototype.getPosition = function () {
        return this.m_xf.p;
      }),
      (e.prototype.setPosition = function (e) {
        this.setTransform(e, this.m_sweep.a);
      }),
      (e.prototype.getAngle = function () {
        return this.m_sweep.a;
      }),
      (e.prototype.setAngle = function (e) {
        this.setTransform(this.m_xf.p, e);
      }),
      (e.prototype.getWorldCenter = function () {
        return this.m_sweep.c;
      }),
      (e.prototype.getLocalCenter = function () {
        return this.m_sweep.localCenter;
      }),
      (e.prototype.getLinearVelocity = function () {
        return this.m_linearVelocity;
      }),
      (e.prototype.getLinearVelocityFromWorldPoint = function (e) {
        var t = D.sub(e, this.m_sweep.c);
        return D.add(
          this.m_linearVelocity,
          D.crossNumVec2(this.m_angularVelocity, t),
        );
      }),
      (e.prototype.getLinearVelocityFromLocalPoint = function (e) {
        return this.getLinearVelocityFromWorldPoint(this.getWorldPoint(e));
      }),
      (e.prototype.setLinearVelocity = function (e) {
        this.m_type != ot &&
          (D.dot(e, e) > 0 && this.setAwake(!0),
          this.m_linearVelocity.setVec2(e));
      }),
      (e.prototype.getAngularVelocity = function () {
        return this.m_angularVelocity;
      }),
      (e.prototype.setAngularVelocity = function (e) {
        this.m_type != ot &&
          (e * e > 0 && this.setAwake(!0), (this.m_angularVelocity = e));
      }),
      (e.prototype.getLinearDamping = function () {
        return this.m_linearDamping;
      }),
      (e.prototype.setLinearDamping = function (e) {
        this.m_linearDamping = e;
      }),
      (e.prototype.getAngularDamping = function () {
        return this.m_angularDamping;
      }),
      (e.prototype.setAngularDamping = function (e) {
        this.m_angularDamping = e;
      }),
      (e.prototype.getGravityScale = function () {
        return this.m_gravityScale;
      }),
      (e.prototype.setGravityScale = function (e) {
        this.m_gravityScale = e;
      }),
      (e.prototype.getMass = function () {
        return this.m_mass;
      }),
      (e.prototype.getInertia = function () {
        return (
          this.m_I +
          this.m_mass *
            D.dot(this.m_sweep.localCenter, this.m_sweep.localCenter)
        );
      }),
      (e.prototype.getMassData = function (e) {
        ((e.mass = this.m_mass),
          (e.I = this.getInertia()),
          P(e.center, this.m_sweep.localCenter));
      }),
      (e.prototype.resetMassData = function () {
        if (
          ((this.m_mass = 0),
          (this.m_invMass = 0),
          (this.m_I = 0),
          (this.m_invI = 0),
          F(this.m_sweep.localCenter),
          this.isStatic() || this.isKinematic())
        )
          (P(this.m_sweep.c0, this.m_xf.p),
            P(this.m_sweep.c, this.m_xf.p),
            (this.m_sweep.a0 = this.m_sweep.a));
        else {
          F(ut);
          for (var e = this.m_fixtureList; e; e = e.m_next)
            if (e.m_density != 0) {
              var t = { mass: 0, center: N(0, 0), I: 0 };
              (e.getMassData(t),
                (this.m_mass += t.mass),
                xe(ut, t.mass, t.center),
                (this.m_I += t.I));
            }
          (this.m_mass > 0
            ? ((this.m_invMass = 1 / this.m_mass), L(ut, this.m_invMass, ut))
            : ((this.m_mass = 1), (this.m_invMass = 1)),
            this.m_I > 0 && this.m_fixedRotationFlag == 0
              ? ((this.m_I -= this.m_mass * B(ut, ut)),
                (this.m_invI = 1 / this.m_I))
              : ((this.m_I = 0), (this.m_invI = 0)),
            P(lt, this.m_sweep.c),
            this.m_sweep.setLocalCenter(ut, this.m_xf),
            I(dt, this.m_sweep.c, lt),
            De(ft, this.m_angularVelocity, dt),
            _e(this.m_linearVelocity, ft));
        }
      }),
      (e.prototype.setMassData = function (e) {
        this.isWorldLocked() != 1 &&
          this.m_type == ct &&
          ((this.m_invMass = 0),
          (this.m_I = 0),
          (this.m_invI = 0),
          (this.m_mass = e.mass),
          this.m_mass <= 0 && (this.m_mass = 1),
          (this.m_invMass = 1 / this.m_mass),
          e.I > 0 &&
            this.m_fixedRotationFlag == 0 &&
            ((this.m_I = e.I - this.m_mass * B(e.center, e.center)),
            (this.m_invI = 1 / this.m_I)),
          P(lt, this.m_sweep.c),
          this.m_sweep.setLocalCenter(e.center, this.m_xf),
          I(dt, this.m_sweep.c, lt),
          De(ft, this.m_angularVelocity, dt),
          _e(this.m_linearVelocity, ft));
      }),
      (e.prototype.applyForce = function (e, t, n) {
        (n === void 0 && (n = !0),
          this.m_type == ct &&
            (n && this.m_awakeFlag == 0 && this.setAwake(!0),
            this.m_awakeFlag &&
              (this.m_force.add(e),
              (this.m_torque += D.crossVec2Vec2(
                D.sub(t, this.m_sweep.c),
                e,
              )))));
      }),
      (e.prototype.applyForceToCenter = function (e, t) {
        (t === void 0 && (t = !0),
          this.m_type == ct &&
            (t && this.m_awakeFlag == 0 && this.setAwake(!0),
            this.m_awakeFlag && this.m_force.add(e)));
      }),
      (e.prototype.applyTorque = function (e, t) {
        (t === void 0 && (t = !0),
          this.m_type == ct &&
            (t && this.m_awakeFlag == 0 && this.setAwake(!0),
            this.m_awakeFlag && (this.m_torque += e)));
      }),
      (e.prototype.applyLinearImpulse = function (e, t, n) {
        (n === void 0 && (n = !0),
          this.m_type == ct &&
            (n && this.m_awakeFlag == 0 && this.setAwake(!0),
            this.m_awakeFlag &&
              (this.m_linearVelocity.addMul(this.m_invMass, e),
              (this.m_angularVelocity +=
                this.m_invI * D.crossVec2Vec2(D.sub(t, this.m_sweep.c), e)))));
      }),
      (e.prototype.applyAngularImpulse = function (e, t) {
        (t === void 0 && (t = !0),
          this.m_type == ct &&
            (t && this.m_awakeFlag == 0 && this.setAwake(!0),
            this.m_awakeFlag && (this.m_angularVelocity += this.m_invI * e)));
      }),
      (e.prototype.shouldCollide = function (e) {
        if (this.m_type != ct && e.m_type != ct) return !1;
        for (var t = this.m_jointList; t; t = t.next)
          if (t.other == e && t.joint.m_collideConnected == 0) return !1;
        return !0;
      }),
      (e.prototype._addFixture = function (e) {
        if (this.isWorldLocked() == 1) return null;
        if (this.m_activeFlag) {
          var t = this.m_world.m_broadPhase;
          e.createProxies(t, this.m_xf);
        }
        return (
          (e.m_next = this.m_fixtureList),
          (this.m_fixtureList = e),
          e.m_density > 0 && this.resetMassData(),
          (this.m_world.m_newFixture = !0),
          e
        );
      }),
      (e.prototype.createFixture = function (e, t) {
        if (this.isWorldLocked() == 1) return null;
        var n = new at(this, e, t);
        return (this._addFixture(n), n);
      }),
      (e.prototype.destroyFixture = function (e) {
        if (this.isWorldLocked() != 1) {
          if (this.m_fixtureList === e) this.m_fixtureList = e.m_next;
          else
            for (var t = this.m_fixtureList; t != null;) {
              if (t.m_next === e) {
                t.m_next = e.m_next;
                break;
              }
              t = t.m_next;
            }
          for (var n = this.m_contactList; n;) {
            var r = n.contact;
            n = n.next;
            var i = r.getFixtureA(),
              a = r.getFixtureB();
            (e == i || e == a) && this.m_world.destroyContact(r);
          }
          if (this.m_activeFlag) {
            var o = this.m_world.m_broadPhase;
            e.destroyProxies(o);
          }
          ((e.m_body = null),
            (e.m_next = null),
            this.m_world.publish(`remove-fixture`, e),
            this.resetMassData());
        }
      }),
      (e.prototype.getWorldPoint = function (e) {
        return qe.mulVec2(this.m_xf, e);
      }),
      (e.prototype.getWorldVector = function (e) {
        return H.mulVec2(this.m_xf.q, e);
      }),
      (e.prototype.getLocalPoint = function (e) {
        return qe.mulTVec2(this.m_xf, e);
      }),
      (e.prototype.getLocalVector = function (e) {
        return H.mulTVec2(this.m_xf.q, e);
      }),
      (e.STATIC = `static`),
      (e.KINEMATIC = `kinematic`),
      (e.DYNAMIC = `dynamic`),
      e
    );
  })(),
  ht = (function () {
    function e() {
      ((this.other = null),
        (this.joint = null),
        (this.prev = null),
        (this.next = null));
    }
    return e;
  })(),
  gt = (function () {
    function e(e, t, n) {
      ((this.m_type = `unknown-joint`),
        (this.m_prev = null),
        (this.m_next = null),
        (this.m_edgeA = new ht()),
        (this.m_edgeB = new ht()),
        (this.m_islandFlag = !1),
        (this.style = {}),
        (this.appData = {}),
        (t = `bodyA` in e ? e.bodyA : t),
        (n = `bodyB` in e ? e.bodyB : n),
        (this.m_bodyA = t),
        (this.m_bodyB = n),
        (this.m_collideConnected = !!e.collideConnected),
        (this.m_userData = e.userData),
        typeof e.style == `object` &&
          e.style !== null &&
          (this.style = e.style));
    }
    return (
      (e.prototype.isActive = function () {
        return this.m_bodyA.isActive() && this.m_bodyB.isActive();
      }),
      (e.prototype.getType = function () {
        return this.m_type;
      }),
      (e.prototype.getBodyA = function () {
        return this.m_bodyA;
      }),
      (e.prototype.getBodyB = function () {
        return this.m_bodyB;
      }),
      (e.prototype.getNext = function () {
        return this.m_next;
      }),
      (e.prototype.getUserData = function () {
        return this.m_userData;
      }),
      (e.prototype.setUserData = function (e) {
        this.m_userData = e;
      }),
      (e.prototype.getCollideConnected = function () {
        return this.m_collideConnected;
      }),
      (e.prototype.shiftOrigin = function (e) {}),
      (e.prototype._resetAnchors = function (e) {
        return this._reset(e);
      }),
      e
    );
  })(),
  W = {
    gjkCalls: 0,
    gjkIters: 0,
    gjkMaxIters: 0,
    toiTime: 0,
    toiMaxTime: 0,
    toiCalls: 0,
    toiIters: 0,
    toiMaxIters: 0,
    toiRootIters: 0,
    toiMaxRootIters: 0,
    toString: function (e) {
      e =
        typeof e == `string`
          ? e
          : `
`;
      var t = ``;
      for (var n in this)
        typeof this[n] != `function` &&
          typeof this[n] != `object` &&
          (t += n + `: ` + this[n] + e);
      return t;
    },
  },
  _t = {
    now: function () {
      return Date.now();
    },
    diff: function (e) {
      return Date.now() - e;
    },
  },
  vt = Math.max,
  yt = N(0, 0),
  bt = N(0, 0),
  xt = N(0, 0),
  St = N(0, 0),
  Ct = N(0, 0),
  wt = N(0, 0),
  Tt = N(0, 0);
((W.gjkCalls = 0), (W.gjkIters = 0), (W.gjkMaxIters = 0));
var Et = (function () {
    function e() {
      ((this.proxyA = new At()),
        (this.proxyB = new At()),
        (this.transformA = qe.identity()),
        (this.transformB = qe.identity()),
        (this.useRadii = !1));
    }
    return (
      (e.prototype.recycle = function () {
        (this.proxyA.recycle(),
          this.proxyB.recycle(),
          this.transformA.setIdentity(),
          this.transformB.setIdentity(),
          (this.useRadii = !1));
      }),
      e
    );
  })(),
  Dt = (function () {
    function e() {
      ((this.pointA = N(0, 0)),
        (this.pointB = N(0, 0)),
        (this.distance = 0),
        (this.iterations = 0));
    }
    return (
      (e.prototype.recycle = function () {
        (F(this.pointA),
          F(this.pointB),
          (this.distance = 0),
          (this.iterations = 0));
      }),
      e
    );
  })(),
  Ot = (function () {
    function e() {
      ((this.metric = 0),
        (this.indexA = []),
        (this.indexB = []),
        (this.count = 0));
    }
    return (
      (e.prototype.recycle = function () {
        ((this.metric = 0),
          (this.indexA.length = 0),
          (this.indexB.length = 0),
          (this.count = 0));
      }),
      e
    );
  })(),
  kt = function (e, t, n) {
    ++W.gjkCalls;
    var r = n.proxyA,
      i = n.proxyB,
      a = n.transformA,
      o = n.transformB;
    (Pt.recycle(), Pt.readCache(t, r, a, i, o));
    for (
      var s = Pt.m_v, c = M.maxDistanceIterations, l = [], u = [], d = 0, f = 0;
      f < c;
    ) {
      d = Pt.m_count;
      for (var p = 0; p < d; ++p) ((l[p] = s[p].indexA), (u[p] = s[p].indexB));
      if ((Pt.solve(), Pt.m_count === 3)) break;
      var m = Pt.getSearchDirection();
      if (Oe(m) < v * v) break;
      var h = s[Pt.m_count];
      ((h.indexA = r.getSupport(Ne(yt, a.q, L(yt, -1, m)))),
        V(h.wA, a, r.getVertex(h.indexA)),
        (h.indexB = i.getSupport(Ne(yt, o.q, m))),
        V(h.wB, o, i.getVertex(h.indexB)),
        I(h.w, h.wB, h.wA),
        ++f,
        ++W.gjkIters);
      for (var g = !1, p = 0; p < d; ++p)
        if (h.indexA === l[p] && h.indexB === u[p]) {
          g = !0;
          break;
        }
      if (g) break;
      ++Pt.m_count;
    }
    if (
      ((W.gjkMaxIters = vt(W.gjkMaxIters, f)),
      Pt.getWitnessPoints(e.pointA, e.pointB),
      (e.distance = ke(e.pointA, e.pointB)),
      (e.iterations = f),
      Pt.writeCache(t),
      n.useRadii)
    ) {
      var _ = r.m_radius,
        y = i.m_radius;
      if (e.distance > _ + y && e.distance > v)
        ((e.distance -= _ + y),
          I(bt, e.pointB, e.pointA),
          Te(bt),
          xe(e.pointA, _, bt),
          Se(e.pointB, y, bt));
      else {
        var b = I(yt, e.pointA, e.pointB);
        (P(e.pointA, b), P(e.pointB, b), (e.distance = 0));
      }
    }
  },
  At = (function () {
    function e() {
      ((this.m_vertices = []), (this.m_count = 0), (this.m_radius = 0));
    }
    return (
      (e.prototype.recycle = function () {
        ((this.m_vertices.length = 0), (this.m_count = 0), (this.m_radius = 0));
      }),
      (e.prototype.getVertexCount = function () {
        return this.m_count;
      }),
      (e.prototype.getVertex = function (e) {
        return this.m_vertices[e];
      }),
      (e.prototype.getSupport = function (e) {
        for (var t = -1, n = -1 / 0, r = 0; r < this.m_count; ++r) {
          var i = B(this.m_vertices[r], e);
          i > n && ((t = r), (n = i));
        }
        return t;
      }),
      (e.prototype.getSupportVertex = function (e) {
        return this.m_vertices[this.getSupport(e)];
      }),
      (e.prototype.set = function (e, t) {
        e.computeDistanceProxy(this, t);
      }),
      (e.prototype.setVertices = function (e, t, n) {
        ((this.m_vertices = e), (this.m_count = t), (this.m_radius = n));
      }),
      e
    );
  })(),
  jt = (function () {
    function e() {
      ((this.wA = N(0, 0)),
        (this.indexA = 0),
        (this.wB = N(0, 0)),
        (this.indexB = 0),
        (this.w = N(0, 0)),
        (this.a = 0));
    }
    return (
      (e.prototype.recycle = function () {
        ((this.indexA = 0),
          (this.indexB = 0),
          F(this.wA),
          F(this.wB),
          F(this.w),
          (this.a = 0));
      }),
      (e.prototype.set = function (e) {
        ((this.indexA = e.indexA),
          (this.indexB = e.indexB),
          P(this.wA, e.wA),
          P(this.wB, e.wB),
          P(this.w, e.w),
          (this.a = e.a));
      }),
      e
    );
  })(),
  Mt = N(0, 0),
  Nt = N(0, 0),
  Pt = new ((function () {
    function e() {
      ((this.m_v1 = new jt()),
        (this.m_v2 = new jt()),
        (this.m_v3 = new jt()),
        (this.m_v = [this.m_v1, this.m_v2, this.m_v3]));
    }
    return (
      (e.prototype.recycle = function () {
        (this.m_v1.recycle(),
          this.m_v2.recycle(),
          this.m_v3.recycle(),
          (this.m_count = 0));
      }),
      (e.prototype.toString = function () {
        return this.m_count === 3
          ? [
              `+` + this.m_count,
              this.m_v1.a,
              this.m_v1.wA.x,
              this.m_v1.wA.y,
              this.m_v1.wB.x,
              this.m_v1.wB.y,
              this.m_v2.a,
              this.m_v2.wA.x,
              this.m_v2.wA.y,
              this.m_v2.wB.x,
              this.m_v2.wB.y,
              this.m_v3.a,
              this.m_v3.wA.x,
              this.m_v3.wA.y,
              this.m_v3.wB.x,
              this.m_v3.wB.y,
            ].toString()
          : this.m_count === 2
            ? [
                `+` + this.m_count,
                this.m_v1.a,
                this.m_v1.wA.x,
                this.m_v1.wA.y,
                this.m_v1.wB.x,
                this.m_v1.wB.y,
                this.m_v2.a,
                this.m_v2.wA.x,
                this.m_v2.wA.y,
                this.m_v2.wB.x,
                this.m_v2.wB.y,
              ].toString()
            : this.m_count === 1
              ? [
                  `+` + this.m_count,
                  this.m_v1.a,
                  this.m_v1.wA.x,
                  this.m_v1.wA.y,
                  this.m_v1.wB.x,
                  this.m_v1.wB.y,
                ].toString()
              : `+` + this.m_count;
      }),
      (e.prototype.readCache = function (e, t, n, r, i) {
        this.m_count = e.count;
        for (var a = 0; a < this.m_count; ++a) {
          var o = this.m_v[a];
          ((o.indexA = e.indexA[a]), (o.indexB = e.indexB[a]));
          var s = t.getVertex(o.indexA),
            c = r.getVertex(o.indexB);
          (V(o.wA, n, s), V(o.wB, i, c), I(o.w, o.wB, o.wA), (o.a = 0));
        }
        if (this.m_count > 1) {
          var l = e.metric,
            u = this.getMetric();
          (u < 0.5 * l || 2 * l < u || u < v) && (this.m_count = 0);
        }
        if (this.m_count === 0) {
          var o = this.m_v[0];
          ((o.indexA = 0), (o.indexB = 0));
          var s = t.getVertex(0),
            c = r.getVertex(0);
          (V(o.wA, n, s),
            V(o.wB, i, c),
            I(o.w, o.wB, o.wA),
            (o.a = 1),
            (this.m_count = 1));
        }
      }),
      (e.prototype.writeCache = function (e) {
        ((e.metric = this.getMetric()), (e.count = this.m_count));
        for (var t = 0; t < this.m_count; ++t)
          ((e.indexA[t] = this.m_v[t].indexA),
            (e.indexB[t] = this.m_v[t].indexB));
      }),
      (e.prototype.getSearchDirection = function () {
        var e = this.m_v1,
          t = this.m_v2;
        switch (this.m_count) {
          case 1:
            return he(Mt, -e.w.x, -e.w.y);
          case 2:
            return (
              I(xt, t.w, e.w),
              -z(xt, e.w) > 0 ? he(Mt, -xt.y, xt.x) : he(Mt, xt.y, -xt.x)
            );
          default:
            return F(Mt);
        }
      }),
      (e.prototype.getClosestPoint = function () {
        var e = this.m_v1,
          t = this.m_v2;
        switch (this.m_count) {
          case 0:
            return F(Nt);
          case 1:
            return P(Nt, e.w);
          case 2:
            return R(Nt, e.a, e.w, t.a, t.w);
          default:
            return F(Nt);
        }
      }),
      (e.prototype.getWitnessPoints = function (e, t) {
        var n = this.m_v1,
          r = this.m_v2,
          i = this.m_v3;
        switch (this.m_count) {
          case 0:
            break;
          case 1:
            (P(e, n.wA), P(t, n.wB));
            break;
          case 2:
            (R(e, n.a, n.wA, r.a, r.wA), R(t, n.a, n.wB, r.a, r.wB));
            break;
          case 3:
            (Ce(e, n.a, n.wA, r.a, r.wA, i.a, i.wA), P(t, e));
        }
      }),
      (e.prototype.getMetric = function () {
        switch (this.m_count) {
          case 0:
          case 1:
            return 0;
          case 2:
            return ke(this.m_v1.w, this.m_v2.w);
          case 3:
            return z(
              I(wt, this.m_v2.w, this.m_v1.w),
              I(Tt, this.m_v3.w, this.m_v1.w),
            );
          default:
            return 0;
        }
      }),
      (e.prototype.solve = function () {
        switch (this.m_count) {
          case 1:
            break;
          case 2:
            this.solve2();
            break;
          case 3:
            this.solve3();
        }
      }),
      (e.prototype.solve2 = function () {
        var e = this.m_v1.w,
          t = this.m_v2.w;
        I(xt, t, e);
        var n = -B(e, xt);
        if (n <= 0) ((this.m_v1.a = 1), (this.m_count = 1));
        else {
          var r = B(t, xt);
          if (r <= 0)
            ((this.m_v2.a = 1), (this.m_count = 1), this.m_v1.set(this.m_v2));
          else {
            var i = 1 / (r + n);
            ((this.m_v1.a = r * i), (this.m_v2.a = n * i), (this.m_count = 2));
          }
        }
      }),
      (e.prototype.solve3 = function () {
        var e = this.m_v1.w,
          t = this.m_v2.w,
          n = this.m_v3.w;
        I(xt, t, e);
        var r = B(e, xt),
          i = B(t, xt),
          a = -r;
        I(St, n, e);
        var o = B(e, St),
          s = B(n, St),
          c = -o;
        I(Ct, n, t);
        var l = B(t, Ct),
          u = B(n, Ct),
          d = -l,
          f = z(xt, St),
          p = f * z(t, n),
          m = f * z(n, e),
          h = f * z(e, t);
        if (a <= 0 && c <= 0) ((this.m_v1.a = 1), (this.m_count = 1));
        else if (i > 0 && a > 0 && h <= 0) {
          var g = 1 / (i + a);
          ((this.m_v1.a = i * g), (this.m_v2.a = a * g), (this.m_count = 2));
        } else if (s > 0 && c > 0 && m <= 0) {
          var _ = 1 / (s + c);
          ((this.m_v1.a = s * _),
            (this.m_v3.a = c * _),
            (this.m_count = 2),
            this.m_v2.set(this.m_v3));
        } else if (i <= 0 && d <= 0)
          ((this.m_v2.a = 1), (this.m_count = 1), this.m_v1.set(this.m_v2));
        else if (s <= 0 && u <= 0)
          ((this.m_v3.a = 1), (this.m_count = 1), this.m_v1.set(this.m_v3));
        else if (u > 0 && d > 0 && p <= 0) {
          var v = 1 / (u + d);
          ((this.m_v2.a = u * v),
            (this.m_v3.a = d * v),
            (this.m_count = 2),
            this.m_v1.set(this.m_v3));
        } else {
          var y = 1 / (p + m + h);
          ((this.m_v1.a = p * y),
            (this.m_v2.a = m * y),
            (this.m_v3.a = h * y),
            (this.m_count = 3));
        }
      }),
      e
    );
  })())(),
  Ft = new Et(),
  It = new Ot(),
  Lt = new Dt(),
  Rt = function (e, t, n, r, i, a) {
    return (
      Ft.recycle(),
      Ft.proxyA.set(e, t),
      Ft.proxyB.set(n, r),
      Ie(Ft.transformA, i),
      Ie(Ft.transformB, a),
      (Ft.useRadii = !0),
      Lt.recycle(),
      It.recycle(),
      kt(Lt, It, Ft),
      Lt.distance < 10 * v
    );
  };
((kt.testOverlap = Rt),
  (kt.Input = Et),
  (kt.Output = Dt),
  (kt.Proxy = At),
  (kt.Cache = Ot),
  (function () {
    function e() {
      ((this.proxyA = new At()),
        (this.proxyB = new At()),
        (this.transformA = qe.identity()),
        (this.transformB = qe.identity()),
        (this.translationB = D.zero()));
    }
    return (
      (e.prototype.recycle = function () {
        (this.proxyA.recycle(),
          this.proxyB.recycle(),
          this.transformA.setIdentity(),
          this.transformB.setIdentity(),
          F(this.translationB));
      }),
      e
    );
  })());
var zt = Math.abs,
  Bt = Math.max,
  Vt = (function () {
    function e() {
      ((this.proxyA = new At()),
        (this.proxyB = new At()),
        (this.sweepA = new Ke()),
        (this.sweepB = new Ke()));
    }
    return (
      (e.prototype.recycle = function () {
        (this.proxyA.recycle(),
          this.proxyB.recycle(),
          this.sweepA.recycle(),
          this.sweepB.recycle(),
          (this.tMax = -1));
      }),
      e
    );
  })(),
  Ht;
(function (e) {
  ((e[(e.e_unset = -1)] = `e_unset`),
    (e[(e.e_unknown = 0)] = `e_unknown`),
    (e[(e.e_failed = 1)] = `e_failed`),
    (e[(e.e_overlapped = 2)] = `e_overlapped`),
    (e[(e.e_touching = 3)] = `e_touching`),
    (e[(e.e_separated = 4)] = `e_separated`));
})((Ht ||= {}));
var Ut = (function () {
  function e() {
    ((this.state = Ht.e_unset), (this.t = -1));
  }
  return (
    (e.prototype.recycle = function () {
      ((this.state = Ht.e_unset), (this.t = -1));
    }),
    e
  );
})();
((W.toiTime = 0),
  (W.toiMaxTime = 0),
  (W.toiCalls = 0),
  (W.toiIters = 0),
  (W.toiMaxIters = 0),
  (W.toiRootIters = 0),
  (W.toiMaxRootIters = 0));
var Wt = new Et(),
  Gt = new Dt(),
  Kt = new Ot(),
  qt = Fe(0, 0, 0),
  Jt = Fe(0, 0, 0),
  Yt = N(0, 0),
  Xt = N(0, 0),
  Zt = N(0, 0),
  Qt = N(0, 0),
  $t = N(0, 0),
  en = N(0, 0),
  tn = N(0, 0),
  nn = N(0, 0),
  rn = function (e, t) {
    var n = _t.now();
    (++W.toiCalls, (e.state = Ht.e_unknown), (e.t = t.tMax));
    var r = t.proxyA,
      i = t.proxyB,
      a = t.sweepA,
      o = t.sweepB;
    (a.normalize(), o.normalize());
    var s = t.tMax,
      c = r.m_radius + i.m_radius,
      l = Bt(M.linearSlop, c - 3 * M.linearSlop),
      u = 0.25 * M.linearSlop,
      d = 0,
      f = M.maxTOIIterations,
      p = 0;
    for (
      Kt.recycle(),
        Wt.proxyA.setVertices(r.m_vertices, r.m_count, r.m_radius),
        Wt.proxyB.setVertices(i.m_vertices, i.m_count, i.m_radius),
        Wt.useRadii = !1;
      ;
    ) {
      if (
        (a.getTransform(qt, d),
        o.getTransform(Jt, d),
        Ie(Wt.transformA, qt),
        Ie(Wt.transformB, Jt),
        kt(Gt, Kt, Wt),
        Gt.distance <= 0)
      ) {
        ((e.state = Ht.e_overlapped), (e.t = 0));
        break;
      }
      if (Gt.distance < l + u) {
        ((e.state = Ht.e_touching), (e.t = d));
        break;
      }
      on.initialize(Kt, r, a, i, o, d);
      for (var m = !1, h = s, g = 0; ;) {
        var _ = on.findMinSeparation(h);
        if (_ > l + u) {
          ((e.state = Ht.e_separated), (e.t = s), (m = !0));
          break;
        }
        if (_ > l - u) {
          d = h;
          break;
        }
        var v = on.evaluate(d);
        if (v < l - u) {
          ((e.state = Ht.e_failed), (e.t = d), (m = !0));
          break;
        }
        if (v <= l + u) {
          ((e.state = Ht.e_touching), (e.t = d), (m = !0));
          break;
        }
        for (var y = 0, b = d, x = h; ;) {
          var S = void 0;
          ((S = y & 1 ? b + ((l - v) * (x - b)) / (_ - v) : 0.5 * (b + x)),
            ++y,
            ++W.toiRootIters);
          var C = on.evaluate(S);
          if (zt(C - l) < u) {
            h = S;
            break;
          }
          if ((C > l ? ((b = S), (v = C)) : ((x = S), (_ = C)), y === 50))
            break;
        }
        if (
          ((W.toiMaxRootIters = Bt(W.toiMaxRootIters, y)),
          ++g,
          g === M.maxPolygonVertices)
        )
          break;
      }
      if ((++p, ++W.toiIters, m)) break;
      if (p === f) {
        ((e.state = Ht.e_failed), (e.t = d));
        break;
      }
    }
    W.toiMaxIters = Bt(W.toiMaxIters, p);
    var w = _t.diff(n);
    ((W.toiMaxTime = Bt(W.toiMaxTime, w)), (W.toiTime += w), on.recycle());
  },
  an;
(function (e) {
  ((e[(e.e_unset = -1)] = `e_unset`),
    (e[(e.e_points = 1)] = `e_points`),
    (e[(e.e_faceA = 2)] = `e_faceA`),
    (e[(e.e_faceB = 3)] = `e_faceB`));
})((an ||= {}));
var on = new ((function () {
  function e() {
    ((this.m_proxyA = null),
      (this.m_proxyB = null),
      (this.m_sweepA = null),
      (this.m_sweepB = null),
      (this.m_type = an.e_unset),
      (this.m_localPoint = N(0, 0)),
      (this.m_axis = N(0, 0)),
      (this.indexA = -1),
      (this.indexB = -1));
  }
  return (
    (e.prototype.recycle = function () {
      ((this.m_proxyA = null),
        (this.m_proxyB = null),
        (this.m_sweepA = null),
        (this.m_sweepB = null),
        (this.m_type = an.e_unset),
        F(this.m_localPoint),
        F(this.m_axis),
        (this.indexA = -1),
        (this.indexB = -1));
    }),
    (e.prototype.initialize = function (e, t, n, r, i, a) {
      var o = e.count;
      if (
        ((this.m_proxyA = t),
        (this.m_proxyB = r),
        (this.m_sweepA = n),
        (this.m_sweepB = i),
        this.m_sweepA.getTransform(qt, a),
        this.m_sweepB.getTransform(Jt, a),
        o === 1)
      ) {
        this.m_type = an.e_points;
        var s = this.m_proxyA.getVertex(e.indexA[0]),
          c = this.m_proxyB.getVertex(e.indexB[0]);
        (V(Xt, qt, s), V(Zt, Jt, c), I(this.m_axis, Zt, Xt));
        var l = we(this.m_axis);
        return l;
      }
      if (e.indexA[0] === e.indexA[1]) {
        this.m_type = an.e_faceB;
        var u = r.getVertex(e.indexB[0]),
          d = r.getVertex(e.indexB[1]);
        (Ee(this.m_axis, I(Yt, d, u), 1),
          Te(this.m_axis),
          Me(Qt, Jt.q, this.m_axis),
          R(this.m_localPoint, 0.5, u, 0.5, d),
          V(Zt, Jt, this.m_localPoint));
        var f = t.getVertex(e.indexA[0]),
          l = B(qe.mulVec2(qt, f), Qt) - B(Zt, Qt);
        return (l < 0 && (ge(this.m_axis), (l = -l)), l);
      }
      this.m_type = an.e_faceA;
      var p = this.m_proxyA.getVertex(e.indexA[0]),
        m = this.m_proxyA.getVertex(e.indexA[1]);
      (Ee(this.m_axis, I(Yt, m, p), 1),
        Te(this.m_axis),
        Me(Qt, qt.q, this.m_axis),
        R(this.m_localPoint, 0.5, p, 0.5, m),
        V(Xt, qt, this.m_localPoint),
        V(Zt, Jt, this.m_proxyB.getVertex(e.indexB[0])));
      var l = B(Zt, Qt) - B(Xt, Qt);
      return (l < 0 && (ge(this.m_axis), (l = -l)), l);
    }),
    (e.prototype.compute = function (e, t) {
      switch (
        (this.m_sweepA.getTransform(qt, t),
        this.m_sweepB.getTransform(Jt, t),
        this.m_type)
      ) {
        case an.e_points:
          (e &&
            (Ne($t, qt.q, this.m_axis),
            Ne(en, Jt.q, L(Yt, -1, this.m_axis)),
            (this.indexA = this.m_proxyA.getSupport($t)),
            (this.indexB = this.m_proxyB.getSupport(en))),
            P(tn, this.m_proxyA.getVertex(this.indexA)),
            P(nn, this.m_proxyB.getVertex(this.indexB)),
            V(Xt, qt, tn),
            V(Zt, Jt, nn));
          var n = B(Zt, this.m_axis) - B(Xt, this.m_axis);
          return n;
        case an.e_faceA:
          (Me(Qt, qt.q, this.m_axis),
            V(Xt, qt, this.m_localPoint),
            e &&
              (Ne(en, Jt.q, L(Yt, -1, Qt)),
              (this.indexA = -1),
              (this.indexB = this.m_proxyB.getSupport(en))),
            P(nn, this.m_proxyB.getVertex(this.indexB)),
            V(Zt, Jt, nn));
          var n = B(Zt, Qt) - B(Xt, Qt);
          return n;
        case an.e_faceB:
          (Me(Qt, Jt.q, this.m_axis),
            V(Zt, Jt, this.m_localPoint),
            e &&
              (Ne($t, qt.q, L(Yt, -1, Qt)),
              (this.indexB = -1),
              (this.indexA = this.m_proxyA.getSupport($t))),
            P(tn, this.m_proxyA.getVertex(this.indexA)),
            V(Xt, qt, tn));
          var n = B(Xt, Qt) - B(Zt, Qt);
          return n;
        default:
          return (e && ((this.indexA = -1), (this.indexB = -1)), 0);
      }
    }),
    (e.prototype.findMinSeparation = function (e) {
      return this.compute(!0, e);
    }),
    (e.prototype.evaluate = function (e) {
      return this.compute(!1, e);
    }),
    e
  );
})())();
((rn.Input = Vt), (rn.Output = Ut));
var sn = Math.abs,
  cn = Math.sqrt,
  ln = Math.min,
  un = (function () {
    function e() {
      ((this.dt = 0),
        (this.inv_dt = 0),
        (this.velocityIterations = 0),
        (this.positionIterations = 0),
        (this.warmStarting = !1),
        (this.blockSolve = !0),
        (this.inv_dt0 = 0),
        (this.dtRatio = 1));
    }
    return (
      (e.prototype.reset = function (e) {
        (this.dt > 0 && (this.inv_dt0 = this.inv_dt),
          (this.dt = e),
          (this.inv_dt = e == 0 ? 0 : 1 / e),
          (this.dtRatio = e * this.inv_dt0));
      }),
      e
    );
  })(),
  dn = new un(),
  fn = N(0, 0),
  pn = N(0, 0),
  mn = N(0, 0),
  hn = new Vt(),
  gn = new Ut(),
  _n = new Ke(),
  vn = new Ke(),
  yn = new Ke(),
  bn = (function () {
    function e(e) {
      ((this.contact = e), (this.normals = []), (this.tangents = []));
    }
    return (
      (e.prototype.recycle = function () {
        ((this.normals.length = 0), (this.tangents.length = 0));
      }),
      Object.defineProperty(e.prototype, "normalImpulses", {
        get: function () {
          var e = this.contact,
            t = this.normals;
          t.length = 0;
          for (var n = 0; n < e.v_points.length; ++n)
            t.push(e.v_points[n].normalImpulse);
          return t;
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(e.prototype, "tangentImpulses", {
        get: function () {
          var e = this.contact,
            t = this.tangents;
          t.length = 0;
          for (var n = 0; n < e.v_points.length; ++n)
            t.push(e.v_points[n].tangentImpulse);
          return t;
        },
        enumerable: !1,
        configurable: !0,
      }),
      e
    );
  })(),
  xn = (function () {
    function e(e) {
      ((this.m_world = e),
        (this.m_stack = []),
        (this.m_bodies = []),
        (this.m_contacts = []),
        (this.m_joints = []));
    }
    return (
      (e.prototype.clear = function () {
        ((this.m_stack.length = 0),
          (this.m_bodies.length = 0),
          (this.m_contacts.length = 0),
          (this.m_joints.length = 0));
      }),
      (e.prototype.addBody = function (e) {
        this.m_bodies.push(e);
      }),
      (e.prototype.addContact = function (e) {
        this.m_contacts.push(e);
      }),
      (e.prototype.addJoint = function (e) {
        this.m_joints.push(e);
      }),
      (e.prototype.solveWorld = function (e) {
        for (var t = this.m_world, n = t.m_bodyList; n; n = n.m_next)
          n.m_islandFlag = !1;
        for (var r = t.m_contactList; r; r = r.m_next) r.m_islandFlag = !1;
        for (var i = t.m_jointList; i; i = i.m_next) i.m_islandFlag = !1;
        for (var a = this.m_stack, o = t.m_bodyList; o; o = o.m_next)
          if (
            !o.m_islandFlag &&
            o.isAwake() != 0 &&
            o.isActive() != 0 &&
            !o.isStatic()
          ) {
            for (this.clear(), a.push(o), o.m_islandFlag = !0; a.length > 0;) {
              var n = a.pop();
              if ((this.addBody(n), (n.m_awakeFlag = !0), !n.isStatic())) {
                for (var s = n.m_contactList; s; s = s.next) {
                  var c = s.contact;
                  if (
                    !c.m_islandFlag &&
                    c.isEnabled() != 0 &&
                    c.isTouching() != 0
                  ) {
                    var l = c.m_fixtureA.m_isSensor,
                      u = c.m_fixtureB.m_isSensor;
                    if (!(l || u)) {
                      (this.addContact(c), (c.m_islandFlag = !0));
                      var d = s.other;
                      d.m_islandFlag ||= (a.push(d), !0);
                    }
                  }
                }
                for (var f = n.m_jointList; f; f = f.next)
                  if (f.joint.m_islandFlag != 1) {
                    var d = f.other;
                    d.isActive() != 0 &&
                      (this.addJoint(f.joint),
                      (f.joint.m_islandFlag = !0),
                      (d.m_islandFlag ||= (a.push(d), !0)));
                  }
              }
            }
            this.solveIsland(e);
            for (var p = 0; p < this.m_bodies.length; ++p) {
              var n = this.m_bodies[p];
              n.isStatic() && (n.m_islandFlag = !1);
            }
          }
      }),
      (e.prototype.solveIsland = function (e) {
        for (
          var t = this.m_world,
            n = t.m_gravity,
            r = t.m_allowSleep,
            i = e.dt,
            a = 0;
          a < this.m_bodies.length;
          ++a
        ) {
          var o = this.m_bodies[a];
          P(fn, o.m_sweep.c);
          var s = o.m_sweep.a;
          P(pn, o.m_linearVelocity);
          var c = o.m_angularVelocity;
          (P(o.m_sweep.c0, o.m_sweep.c),
            (o.m_sweep.a0 = o.m_sweep.a),
            o.isDynamic() &&
              (xe(pn, i * o.m_gravityScale, n),
              xe(pn, i * o.m_invMass, o.m_force),
              (c += i * o.m_invI * o.m_torque),
              L(pn, 1 / (1 + i * o.m_linearDamping), pn),
              (c *= 1 / (1 + i * o.m_angularDamping))),
            P(o.c_position.c, fn),
            (o.c_position.a = s),
            P(o.c_velocity.v, pn),
            (o.c_velocity.w = c));
        }
        for (var a = 0; a < this.m_contacts.length; ++a) {
          var l = this.m_contacts[a];
          l.initConstraint(e);
        }
        for (var a = 0; a < this.m_contacts.length; ++a) {
          var l = this.m_contacts[a];
          l.initVelocityConstraint(e);
        }
        if (e.warmStarting)
          for (var a = 0; a < this.m_contacts.length; ++a) {
            var l = this.m_contacts[a];
            l.warmStartConstraint(e);
          }
        for (var a = 0; a < this.m_joints.length; ++a) {
          var u = this.m_joints[a];
          u.initVelocityConstraints(e);
        }
        for (var a = 0; a < e.velocityIterations; ++a) {
          for (var d = 0; d < this.m_joints.length; ++d) {
            var u = this.m_joints[d];
            u.solveVelocityConstraints(e);
          }
          for (var d = 0; d < this.m_contacts.length; ++d) {
            var l = this.m_contacts[d];
            l.solveVelocityConstraint(e);
          }
        }
        for (var a = 0; a < this.m_contacts.length; ++a) {
          var l = this.m_contacts[a];
          l.storeConstraintImpulses(e);
        }
        for (var a = 0; a < this.m_bodies.length; ++a) {
          var o = this.m_bodies[a];
          P(fn, o.c_position.c);
          var s = o.c_position.a;
          P(pn, o.c_velocity.v);
          var c = o.c_velocity.w;
          L(mn, i, pn);
          var f = Oe(mn);
          if (f > M.maxTranslationSquared) {
            var p = M.maxTranslation / cn(f);
            be(pn, p);
          }
          var m = i * c;
          if (m * m > M.maxRotationSquared) {
            var p = M.maxRotation / sn(m);
            c *= p;
          }
          (xe(fn, i, pn),
            (s += i * c),
            P(o.c_position.c, fn),
            (o.c_position.a = s),
            P(o.c_velocity.v, pn),
            (o.c_velocity.w = c));
        }
        for (var h = !1, a = 0; a < e.positionIterations; ++a) {
          for (var g = 0, d = 0; d < this.m_contacts.length; ++d) {
            var l = this.m_contacts[d],
              _ = l.solvePositionConstraint(e);
            g = ln(g, _);
          }
          for (
            var v = g >= -3 * M.linearSlop, y = !0, d = 0;
            d < this.m_joints.length;
            ++d
          ) {
            var u = this.m_joints[d],
              b = u.solvePositionConstraints(e);
            y &&= b;
          }
          if (v && y) {
            h = !0;
            break;
          }
        }
        for (var a = 0; a < this.m_bodies.length; ++a) {
          var o = this.m_bodies[a];
          (P(o.m_sweep.c, o.c_position.c),
            (o.m_sweep.a = o.c_position.a),
            P(o.m_linearVelocity, o.c_velocity.v),
            (o.m_angularVelocity = o.c_velocity.w),
            o.synchronizeTransform());
        }
        if ((this.postSolveIsland(), r)) {
          for (
            var x = 1 / 0,
              S = M.linearSleepToleranceSqr,
              C = M.angularSleepToleranceSqr,
              a = 0;
            a < this.m_bodies.length;
            ++a
          ) {
            var o = this.m_bodies[a];
            o.isStatic() ||
              (o.m_autoSleepFlag == 0 ||
              o.m_angularVelocity * o.m_angularVelocity > C ||
              Oe(o.m_linearVelocity) > S
                ? ((o.m_sleepTime = 0), (x = 0))
                : ((o.m_sleepTime += i), (x = ln(x, o.m_sleepTime))));
          }
          if (x >= M.timeToSleep && h)
            for (var a = 0; a < this.m_bodies.length; ++a) {
              var o = this.m_bodies[a];
              o.setAwake(!1);
            }
        }
      }),
      (e.prototype.solveWorldTOI = function (e) {
        var t = this.m_world;
        if (t.m_stepComplete) {
          for (var n = t.m_bodyList; n; n = n.m_next)
            ((n.m_islandFlag = !1), (n.m_sweep.alpha0 = 0));
          for (var r = t.m_contactList; r; r = r.m_next)
            ((r.m_toiFlag = !1),
              (r.m_islandFlag = !1),
              (r.m_toiCount = 0),
              (r.m_toi = 1));
        }
        for (;;) {
          for (var i = null, a = 1, o = t.m_contactList; o; o = o.m_next)
            if (o.isEnabled() != 0 && !(o.m_toiCount > M.maxSubSteps)) {
              var s = 1;
              if (o.m_toiFlag) s = o.m_toi;
              else {
                var c = o.getFixtureA(),
                  l = o.getFixtureB();
                if (c.isSensor() || l.isSensor()) continue;
                var u = c.getBody(),
                  d = l.getBody(),
                  f = u.isAwake() && !u.isStatic(),
                  p = d.isAwake() && !d.isStatic();
                if (f == 0 && p == 0) continue;
                var m = u.isBullet() || !u.isDynamic(),
                  h = d.isBullet() || !d.isDynamic();
                if (m == 0 && h == 0) continue;
                var g = u.m_sweep.alpha0;
                u.m_sweep.alpha0 < d.m_sweep.alpha0
                  ? ((g = d.m_sweep.alpha0), u.m_sweep.advance(g))
                  : d.m_sweep.alpha0 < u.m_sweep.alpha0 &&
                    ((g = u.m_sweep.alpha0), d.m_sweep.advance(g));
                var _ = o.getChildIndexA(),
                  y = o.getChildIndexB();
                (hn.proxyA.set(c.getShape(), _),
                  hn.proxyB.set(l.getShape(), y),
                  hn.sweepA.set(u.m_sweep),
                  hn.sweepB.set(d.m_sweep),
                  (hn.tMax = 1),
                  rn(gn, hn));
                var b = gn.t;
                ((s = gn.state == Ht.e_touching ? ln(g + (1 - g) * b, 1) : 1),
                  (o.m_toi = s),
                  (o.m_toiFlag = !0));
              }
              s < a && ((i = o), (a = s));
            }
          if (i == null || 1 - 10 * v < a) {
            t.m_stepComplete = !0;
            break;
          }
          var x = i.getFixtureA(),
            S = i.getFixtureB(),
            C = x.getBody(),
            w = S.getBody();
          if (
            (vn.set(C.m_sweep),
            yn.set(w.m_sweep),
            C.advance(a),
            w.advance(a),
            i.update(t),
            (i.m_toiFlag = !1),
            ++i.m_toiCount,
            i.isEnabled() == 0 || i.isTouching() == 0)
          )
            (i.setEnabled(!1),
              C.m_sweep.set(vn),
              w.m_sweep.set(yn),
              C.synchronizeTransform(),
              w.synchronizeTransform());
          else {
            (C.setAwake(!0),
              w.setAwake(!0),
              this.clear(),
              this.addBody(C),
              this.addBody(w),
              this.addContact(i),
              (C.m_islandFlag = !0),
              (w.m_islandFlag = !0),
              (i.m_islandFlag = !0));
            for (var T = [C, w], E = 0; E < T.length; ++E) {
              var D = T[E];
              if (D.isDynamic())
                for (var O = D.m_contactList; O; O = O.next) {
                  var k = O.contact;
                  if (!k.m_islandFlag) {
                    var A = O.other;
                    if (!A.isDynamic() || D.isBullet() || A.isBullet()) {
                      var ee = k.m_fixtureA.m_isSensor,
                        j = k.m_fixtureB.m_isSensor;
                      ee ||
                        j ||
                        (_n.set(A.m_sweep),
                        A.m_islandFlag == 0 && A.advance(a),
                        k.update(t),
                        k.isEnabled() == 0 || k.isTouching() == 0
                          ? (A.m_sweep.set(_n), A.synchronizeTransform())
                          : ((k.m_islandFlag = !0),
                            this.addContact(k),
                            A.m_islandFlag ||
                              ((A.m_islandFlag = !0),
                              A.isStatic() || A.setAwake(!0),
                              this.addBody(A))));
                    }
                  }
                }
            }
            (dn.reset((1 - a) * e.dt),
              (dn.dtRatio = 1),
              (dn.positionIterations = 20),
              (dn.velocityIterations = e.velocityIterations),
              (dn.warmStarting = !1),
              this.solveIslandTOI(dn, C, w));
            for (var E = 0; E < this.m_bodies.length; ++E) {
              var D = this.m_bodies[E];
              if (((D.m_islandFlag = !1), D.isDynamic())) {
                D.synchronizeFixtures();
                for (var O = D.m_contactList; O; O = O.next)
                  ((O.contact.m_toiFlag = !1), (O.contact.m_islandFlag = !1));
              }
            }
            if ((t.findNewContacts(), t.m_subStepping)) {
              t.m_stepComplete = !1;
              break;
            }
          }
        }
      }),
      (e.prototype.solveIslandTOI = function (e, t, n) {
        for (var r = 0; r < this.m_bodies.length; ++r) {
          var i = this.m_bodies[r];
          (P(i.c_position.c, i.m_sweep.c),
            (i.c_position.a = i.m_sweep.a),
            P(i.c_velocity.v, i.m_linearVelocity),
            (i.c_velocity.w = i.m_angularVelocity));
        }
        for (var r = 0; r < this.m_contacts.length; ++r) {
          var a = this.m_contacts[r];
          a.initConstraint(e);
        }
        for (var r = 0; r < e.positionIterations; ++r) {
          for (var o = 0, s = 0; s < this.m_contacts.length; ++s) {
            var a = this.m_contacts[s],
              c = a.solvePositionConstraintTOI(e, t, n);
            o = ln(o, c);
          }
          if (o >= -1.5 * M.linearSlop) break;
        }
        var r;
        (P(t.m_sweep.c0, t.c_position.c),
          (t.m_sweep.a0 = t.c_position.a),
          P(n.m_sweep.c0, n.c_position.c),
          (n.m_sweep.a0 = n.c_position.a));
        for (var r = 0; r < this.m_contacts.length; ++r) {
          var a = this.m_contacts[r];
          a.initVelocityConstraint(e);
        }
        for (var r = 0; r < e.velocityIterations; ++r)
          for (var s = 0; s < this.m_contacts.length; ++s) {
            var a = this.m_contacts[s];
            a.solveVelocityConstraint(e);
          }
        for (var l = e.dt, r = 0; r < this.m_bodies.length; ++r) {
          var i = this.m_bodies[r];
          P(fn, i.c_position.c);
          var u = i.c_position.a;
          P(pn, i.c_velocity.v);
          var d = i.c_velocity.w;
          L(mn, l, pn);
          var f = Oe(mn);
          if (f > M.maxTranslationSquared) {
            var p = M.maxTranslation / cn(f);
            be(pn, p);
          }
          var m = l * d;
          if (m * m > M.maxRotationSquared) {
            var p = M.maxRotation / sn(m);
            d *= p;
          }
          (xe(fn, l, pn),
            (u += l * d),
            P(i.c_position.c, fn),
            (i.c_position.a = u),
            P(i.c_velocity.v, pn),
            (i.c_velocity.w = d),
            P(i.m_sweep.c, fn),
            (i.m_sweep.a = u),
            P(i.m_linearVelocity, pn),
            (i.m_angularVelocity = d),
            i.synchronizeTransform());
        }
        this.postSolveIsland();
      }),
      (e.prototype.postSolveIsland = function () {
        for (var e = 0; e < this.m_contacts.length; ++e) {
          var t = this.m_contacts[e];
          this.m_world.postSolve(t, t.m_impulse);
        }
      }),
      e
    );
  })();
xn.TimeStep = un;
var Sn = (function () {
    function e(e, t, n, r) {
      typeof e == `object` && e
        ? ((this.ex = D.clone(e)), (this.ey = D.clone(t)))
        : typeof e == `number`
          ? ((this.ex = D.neo(e, n)), (this.ey = D.neo(t, r)))
          : ((this.ex = D.zero()), (this.ey = D.zero()));
    }
    return (
      (e.prototype.toString = function () {
        return JSON.stringify(this);
      }),
      (e.isValid = function (e) {
        return e != null && D.isValid(e.ex) && D.isValid(e.ey);
      }),
      (e.assert = function (e) {}),
      (e.prototype.set = function (e, t, n, r) {
        typeof e == `number` &&
        typeof t == `number` &&
        typeof n == `number` &&
        typeof r == `number`
          ? (this.ex.setNum(e, n), this.ey.setNum(t, r))
          : typeof e == `object` && typeof t == `object`
            ? (this.ex.setVec2(e), this.ey.setVec2(t))
            : typeof e == `object` &&
              (this.ex.setVec2(e.ex), this.ey.setVec2(e.ey));
      }),
      (e.prototype.setIdentity = function () {
        ((this.ex.x = 1), (this.ey.x = 0), (this.ex.y = 0), (this.ey.y = 1));
      }),
      (e.prototype.setZero = function () {
        ((this.ex.x = 0), (this.ey.x = 0), (this.ex.y = 0), (this.ey.y = 0));
      }),
      (e.prototype.getInverse = function () {
        var t = this.ex.x,
          n = this.ey.x,
          r = this.ex.y,
          i = this.ey.y,
          a = t * i - n * r;
        a !== 0 && (a = 1 / a);
        var o = new e();
        return (
          (o.ex.x = a * i),
          (o.ey.x = -a * n),
          (o.ex.y = -a * r),
          (o.ey.y = a * t),
          o
        );
      }),
      (e.prototype.solve = function (e) {
        var t = this.ex.x,
          n = this.ey.x,
          r = this.ex.y,
          i = this.ey.y,
          a = t * i - n * r;
        a !== 0 && (a = 1 / a);
        var o = D.zero();
        return (
          (o.x = a * (i * e.x - n * e.y)),
          (o.y = a * (t * e.y - r * e.x)),
          o
        );
      }),
      (e.mul = function (t, n) {
        if (n && `x` in n && `y` in n) {
          var r = t.ex.x * n.x + t.ey.x * n.y,
            i = t.ex.y * n.x + t.ey.y * n.y;
          return D.neo(r, i);
        }
        if (n && `ex` in n && `ey` in n)
          return new e(
            t.ex.x * n.ex.x + t.ey.x * n.ex.y,
            t.ex.x * n.ey.x + t.ey.x * n.ey.y,
            t.ex.y * n.ex.x + t.ey.y * n.ex.y,
            t.ex.y * n.ey.x + t.ey.y * n.ey.y,
          );
      }),
      (e.mulVec2 = function (e, t) {
        var n = e.ex.x * t.x + e.ey.x * t.y,
          r = e.ex.y * t.x + e.ey.y * t.y;
        return D.neo(n, r);
      }),
      (e.mulMat22 = function (t, n) {
        return new e(
          t.ex.x * n.ex.x + t.ey.x * n.ex.y,
          t.ex.x * n.ey.x + t.ey.x * n.ey.y,
          t.ex.y * n.ex.x + t.ey.y * n.ex.y,
          t.ex.y * n.ey.x + t.ey.y * n.ey.y,
        );
      }),
      (e.mulT = function (t, n) {
        if (n && `x` in n && `y` in n)
          return D.neo(D.dot(n, t.ex), D.dot(n, t.ey));
        if (n && `ex` in n && `ey` in n)
          return new e(
            D.neo(D.dot(t.ex, n.ex), D.dot(t.ey, n.ex)),
            D.neo(D.dot(t.ex, n.ey), D.dot(t.ey, n.ey)),
          );
      }),
      (e.mulTVec2 = function (e, t) {
        return D.neo(D.dot(t, e.ex), D.dot(t, e.ey));
      }),
      (e.mulTMat22 = function (t, n) {
        return new e(
          D.neo(D.dot(t.ex, n.ex), D.dot(t.ey, n.ex)),
          D.neo(D.dot(t.ex, n.ey), D.dot(t.ey, n.ey)),
        );
      }),
      (e.abs = function (t) {
        return new e(D.abs(t.ex), D.abs(t.ey));
      }),
      (e.add = function (t, n) {
        return new e(D.add(t.ex, n.ex), D.add(t.ey, n.ey));
      }),
      e
    );
  })(),
  Cn = Math.sqrt,
  wn = N(0, 0),
  Tn = N(0, 0),
  En = N(0, 0),
  Dn = N(0, 0),
  On = N(0, 0),
  kn = N(0, 0),
  An = N(0, 0),
  jn = N(0, 0),
  Mn;
(function (e) {
  ((e[(e.e_unset = -1)] = `e_unset`),
    (e[(e.e_circles = 0)] = `e_circles`),
    (e[(e.e_faceA = 1)] = `e_faceA`),
    (e[(e.e_faceB = 2)] = `e_faceB`));
})((Mn ||= {}));
var G;
(function (e) {
  ((e[(e.e_unset = -1)] = `e_unset`),
    (e[(e.e_vertex = 0)] = `e_vertex`),
    (e[(e.e_face = 1)] = `e_face`));
})((G ||= {}));
var Nn;
(function (e) {
  ((e[(e.nullState = 0)] = `nullState`),
    (e[(e.addState = 1)] = `addState`),
    (e[(e.persistState = 2)] = `persistState`),
    (e[(e.removeState = 3)] = `removeState`));
})((Nn ||= {}));
var Pn = (function () {
    function e() {
      ((this.v = N(0, 0)), (this.id = new Ln()));
    }
    return (
      (e.prototype.set = function (e) {
        (P(this.v, e.v), this.id.set(e.id));
      }),
      (e.prototype.recycle = function () {
        (F(this.v), this.id.recycle());
      }),
      e
    );
  })(),
  Fn = (function () {
    function e() {
      ((this.localNormal = N(0, 0)),
        (this.localPoint = N(0, 0)),
        (this.points = [new In(), new In()]),
        (this.pointCount = 0));
    }
    return (
      (e.prototype.set = function (e) {
        ((this.type = e.type),
          P(this.localNormal, e.localNormal),
          P(this.localPoint, e.localPoint),
          (this.pointCount = e.pointCount),
          this.points[0].set(e.points[0]),
          this.points[1].set(e.points[1]));
      }),
      (e.prototype.recycle = function () {
        ((this.type = Mn.e_unset),
          F(this.localNormal),
          F(this.localPoint),
          (this.pointCount = 0),
          this.points[0].recycle(),
          this.points[1].recycle());
      }),
      (e.prototype.getWorldManifold = function (e, t, n, r, i) {
        if (this.pointCount == 0) return e;
        ((e ||= new Rn()), (e.pointCount = this.pointCount));
        var a = e.normal,
          o = e.points,
          s = e.separations;
        switch (this.type) {
          case Mn.e_circles:
            he(a, 1, 0);
            var c = this.points[0];
            (V(wn, t, this.localPoint), V(Tn, r, c.localPoint), I(kn, Tn, wn));
            var l = Oe(kn);
            (l > v * v && L(a, 1 / Cn(l), kn),
              R(Dn, 1, wn, n, a),
              R(On, 1, Tn, -i, a),
              R(o[0], 0.5, Dn, 0.5, On),
              (s[0] = B(I(En, On, Dn), a)));
            break;
          case Mn.e_faceA:
            (Me(a, t.q, this.localNormal), V(An, t, this.localPoint));
            for (var u = 0; u < this.pointCount; ++u) {
              var c = this.points[u];
              (V(jn, r, c.localPoint),
                R(Dn, 1, jn, n - B(I(En, jn, An), a), a),
                R(On, 1, jn, -i, a),
                R(o[u], 0.5, Dn, 0.5, On),
                (s[u] = B(I(En, On, Dn), a)));
            }
            break;
          case Mn.e_faceB:
            (Me(a, r.q, this.localNormal), V(An, r, this.localPoint));
            for (var u = 0; u < this.pointCount; ++u) {
              var c = this.points[u];
              (V(jn, t, c.localPoint),
                R(On, 1, jn, i - B(I(En, jn, An), a), a),
                R(Dn, 1, jn, -n, a),
                R(o[u], 0.5, Dn, 0.5, On),
                (s[u] = B(I(En, Dn, On), a)));
            }
            ge(a);
        }
        return e;
      }),
      (e.clipSegmentToLine = Bn),
      (e.ClipVertex = Pn),
      (e.getPointStates = zn),
      (e.PointState = Nn),
      e
    );
  })(),
  In = (function () {
    function e() {
      ((this.localPoint = N(0, 0)),
        (this.normalImpulse = 0),
        (this.tangentImpulse = 0),
        (this.id = new Ln()));
    }
    return (
      (e.prototype.set = function (e) {
        (P(this.localPoint, e.localPoint),
          (this.normalImpulse = e.normalImpulse),
          (this.tangentImpulse = e.tangentImpulse),
          this.id.set(e.id));
      }),
      (e.prototype.recycle = function () {
        (F(this.localPoint),
          (this.normalImpulse = 0),
          (this.tangentImpulse = 0),
          this.id.recycle());
      }),
      e
    );
  })(),
  Ln = (function () {
    function e() {
      ((this.key = -1),
        (this.indexA = -1),
        (this.indexB = -1),
        (this.typeA = G.e_unset),
        (this.typeB = G.e_unset));
    }
    return (
      (e.prototype.setFeatures = function (e, t, n, r) {
        ((this.indexA = e),
          (this.indexB = n),
          (this.typeA = t),
          (this.typeB = r),
          (this.key =
            this.indexA + this.indexB * 4 + this.typeA * 16 + this.typeB * 64));
      }),
      (e.prototype.set = function (e) {
        ((this.indexA = e.indexA),
          (this.indexB = e.indexB),
          (this.typeA = e.typeA),
          (this.typeB = e.typeB),
          (this.key =
            this.indexA + this.indexB * 4 + this.typeA * 16 + this.typeB * 64));
      }),
      (e.prototype.swapFeatures = function () {
        var e = this.indexA,
          t = this.indexB,
          n = this.typeA,
          r = this.typeB;
        ((this.indexA = t),
          (this.indexB = e),
          (this.typeA = r),
          (this.typeB = n),
          (this.key =
            this.indexA + this.indexB * 4 + this.typeA * 16 + this.typeB * 64));
      }),
      (e.prototype.recycle = function () {
        ((this.indexA = 0),
          (this.indexB = 0),
          (this.typeA = G.e_unset),
          (this.typeB = G.e_unset),
          (this.key = -1));
      }),
      e
    );
  })(),
  Rn = (function () {
    function e() {
      ((this.normal = N(0, 0)),
        (this.points = [N(0, 0), N(0, 0)]),
        (this.separations = [0, 0]),
        (this.pointCount = 0));
    }
    return (
      (e.prototype.recycle = function () {
        (F(this.normal),
          F(this.points[0]),
          F(this.points[1]),
          (this.separations[0] = 0),
          (this.separations[1] = 0),
          (this.pointCount = 0));
      }),
      e
    );
  })();
function zn(e, t, n, r) {
  for (var i = 0; i < n.pointCount; ++i) {
    var a = n.points[i].id;
    e[i] = Nn.removeState;
    for (var o = 0; o < r.pointCount; ++o)
      if (r.points[o].id.key === a.key) {
        e[i] = Nn.persistState;
        break;
      }
  }
  for (var i = 0; i < r.pointCount; ++i) {
    var a = r.points[i].id;
    t[i] = Nn.addState;
    for (var o = 0; o < n.pointCount; ++o)
      if (n.points[o].id.key === a.key) {
        t[i] = Nn.persistState;
        break;
      }
  }
}
function Bn(e, t, n, r, i) {
  var a = 0,
    o = B(n, t[0].v) - r,
    s = B(n, t[1].v) - r;
  if ((o <= 0 && e[a++].set(t[0]), s <= 0 && e[a++].set(t[1]), o * s < 0)) {
    var c = o / (o - s);
    (R(e[a].v, 1 - c, t[0].v, c, t[1].v),
      e[a].id.setFeatures(i, G.e_vertex, t[0].id.indexB, G.e_face),
      ++a);
  }
  return a;
}
var Vn = Math.sqrt,
  Hn = Math.max,
  Un = Math.min,
  Wn = new te({
    create: function () {
      return new Cr();
    },
    release: function (e) {
      e.recycle();
    },
  }),
  Gn = new Fn(),
  Kn = new Rn(),
  qn = (function () {
    function e(e) {
      ((this.prev = null),
        (this.next = null),
        (this.other = null),
        (this.contact = e));
    }
    return (
      (e.prototype.recycle = function () {
        ((this.prev = null), (this.next = null), (this.other = null));
      }),
      e
    );
  })();
function Jn(e, t) {
  return Vn(e * t);
}
function Yn(e, t) {
  return e > t ? e : t;
}
var Xn = [],
  Zn = (function () {
    function e() {
      ((this.rA = N(0, 0)),
        (this.rB = N(0, 0)),
        (this.normalImpulse = 0),
        (this.tangentImpulse = 0),
        (this.normalMass = 0),
        (this.tangentMass = 0),
        (this.velocityBias = 0));
    }
    return (
      (e.prototype.recycle = function () {
        (F(this.rA),
          F(this.rB),
          (this.normalImpulse = 0),
          (this.tangentImpulse = 0),
          (this.normalMass = 0),
          (this.tangentMass = 0),
          (this.velocityBias = 0));
      }),
      e
    );
  })(),
  Qn = N(0, 0),
  $n = N(0, 0),
  er = N(0, 0),
  tr = N(0, 0),
  nr = N(0, 0),
  rr = Fe(0, 0, 0),
  ir = Fe(0, 0, 0),
  ar = N(0, 0),
  or = N(0, 0),
  sr = N(0, 0),
  cr = N(0, 0),
  lr = N(0, 0),
  ur = N(0, 0),
  dr = N(0, 0),
  K = N(0, 0),
  fr = N(0, 0),
  pr = N(0, 0),
  mr = N(0, 0),
  hr = N(0, 0),
  gr = N(0, 0),
  _r = N(0, 0),
  vr = N(0, 0),
  yr = N(0, 0),
  br = N(0, 0),
  xr = N(0, 0),
  Sr = N(0, 0),
  Cr = (function () {
    function e() {
      ((this.m_nodeA = new qn(this)),
        (this.m_nodeB = new qn(this)),
        (this.m_fixtureA = null),
        (this.m_fixtureB = null),
        (this.m_indexA = -1),
        (this.m_indexB = -1),
        (this.m_evaluateFcn = null),
        (this.m_manifold = new Fn()),
        (this.m_prev = null),
        (this.m_next = null),
        (this.m_toi = 1),
        (this.m_toiCount = 0),
        (this.m_toiFlag = !1),
        (this.m_friction = 0),
        (this.m_restitution = 0),
        (this.m_tangentSpeed = 0),
        (this.m_enabledFlag = !0),
        (this.m_islandFlag = !1),
        (this.m_touchingFlag = !1),
        (this.m_filterFlag = !1),
        (this.m_bulletHitFlag = !1),
        (this.m_impulse = new bn(this)),
        (this.v_points = [new Zn(), new Zn()]),
        (this.v_normal = N(0, 0)),
        (this.v_normalMass = new Sn()),
        (this.v_K = new Sn()),
        (this.v_pointCount = 0),
        (this.v_tangentSpeed = 0),
        (this.v_friction = 0),
        (this.v_restitution = 0),
        (this.v_invMassA = 0),
        (this.v_invMassB = 0),
        (this.v_invIA = 0),
        (this.v_invIB = 0),
        (this.p_localPoints = [N(0, 0), N(0, 0)]),
        (this.p_localNormal = N(0, 0)),
        (this.p_localPoint = N(0, 0)),
        (this.p_localCenterA = N(0, 0)),
        (this.p_localCenterB = N(0, 0)),
        (this.p_type = Mn.e_unset),
        (this.p_radiusA = 0),
        (this.p_radiusB = 0),
        (this.p_pointCount = 0),
        (this.p_invMassA = 0),
        (this.p_invMassB = 0),
        (this.p_invIA = 0),
        (this.p_invIB = 0));
    }
    return (
      (e.prototype.initialize = function (e, t, n, r, i) {
        ((this.m_fixtureA = e),
          (this.m_fixtureB = n),
          (this.m_indexA = t),
          (this.m_indexB = r),
          (this.m_evaluateFcn = i),
          (this.m_friction = Jn(
            this.m_fixtureA.m_friction,
            this.m_fixtureB.m_friction,
          )),
          (this.m_restitution = Yn(
            this.m_fixtureA.m_restitution,
            this.m_fixtureB.m_restitution,
          )));
      }),
      (e.prototype.recycle = function () {
        (this.m_nodeA.recycle(),
          this.m_nodeB.recycle(),
          (this.m_fixtureA = null),
          (this.m_fixtureB = null),
          (this.m_indexA = -1),
          (this.m_indexB = -1),
          (this.m_evaluateFcn = null),
          this.m_manifold.recycle(),
          (this.m_prev = null),
          (this.m_next = null),
          (this.m_toi = 1),
          (this.m_toiCount = 0),
          (this.m_toiFlag = !1),
          (this.m_friction = 0),
          (this.m_restitution = 0),
          (this.m_tangentSpeed = 0),
          (this.m_enabledFlag = !0),
          (this.m_islandFlag = !1),
          (this.m_touchingFlag = !1),
          (this.m_filterFlag = !1),
          (this.m_bulletHitFlag = !1),
          this.m_impulse.recycle());
        for (var e = 0, t = this.v_points; e < t.length; e++) t[e].recycle();
        (F(this.v_normal),
          this.v_normalMass.setZero(),
          this.v_K.setZero(),
          (this.v_pointCount = 0),
          (this.v_tangentSpeed = 0),
          (this.v_friction = 0),
          (this.v_restitution = 0),
          (this.v_invMassA = 0),
          (this.v_invMassB = 0),
          (this.v_invIA = 0),
          (this.v_invIB = 0));
        for (var n = 0, r = this.p_localPoints; n < r.length; n++) F(r[n]);
        (F(this.p_localNormal),
          F(this.p_localPoint),
          F(this.p_localCenterA),
          F(this.p_localCenterB),
          (this.p_type = Mn.e_unset),
          (this.p_radiusA = 0),
          (this.p_radiusB = 0),
          (this.p_pointCount = 0),
          (this.p_invMassA = 0),
          (this.p_invMassB = 0),
          (this.p_invIA = 0),
          (this.p_invIB = 0));
      }),
      (e.prototype.initConstraint = function (e) {
        var t = this.m_fixtureA,
          n = this.m_fixtureB;
        if (t !== null && n !== null) {
          var r = t.m_body,
            i = n.m_body;
          if (r !== null && i !== null) {
            var a = t.m_shape,
              o = n.m_shape;
            if (a !== null && o !== null) {
              var s = this.m_manifold,
                c = s.pointCount;
              ((this.v_invMassA = r.m_invMass),
                (this.v_invMassB = i.m_invMass),
                (this.v_invIA = r.m_invI),
                (this.v_invIB = i.m_invI),
                (this.v_friction = this.m_friction),
                (this.v_restitution = this.m_restitution),
                (this.v_tangentSpeed = this.m_tangentSpeed),
                (this.v_pointCount = c),
                this.v_K.setZero(),
                this.v_normalMass.setZero(),
                (this.p_invMassA = r.m_invMass),
                (this.p_invMassB = i.m_invMass),
                (this.p_invIA = r.m_invI),
                (this.p_invIB = i.m_invI),
                P(this.p_localCenterA, r.m_sweep.localCenter),
                P(this.p_localCenterB, i.m_sweep.localCenter),
                (this.p_radiusA = a.m_radius),
                (this.p_radiusB = o.m_radius),
                (this.p_type = s.type),
                P(this.p_localNormal, s.localNormal),
                P(this.p_localPoint, s.localPoint),
                (this.p_pointCount = c));
              for (var l = 0; l < M.maxManifoldPoints; ++l)
                (this.v_points[l].recycle(), F(this.p_localPoints[l]));
              for (var l = 0; l < c; ++l) {
                var u = s.points[l],
                  d = this.v_points[l];
                (e.warmStarting &&
                  ((d.normalImpulse = e.dtRatio * u.normalImpulse),
                  (d.tangentImpulse = e.dtRatio * u.tangentImpulse)),
                  P(this.p_localPoints[l], u.localPoint));
              }
            }
          }
        }
      }),
      (e.prototype.getManifold = function () {
        return this.m_manifold;
      }),
      (e.prototype.getWorldManifold = function (e) {
        var t = this.m_fixtureA,
          n = this.m_fixtureB;
        if (t !== null && n !== null) {
          var r = t.m_body,
            i = n.m_body;
          if (r !== null && i !== null) {
            var a = t.m_shape,
              o = n.m_shape;
            if (a !== null && o !== null)
              return this.m_manifold.getWorldManifold(
                e,
                r.getTransform(),
                a.m_radius,
                i.getTransform(),
                o.m_radius,
              );
          }
        }
      }),
      (e.prototype.setEnabled = function (e) {
        this.m_enabledFlag = !!e;
      }),
      (e.prototype.isEnabled = function () {
        return this.m_enabledFlag;
      }),
      (e.prototype.isTouching = function () {
        return this.m_touchingFlag;
      }),
      (e.prototype.getNext = function () {
        return this.m_next;
      }),
      (e.prototype.getFixtureA = function () {
        return this.m_fixtureA;
      }),
      (e.prototype.getFixtureB = function () {
        return this.m_fixtureB;
      }),
      (e.prototype.getChildIndexA = function () {
        return this.m_indexA;
      }),
      (e.prototype.getChildIndexB = function () {
        return this.m_indexB;
      }),
      (e.prototype.flagForFiltering = function () {
        this.m_filterFlag = !0;
      }),
      (e.prototype.setFriction = function (e) {
        this.m_friction = e;
      }),
      (e.prototype.getFriction = function () {
        return this.m_friction;
      }),
      (e.prototype.resetFriction = function () {
        var e = this.m_fixtureA,
          t = this.m_fixtureB;
        e !== null &&
          t !== null &&
          (this.m_friction = Jn(e.m_friction, t.m_friction));
      }),
      (e.prototype.setRestitution = function (e) {
        this.m_restitution = e;
      }),
      (e.prototype.getRestitution = function () {
        return this.m_restitution;
      }),
      (e.prototype.resetRestitution = function () {
        var e = this.m_fixtureA,
          t = this.m_fixtureB;
        e !== null &&
          t !== null &&
          (this.m_restitution = Yn(e.m_restitution, t.m_restitution));
      }),
      (e.prototype.setTangentSpeed = function (e) {
        this.m_tangentSpeed = e;
      }),
      (e.prototype.getTangentSpeed = function () {
        return this.m_tangentSpeed;
      }),
      (e.prototype.evaluate = function (e, t, n) {
        var r = this.m_fixtureA,
          i = this.m_fixtureB;
        r !== null &&
          i !== null &&
          this.m_evaluateFcn(e, t, r, this.m_indexA, n, i, this.m_indexB);
      }),
      (e.prototype.update = function (e) {
        var t = this.m_fixtureA,
          n = this.m_fixtureB;
        if (t !== null && n !== null) {
          var r = t.m_body,
            i = n.m_body;
          if (r !== null && i !== null) {
            var a = t.m_shape,
              o = n.m_shape;
            if (a !== null && o !== null) {
              this.m_enabledFlag = !0;
              var s = !1,
                c = this.m_touchingFlag,
                l = t.m_isSensor,
                u = n.m_isSensor,
                d = l || u,
                f = r.m_xf,
                p = i.m_xf;
              if (d)
                ((s = Rt(a, this.m_indexA, o, this.m_indexB, f, p)),
                  (this.m_manifold.pointCount = 0));
              else {
                (Gn.recycle(),
                  Gn.set(this.m_manifold),
                  this.m_manifold.recycle(),
                  this.evaluate(this.m_manifold, f, p),
                  (s = this.m_manifold.pointCount > 0));
                for (var m = 0; m < this.m_manifold.pointCount; ++m) {
                  var h = this.m_manifold.points[m];
                  ((h.normalImpulse = 0), (h.tangentImpulse = 0));
                  for (var g = 0; g < Gn.pointCount; ++g) {
                    var _ = Gn.points[g];
                    if (_.id.key === h.id.key) {
                      ((h.normalImpulse = _.normalImpulse),
                        (h.tangentImpulse = _.tangentImpulse));
                      break;
                    }
                  }
                }
                s !== c && (r.setAwake(!0), i.setAwake(!0));
              }
              this.m_touchingFlag = s;
              var v = typeof e == `object` && !!e;
              (!c && s && v && e.beginContact(this),
                c && !s && v && e.endContact(this),
                !d && s && v && Gn && e.preSolve(this, Gn));
            }
          }
        }
      }),
      (e.prototype.solvePositionConstraint = function (e) {
        return this._solvePositionConstraint(e, null, null);
      }),
      (e.prototype.solvePositionConstraintTOI = function (e, t, n) {
        return this._solvePositionConstraint(e, t, n);
      }),
      (e.prototype._solvePositionConstraint = function (e, t, n) {
        var r = t !== null && n !== null,
          i = 0,
          a = this.m_fixtureA,
          o = this.m_fixtureB;
        if (a === null || o === null) return i;
        var s = a.m_body,
          c = o.m_body;
        if (s === null || c === null) return i;
        var l = s.c_position,
          u = c.c_position,
          d = this.p_localCenterA,
          f = this.p_localCenterB,
          p = 0,
          m = 0;
        (r && s !== t && s !== n) ||
          ((p = this.p_invMassA), (m = this.p_invIA));
        var h = 0,
          g = 0;
        ((r && c !== t && c !== n) ||
          ((h = this.p_invMassB), (g = this.p_invIB)),
          P(Qn, l.c));
        var _ = l.a;
        P(er, u.c);
        for (var v = u.a, y = 0; y < this.p_pointCount; ++y) {
          (Qe(rr, d, Qn, _), Qe(ir, f, er, v));
          var b = void 0;
          switch (this.p_type) {
            case Mn.e_circles:
              (V(ar, rr, this.p_localPoint),
                V(or, ir, this.p_localPoints[0]),
                I(K, or, ar),
                Te(K),
                R(fr, 0.5, ar, 0.5, or),
                (b = B(or, K) - B(ar, K) - this.p_radiusA - this.p_radiusB));
              break;
            case Mn.e_faceA:
              (Me(K, rr.q, this.p_localNormal),
                V(cr, rr, this.p_localPoint),
                V(sr, ir, this.p_localPoints[y]),
                (b = B(sr, K) - B(cr, K) - this.p_radiusA - this.p_radiusB),
                P(fr, sr));
              break;
            case Mn.e_faceB:
              (Me(K, ir.q, this.p_localNormal),
                V(cr, ir, this.p_localPoint),
                V(sr, rr, this.p_localPoints[y]),
                (b = B(sr, K) - B(cr, K) - this.p_radiusA - this.p_radiusB),
                P(fr, sr),
                ge(K));
              break;
            default:
              return i;
          }
          (I(lr, fr, Qn), I(ur, fr, er), (i = Un(i, b)));
          var S = r ? M.toiBaugarte : M.baumgarte,
            C = M.linearSlop,
            w = M.maxLinearCorrection,
            T = x(S * (b + C), -w, 0),
            E = z(lr, K),
            D = z(ur, K),
            O = p + h + m * E * E + g * D * D;
          (L(dr, O > 0 ? -T / O : 0, K),
            Se(Qn, p, dr),
            (_ -= m * z(lr, dr)),
            xe(er, h, dr),
            (v += g * z(ur, dr)));
        }
        return (P(l.c, Qn), (l.a = _), P(u.c, er), (u.a = v), i);
      }),
      (e.prototype.initVelocityConstraint = function (e) {
        var t = this.m_fixtureA,
          n = this.m_fixtureB;
        if (t !== null && n !== null) {
          var r = t.m_body,
            i = n.m_body;
          if (r !== null && i !== null) {
            var a = r.c_velocity,
              o = i.c_velocity,
              s = r.c_position,
              c = i.c_position,
              l = this.p_radiusA,
              u = this.p_radiusB,
              d = this.m_manifold,
              f = this.v_invMassA,
              p = this.v_invMassB,
              m = this.v_invIA,
              h = this.v_invIB,
              g = this.p_localCenterA,
              _ = this.p_localCenterB;
            P(Qn, s.c);
            var v = s.a;
            P($n, a.v);
            var y = a.w;
            P(er, c.c);
            var b = c.a;
            P(tr, o.v);
            var x = o.w;
            (Qe(rr, g, Qn, v),
              Qe(ir, _, er, b),
              Kn.recycle(),
              d.getWorldManifold(Kn, rr, l, ir, u),
              P(this.v_normal, Kn.normal));
            for (var S = 0; S < this.v_pointCount; ++S) {
              var C = this.v_points[S],
                w = Kn.points[S];
              (I(C.rA, w, Qn), I(C.rB, w, er));
              var T = z(C.rA, this.v_normal),
                E = z(C.rB, this.v_normal),
                D = f + p + m * T * T + h * E * E;
              ((C.normalMass = D > 0 ? 1 / D : 0), Ee(nr, this.v_normal, 1));
              var O = z(C.rA, nr),
                k = z(C.rB, nr),
                A = f + p + m * O * O + h * k * k;
              ((C.tangentMass = A > 0 ? 1 / A : 0), (C.velocityBias = 0));
              var ee = 0;
              ((ee += B(this.v_normal, tr)),
                (ee += B(this.v_normal, De(Sr, x, C.rB))),
                (ee -= B(this.v_normal, $n)),
                (ee -= B(this.v_normal, De(Sr, y, C.rA))),
                ee < -M.velocityThreshold &&
                  (C.velocityBias = -this.v_restitution * ee));
            }
            if (this.v_pointCount == 2 && e.blockSolve) {
              var j = this.v_points[0],
                te = this.v_points[1],
                ne = z(j.rA, this.v_normal),
                re = z(j.rB, this.v_normal),
                ie = z(te.rA, this.v_normal),
                ae = z(te.rB, this.v_normal),
                oe = f + p + m * ne * ne + h * re * re,
                se = f + p + m * ie * ie + h * ae * ae,
                ce = f + p + m * ne * ie + h * re * ae;
              if (oe * oe < 1e3 * (oe * se - ce * ce)) {
                (this.v_K.ex.setNum(oe, ce), this.v_K.ey.setNum(ce, se));
                var le = this.v_K.ex.x,
                  ue = this.v_K.ey.x,
                  de = this.v_K.ex.y,
                  fe = this.v_K.ey.y,
                  pe = le * fe - ue * de;
                (pe !== 0 && (pe = 1 / pe),
                  (this.v_normalMass.ex.x = pe * fe),
                  (this.v_normalMass.ey.x = -pe * ue),
                  (this.v_normalMass.ex.y = -pe * de),
                  (this.v_normalMass.ey.y = pe * le));
              } else this.v_pointCount = 1;
            }
            (P(s.c, Qn),
              (s.a = v),
              P(a.v, $n),
              (a.w = y),
              P(c.c, er),
              (c.a = b),
              P(o.v, tr),
              (o.w = x));
          }
        }
      }),
      (e.prototype.warmStartConstraint = function (e) {
        var t = this.m_fixtureA,
          n = this.m_fixtureB;
        if (t !== null && n !== null) {
          var r = t.m_body,
            i = n.m_body;
          if (r !== null && i !== null) {
            var a = r.c_velocity,
              o = i.c_velocity,
              s = this.v_invMassA,
              c = this.v_invIA,
              l = this.v_invMassB,
              u = this.v_invIB;
            P($n, a.v);
            var d = a.w;
            P(tr, o.v);
            var f = o.w;
            (P(K, this.v_normal), Ee(nr, K, 1));
            for (var p = 0; p < this.v_pointCount; ++p) {
              var m = this.v_points[p];
              (R(dr, m.normalImpulse, K, m.tangentImpulse, nr),
                (d -= c * z(m.rA, dr)),
                Se($n, s, dr),
                (f += u * z(m.rB, dr)),
                xe(tr, l, dr));
            }
            (P(a.v, $n), (a.w = d), P(o.v, tr), (o.w = f));
          }
        }
      }),
      (e.prototype.storeConstraintImpulses = function (e) {
        for (var t = this.m_manifold, n = 0; n < this.v_pointCount; ++n)
          ((t.points[n].normalImpulse = this.v_points[n].normalImpulse),
            (t.points[n].tangentImpulse = this.v_points[n].tangentImpulse));
      }),
      (e.prototype.solveVelocityConstraint = function (e) {
        var t = this.m_fixtureA,
          n = this.m_fixtureB;
        if (t !== null && n !== null) {
          var r = t.m_body,
            i = n.m_body;
          if (r !== null && i !== null) {
            var a = r.c_velocity,
              o = i.c_velocity,
              s = this.v_invMassA,
              c = this.v_invIA,
              l = this.v_invMassB,
              u = this.v_invIB;
            P($n, a.v);
            var d = a.w;
            P(tr, o.v);
            var f = o.w;
            (P(K, this.v_normal), Ee(nr, K, 1));
            for (var p = this.v_friction, m = 0; m < this.v_pointCount; ++m) {
              var h = this.v_points[m];
              (F(pr),
                _e(pr, tr),
                _e(pr, De(Sr, f, h.rB)),
                ye(pr, $n),
                ye(pr, De(Sr, d, h.rA)));
              var g = B(pr, nr) - this.v_tangentSpeed,
                _ = h.tangentMass * -g,
                v = p * h.normalImpulse,
                y = x(h.tangentImpulse + _, -v, v);
              ((_ = y - h.tangentImpulse),
                (h.tangentImpulse = y),
                L(dr, _, nr),
                Se($n, s, dr),
                (d -= c * z(h.rA, dr)),
                xe(tr, l, dr),
                (f += u * z(h.rB, dr)));
            }
            if (this.v_pointCount == 1 || e.blockSolve == 0)
              for (var b = 0; b < this.v_pointCount; ++b) {
                var h = this.v_points[b];
                (F(pr),
                  _e(pr, tr),
                  _e(pr, De(Sr, f, h.rB)),
                  ye(pr, $n),
                  ye(pr, De(Sr, d, h.rA)));
                var S = B(pr, K),
                  _ = -h.normalMass * (S - h.velocityBias),
                  y = Hn(h.normalImpulse + _, 0);
                ((_ = y - h.normalImpulse),
                  (h.normalImpulse = y),
                  L(dr, _, K),
                  Se($n, s, dr),
                  (d -= c * z(h.rA, dr)),
                  xe(tr, l, dr),
                  (f += u * z(h.rB, dr)));
              }
            else {
              var C = this.v_points[0],
                w = this.v_points[1];
              (he(_r, C.normalImpulse, w.normalImpulse),
                F(mr),
                _e(mr, tr),
                _e(mr, De(Sr, f, C.rB)),
                ye(mr, $n),
                ye(mr, De(Sr, d, C.rA)),
                F(hr),
                _e(hr, tr),
                _e(hr, De(Sr, f, w.rB)),
                ye(hr, $n),
                ye(hr, De(Sr, d, w.rA)));
              var T = B(mr, K),
                E = B(hr, K);
              for (
                he(gr, T - C.velocityBias, E - w.velocityBias),
                  gr.x -= this.v_K.ex.x * _r.x + this.v_K.ey.x * _r.y,
                  gr.y -= this.v_K.ex.y * _r.x + this.v_K.ey.y * _r.y;
                ;
              ) {
                if (
                  (F(vr),
                  (vr.x = -(
                    this.v_normalMass.ex.x * gr.x +
                    this.v_normalMass.ey.x * gr.y
                  )),
                  (vr.y = -(
                    this.v_normalMass.ex.y * gr.x +
                    this.v_normalMass.ey.y * gr.y
                  )),
                  (vr.x >= 0 && vr.y >= 0) ||
                    ((vr.x = -C.normalMass * gr.x),
                    (vr.y = 0),
                    (T = 0),
                    (E = this.v_K.ex.y * vr.x + gr.y),
                    vr.x >= 0 && E >= 0) ||
                    ((vr.x = 0),
                    (vr.y = -w.normalMass * gr.y),
                    (T = this.v_K.ey.x * vr.y + gr.x),
                    (E = 0),
                    vr.y >= 0 && T >= 0) ||
                    ((vr.x = 0),
                    (vr.y = 0),
                    (T = gr.x),
                    (E = gr.y),
                    T >= 0 && E >= 0))
                ) {
                  (I(yr, vr, _r),
                    L(br, yr.x, K),
                    L(xr, yr.y, K),
                    Ce($n, -s, br, -s, xr, 1, $n),
                    (d -= c * (z(C.rA, br) + z(w.rA, xr))),
                    Ce(tr, l, br, l, xr, 1, tr),
                    (f += u * (z(C.rB, br) + z(w.rB, xr))),
                    (C.normalImpulse = vr.x),
                    (w.normalImpulse = vr.y));
                  break;
                }
                break;
              }
            }
            (P(a.v, $n), (a.w = d), P(o.v, tr), (o.w = f));
          }
        }
      }),
      (e.addType = function (e, t, n) {
        ((Xn[e] = Xn[e] || {}), (Xn[e][t] = n));
      }),
      (e.create = function (e, t, n, r) {
        var i = e.m_shape.m_type,
          a = n.m_shape.m_type,
          o = Wn.allocate(),
          s;
        if ((s = Xn[i] && Xn[i][a])) o.initialize(e, t, n, r, s);
        else if ((s = Xn[a] && Xn[a][i])) o.initialize(n, r, e, t, s);
        else return null;
        ((e = o.m_fixtureA),
          (n = o.m_fixtureB),
          (t = o.getChildIndexA()),
          (r = o.getChildIndexB()));
        var c = e.m_body,
          l = n.m_body;
        return (
          (o.m_nodeA.contact = o),
          (o.m_nodeA.other = l),
          (o.m_nodeA.prev = null),
          (o.m_nodeA.next = c.m_contactList),
          c.m_contactList != null && (c.m_contactList.prev = o.m_nodeA),
          (c.m_contactList = o.m_nodeA),
          (o.m_nodeB.contact = o),
          (o.m_nodeB.other = c),
          (o.m_nodeB.prev = null),
          (o.m_nodeB.next = l.m_contactList),
          l.m_contactList != null && (l.m_contactList.prev = o.m_nodeB),
          (l.m_contactList = o.m_nodeB),
          e.isSensor() == 0 &&
            n.isSensor() == 0 &&
            (c.setAwake(!0), l.setAwake(!0)),
          o
        );
      }),
      (e.destroy = function (e, t) {
        var n = e.m_fixtureA,
          r = e.m_fixtureB;
        if (n !== null && r !== null) {
          var i = n.m_body,
            a = r.m_body;
          i !== null &&
            a !== null &&
            (e.isTouching() && t.endContact(e),
            e.m_nodeA.prev && (e.m_nodeA.prev.next = e.m_nodeA.next),
            e.m_nodeA.next && (e.m_nodeA.next.prev = e.m_nodeA.prev),
            e.m_nodeA == i.m_contactList && (i.m_contactList = e.m_nodeA.next),
            e.m_nodeB.prev && (e.m_nodeB.prev.next = e.m_nodeB.next),
            e.m_nodeB.next && (e.m_nodeB.next.prev = e.m_nodeB.prev),
            e.m_nodeB == a.m_contactList && (a.m_contactList = e.m_nodeB.next),
            e.m_manifold.pointCount > 0 &&
              !n.m_isSensor &&
              !r.m_isSensor &&
              (i.setAwake(!0), a.setAwake(!0)),
            Wn.release(e));
        }
      }),
      e
    );
  })(),
  wr = {
    gravity: D.zero(),
    allowSleep: !0,
    warmStarting: !0,
    continuousPhysics: !0,
    subStepping: !1,
    blockSolve: !0,
    velocityIterations: 8,
    positionIterations: 3,
  },
  Tr = (function () {
    function e(t) {
      if (!(this instanceof e)) return new e(t);
      ((this.s_step = new un()),
        t ? D.isValid(t) && (t = { gravity: t }) : (t = {}),
        (t = g(t, wr)),
        (this.m_solver = new xn(this)),
        (this.m_broadPhase = new ue()),
        (this.m_contactList = null),
        (this.m_contactCount = 0),
        (this.m_bodyList = null),
        (this.m_bodyCount = 0),
        (this.m_jointList = null),
        (this.m_jointCount = 0),
        (this.m_stepComplete = !0),
        (this.m_allowSleep = t.allowSleep),
        (this.m_gravity = D.clone(t.gravity)),
        (this.m_clearForces = !0),
        (this.m_newFixture = !1),
        (this.m_locked = !1),
        (this.m_warmStarting = t.warmStarting),
        (this.m_continuousPhysics = t.continuousPhysics),
        (this.m_subStepping = t.subStepping),
        (this.m_blockSolve = t.blockSolve),
        (this.m_velocityIterations = t.velocityIterations),
        (this.m_positionIterations = t.positionIterations),
        (this.m_t = 0),
        (this.m_step_callback = []));
    }
    return (
      (e.prototype._serialize = function () {
        for (var e = [], t = [], n = this.getBodyList(); n; n = n.getNext())
          e.push(n);
        for (var r = this.getJointList(); r; r = r.getNext())
          typeof r._serialize == `function` && t.push(r);
        return { gravity: this.m_gravity, bodies: e, joints: t };
      }),
      (e._deserialize = function (t, n, r) {
        if (!t) return new e();
        var i = new e(t.gravity);
        if (t.bodies)
          for (var a = t.bodies.length - 1; a >= 0; --a)
            i._addBody(r(U, t.bodies[a], i));
        if (t.joints)
          for (var a = t.joints.length - 1; a >= 0; a--)
            i.createJoint(r(gt, t.joints[a], i));
        return i;
      }),
      (e.prototype.getBodyList = function () {
        return this.m_bodyList;
      }),
      (e.prototype.getJointList = function () {
        return this.m_jointList;
      }),
      (e.prototype.getContactList = function () {
        return this.m_contactList;
      }),
      (e.prototype.getBodyCount = function () {
        return this.m_bodyCount;
      }),
      (e.prototype.getJointCount = function () {
        return this.m_jointCount;
      }),
      (e.prototype.getContactCount = function () {
        return this.m_contactCount;
      }),
      (e.prototype.setGravity = function (e) {
        this.m_gravity.set(e);
      }),
      (e.prototype.getGravity = function () {
        return this.m_gravity;
      }),
      (e.prototype.isLocked = function () {
        return this.m_locked;
      }),
      (e.prototype.setAllowSleeping = function (e) {
        if (
          e != this.m_allowSleep &&
          ((this.m_allowSleep = e), this.m_allowSleep == 0)
        )
          for (var t = this.m_bodyList; t; t = t.m_next) t.setAwake(!0);
      }),
      (e.prototype.getAllowSleeping = function () {
        return this.m_allowSleep;
      }),
      (e.prototype.setWarmStarting = function (e) {
        this.m_warmStarting = e;
      }),
      (e.prototype.getWarmStarting = function () {
        return this.m_warmStarting;
      }),
      (e.prototype.setContinuousPhysics = function (e) {
        this.m_continuousPhysics = e;
      }),
      (e.prototype.getContinuousPhysics = function () {
        return this.m_continuousPhysics;
      }),
      (e.prototype.setSubStepping = function (e) {
        this.m_subStepping = e;
      }),
      (e.prototype.getSubStepping = function () {
        return this.m_subStepping;
      }),
      (e.prototype.setAutoClearForces = function (e) {
        this.m_clearForces = e;
      }),
      (e.prototype.getAutoClearForces = function () {
        return this.m_clearForces;
      }),
      (e.prototype.clearForces = function () {
        for (var e = this.m_bodyList; e; e = e.getNext())
          (e.m_force.setZero(), (e.m_torque = 0));
      }),
      (e.prototype.queryAABB = function (e, t) {
        var n = this.m_broadPhase;
        this.m_broadPhase.query(e, function (e) {
          return t(n.getUserData(e).fixture);
        });
      }),
      (e.prototype.rayCast = function (e, t, n) {
        var r = this.m_broadPhase;
        this.m_broadPhase.rayCast(
          { maxFraction: 1, p1: e, p2: t },
          function (e, t) {
            var i = r.getUserData(t),
              a = i.fixture,
              o = i.childIndex,
              s = {};
            if (a.rayCast(s, e, o)) {
              var c = s.fraction;
              return n(
                a,
                D.add(D.mulNumVec2(1 - c, e.p1), D.mulNumVec2(c, e.p2)),
                s.normal,
                c,
              );
            }
            return e.maxFraction;
          },
        );
      }),
      (e.prototype.getProxyCount = function () {
        return this.m_broadPhase.getProxyCount();
      }),
      (e.prototype.getTreeHeight = function () {
        return this.m_broadPhase.getTreeHeight();
      }),
      (e.prototype.getTreeBalance = function () {
        return this.m_broadPhase.getTreeBalance();
      }),
      (e.prototype.getTreeQuality = function () {
        return this.m_broadPhase.getTreeQuality();
      }),
      (e.prototype.shiftOrigin = function (e) {
        if (!this.isLocked()) {
          for (var t = this.m_bodyList; t; t = t.m_next)
            (t.m_xf.p.sub(e), t.m_sweep.c0.sub(e), t.m_sweep.c.sub(e));
          for (var n = this.m_jointList; n; n = n.m_next) n.shiftOrigin(e);
          this.m_broadPhase.shiftOrigin(e);
        }
      }),
      (e.prototype._addBody = function (e) {
        this.isLocked() ||
          ((e.m_prev = null),
          (e.m_next = this.m_bodyList),
          this.m_bodyList && (this.m_bodyList.m_prev = e),
          (this.m_bodyList = e),
          ++this.m_bodyCount);
      }),
      (e.prototype.createBody = function (e, t) {
        if (this.isLocked()) return null;
        var n = {};
        e &&
          (D.isValid(e)
            ? (n = { position: e, angle: t })
            : typeof e == `object` && (n = e));
        var r = new U(this, n);
        return (this._addBody(r), r);
      }),
      (e.prototype.createDynamicBody = function (e, t) {
        var n = {};
        return (
          e &&
            (D.isValid(e)
              ? (n = { position: e, angle: t })
              : typeof e == `object` && (n = e)),
          (n.type = `dynamic`),
          this.createBody(n)
        );
      }),
      (e.prototype.createKinematicBody = function (e, t) {
        var n = {};
        return (
          e &&
            (D.isValid(e)
              ? (n = { position: e, angle: t })
              : typeof e == `object` && (n = e)),
          (n.type = `kinematic`),
          this.createBody(n)
        );
      }),
      (e.prototype.destroyBody = function (e) {
        if (!this.isLocked()) {
          if (e.m_destroyed) return !1;
          for (var t = e.m_jointList; t;) {
            var n = t;
            ((t = t.next),
              this.publish(`remove-joint`, n.joint),
              this.destroyJoint(n.joint),
              (e.m_jointList = t));
          }
          e.m_jointList = null;
          for (var r = e.m_contactList; r;) {
            var i = r;
            ((r = r.next),
              this.destroyContact(i.contact),
              (e.m_contactList = r));
          }
          e.m_contactList = null;
          for (var a = e.m_fixtureList; a;) {
            var o = a;
            ((a = a.m_next),
              this.publish(`remove-fixture`, o),
              o.destroyProxies(this.m_broadPhase),
              (e.m_fixtureList = a));
          }
          return (
            (e.m_fixtureList = null),
            e.m_prev && (e.m_prev.m_next = e.m_next),
            e.m_next && (e.m_next.m_prev = e.m_prev),
            e == this.m_bodyList && (this.m_bodyList = e.m_next),
            (e.m_destroyed = !0),
            --this.m_bodyCount,
            this.publish(`remove-body`, e),
            !0
          );
        }
      }),
      (e.prototype.createJoint = function (e) {
        if (this.isLocked()) return null;
        if (
          ((e.m_prev = null),
          (e.m_next = this.m_jointList),
          this.m_jointList && (this.m_jointList.m_prev = e),
          (this.m_jointList = e),
          ++this.m_jointCount,
          (e.m_edgeA.joint = e),
          (e.m_edgeA.other = e.m_bodyB),
          (e.m_edgeA.prev = null),
          (e.m_edgeA.next = e.m_bodyA.m_jointList),
          e.m_bodyA.m_jointList && (e.m_bodyA.m_jointList.prev = e.m_edgeA),
          (e.m_bodyA.m_jointList = e.m_edgeA),
          (e.m_edgeB.joint = e),
          (e.m_edgeB.other = e.m_bodyA),
          (e.m_edgeB.prev = null),
          (e.m_edgeB.next = e.m_bodyB.m_jointList),
          e.m_bodyB.m_jointList && (e.m_bodyB.m_jointList.prev = e.m_edgeB),
          (e.m_bodyB.m_jointList = e.m_edgeB),
          e.m_collideConnected == 0)
        )
          for (var t = e.m_bodyB.getContactList(); t; t = t.next)
            t.other == e.m_bodyA && t.contact.flagForFiltering();
        return e;
      }),
      (e.prototype.destroyJoint = function (e) {
        if (!this.isLocked()) {
          (e.m_prev && (e.m_prev.m_next = e.m_next),
            e.m_next && (e.m_next.m_prev = e.m_prev),
            e == this.m_jointList && (this.m_jointList = e.m_next));
          var t = e.m_bodyA,
            n = e.m_bodyB;
          if (
            (t.setAwake(!0),
            n.setAwake(!0),
            e.m_edgeA.prev && (e.m_edgeA.prev.next = e.m_edgeA.next),
            e.m_edgeA.next && (e.m_edgeA.next.prev = e.m_edgeA.prev),
            e.m_edgeA == t.m_jointList && (t.m_jointList = e.m_edgeA.next),
            (e.m_edgeA.prev = null),
            (e.m_edgeA.next = null),
            e.m_edgeB.prev && (e.m_edgeB.prev.next = e.m_edgeB.next),
            e.m_edgeB.next && (e.m_edgeB.next.prev = e.m_edgeB.prev),
            e.m_edgeB == n.m_jointList && (n.m_jointList = e.m_edgeB.next),
            (e.m_edgeB.prev = null),
            (e.m_edgeB.next = null),
            --this.m_jointCount,
            e.m_collideConnected == 0)
          )
            for (var r = n.getContactList(); r;)
              (r.other == t && r.contact.flagForFiltering(), (r = r.next));
          this.publish(`remove-joint`, e);
        }
      }),
      (e.prototype.step = function (e, t, n) {
        if (
          (this.publish(`pre-step`, e),
          (t | 0) !== t && (t = 0),
          (t ||= this.m_velocityIterations),
          (n ||= this.m_positionIterations),
          (this.m_newFixture &&= (this.findNewContacts(), !1)),
          (this.m_locked = !0),
          this.s_step.reset(e),
          (this.s_step.velocityIterations = t),
          (this.s_step.positionIterations = n),
          (this.s_step.warmStarting = this.m_warmStarting),
          (this.s_step.blockSolve = this.m_blockSolve),
          this.updateContacts(),
          this.m_stepComplete && e > 0)
        ) {
          this.m_solver.solveWorld(this.s_step);
          for (var r = this.m_bodyList; r; r = r.getNext())
            r.m_islandFlag != 0 && (r.isStatic() || r.synchronizeFixtures());
          this.findNewContacts();
        }
        (this.m_continuousPhysics &&
          e > 0 &&
          this.m_solver.solveWorldTOI(this.s_step),
          this.m_clearForces && this.clearForces(),
          (this.m_locked = !1));
        for (var i; (i = this.m_step_callback.shift());) i(this);
        this.publish(`post-step`, e);
      }),
      (e.prototype.queueUpdate = function (e) {
        this.isLocked() ? this.m_step_callback.push(e) : e(this);
      }),
      (e.prototype.findNewContacts = function () {
        var e = this;
        this.m_broadPhase.updatePairs(function (t, n) {
          return e.createContact(t, n);
        });
      }),
      (e.prototype.createContact = function (e, t) {
        var n = e.fixture,
          r = t.fixture,
          i = e.childIndex,
          a = t.childIndex,
          o = n.getBody(),
          s = r.getBody();
        if (o != s) {
          for (var c = s.getContactList(); c;) {
            if (c.other == o) {
              var l = c.contact.getFixtureA(),
                u = c.contact.getFixtureB(),
                d = c.contact.getChildIndexA(),
                f = c.contact.getChildIndexB();
              if (
                (l == n && u == r && d == i && f == a) ||
                (l == r && u == n && d == a && f == i)
              )
                return;
            }
            c = c.next;
          }
          if (s.shouldCollide(o) != 0 && r.shouldCollide(n) != 0) {
            var p = Cr.create(n, i, r, a);
            p != null &&
              ((p.m_prev = null),
              this.m_contactList != null &&
                ((p.m_next = this.m_contactList),
                (this.m_contactList.m_prev = p)),
              (this.m_contactList = p),
              ++this.m_contactCount);
          }
        }
      }),
      (e.prototype.updateContacts = function () {
        for (var e, t = this.m_contactList; (e = t);) {
          t = e.getNext();
          var n = e.getFixtureA(),
            r = e.getFixtureB(),
            i = e.getChildIndexA(),
            a = e.getChildIndexB(),
            o = n.getBody(),
            s = r.getBody();
          if (e.m_filterFlag) {
            if (s.shouldCollide(o) == 0 || r.shouldCollide(n) == 0) {
              this.destroyContact(e);
              continue;
            }
            e.m_filterFlag = !1;
          }
          var c = o.isAwake() && !o.isStatic(),
            l = s.isAwake() && !s.isStatic();
          if (c != 0 || l != 0) {
            var u = n.m_proxies[i].proxyId,
              d = r.m_proxies[a].proxyId;
            this.m_broadPhase.testOverlap(u, d) == 0
              ? this.destroyContact(e)
              : e.update(this);
          }
        }
      }),
      (e.prototype.destroyContact = function (e) {
        (e.m_prev && (e.m_prev.m_next = e.m_next),
          e.m_next && (e.m_next.m_prev = e.m_prev),
          e == this.m_contactList && (this.m_contactList = e.m_next),
          Cr.destroy(e, this),
          --this.m_contactCount);
      }),
      (e.prototype.on = function (e, t) {
        return (
          typeof e != `string` ||
            typeof t != `function` ||
            ((this._listeners ||= {}),
            this._listeners[e] || (this._listeners[e] = []),
            this._listeners[e].push(t)),
          this
        );
      }),
      (e.prototype.off = function (e, t) {
        if (typeof e != `string` || typeof t != `function`) return this;
        var n = this._listeners && this._listeners[e];
        if (!n || !n.length) return this;
        var r = n.indexOf(t);
        return (r >= 0 && n.splice(r, 1), this);
      }),
      (e.prototype.publish = function (e, t, n, r) {
        var i = this._listeners && this._listeners[e];
        if (!i || !i.length) return 0;
        for (var a = 0; a < i.length; a++) i[a].call(this, t, n, r);
        return i.length;
      }),
      (e.prototype.beginContact = function (e) {
        this.publish(`begin-contact`, e);
      }),
      (e.prototype.endContact = function (e) {
        this.publish(`end-contact`, e);
      }),
      (e.prototype.preSolve = function (e, t) {
        this.publish(`pre-solve`, e, t);
      }),
      (e.prototype.postSolve = function (e, t) {
        this.publish(`post-solve`, e, t);
      }),
      e
    );
  })(),
  q = (function () {
    function e(t, n, r) {
      if (!(this instanceof e)) return new e(t, n, r);
      t === void 0
        ? ((this.x = 0), (this.y = 0), (this.z = 0))
        : typeof t == `object`
          ? ((this.x = t.x), (this.y = t.y), (this.z = t.z))
          : ((this.x = t), (this.y = n), (this.z = r));
    }
    return (
      (e.prototype._serialize = function () {
        return { x: this.x, y: this.y, z: this.z };
      }),
      (e._deserialize = function (t) {
        var n = Object.create(e.prototype);
        return ((n.x = t.x), (n.y = t.y), (n.z = t.z), n);
      }),
      (e.neo = function (t, n, r) {
        var i = Object.create(e.prototype);
        return ((i.x = t), (i.y = n), (i.z = r), i);
      }),
      (e.zero = function () {
        var t = Object.create(e.prototype);
        return ((t.x = 0), (t.y = 0), (t.z = 0), t);
      }),
      (e.clone = function (t) {
        return e.neo(t.x, t.y, t.z);
      }),
      (e.prototype.toString = function () {
        return JSON.stringify(this);
      }),
      (e.isValid = function (e) {
        return (
          e != null &&
          Number.isFinite(e.x) &&
          Number.isFinite(e.y) &&
          Number.isFinite(e.z)
        );
      }),
      (e.assert = function (e) {}),
      (e.prototype.setZero = function () {
        return ((this.x = 0), (this.y = 0), (this.z = 0), this);
      }),
      (e.prototype.set = function (e, t, n) {
        return ((this.x = e), (this.y = t), (this.z = n), this);
      }),
      (e.prototype.add = function (e) {
        return ((this.x += e.x), (this.y += e.y), (this.z += e.z), this);
      }),
      (e.prototype.sub = function (e) {
        return ((this.x -= e.x), (this.y -= e.y), (this.z -= e.z), this);
      }),
      (e.prototype.mul = function (e) {
        return ((this.x *= e), (this.y *= e), (this.z *= e), this);
      }),
      (e.areEqual = function (e, t) {
        return (
          e === t ||
          (typeof e == `object` &&
            !!e &&
            typeof t == `object` &&
            !!t &&
            e.x === t.x &&
            e.y === t.y &&
            e.z === t.z)
        );
      }),
      (e.dot = function (e, t) {
        return e.x * t.x + e.y * t.y + e.z * t.z;
      }),
      (e.cross = function (t, n) {
        return new e(
          t.y * n.z - t.z * n.y,
          t.z * n.x - t.x * n.z,
          t.x * n.y - t.y * n.x,
        );
      }),
      (e.add = function (t, n) {
        return new e(t.x + n.x, t.y + n.y, t.z + n.z);
      }),
      (e.sub = function (t, n) {
        return new e(t.x - n.x, t.y - n.y, t.z - n.z);
      }),
      (e.mul = function (t, n) {
        return new e(n * t.x, n * t.y, n * t.z);
      }),
      (e.prototype.neg = function () {
        return (
          (this.x = -this.x),
          (this.y = -this.y),
          (this.z = -this.z),
          this
        );
      }),
      (e.neg = function (t) {
        return new e(-t.x, -t.y, -t.z);
      }),
      e
    );
  })(),
  Er = N(0, 0),
  Dr = N(0, 0),
  Or = (function (e) {
    m(t, e);
    function t(n, r) {
      var i = this;
      return i instanceof t
        ? ((i = e.call(this) || this),
          (i.m_type = t.TYPE),
          (i.m_radius = M.polygonRadius),
          (i.m_vertex1 = n ? D.clone(n) : D.zero()),
          (i.m_vertex2 = r ? D.clone(r) : D.zero()),
          (i.m_vertex0 = D.zero()),
          (i.m_vertex3 = D.zero()),
          (i.m_hasVertex0 = !1),
          (i.m_hasVertex3 = !1),
          i)
        : new t(n, r);
    }
    return (
      (t.prototype._serialize = function () {
        return {
          type: this.m_type,
          vertex1: this.m_vertex1,
          vertex2: this.m_vertex2,
          vertex0: this.m_vertex0,
          vertex3: this.m_vertex3,
          hasVertex0: this.m_hasVertex0,
          hasVertex3: this.m_hasVertex3,
        };
      }),
      (t._deserialize = function (e) {
        var n = new t(e.vertex1, e.vertex2);
        return (
          n.m_hasVertex0 && n.setPrevVertex(e.vertex0),
          n.m_hasVertex3 && n.setNextVertex(e.vertex3),
          n
        );
      }),
      (t.prototype._reset = function () {}),
      (t.prototype.getRadius = function () {
        return this.m_radius;
      }),
      (t.prototype.getType = function () {
        return this.m_type;
      }),
      (t.prototype.setNext = function (e) {
        return this.setNextVertex(e);
      }),
      (t.prototype.setNextVertex = function (e) {
        return (
          e
            ? (this.m_vertex3.setVec2(e), (this.m_hasVertex3 = !0))
            : (this.m_vertex3.setZero(), (this.m_hasVertex3 = !1)),
          this
        );
      }),
      (t.prototype.getNextVertex = function () {
        return this.m_vertex3;
      }),
      (t.prototype.setPrev = function (e) {
        return this.setPrevVertex(e);
      }),
      (t.prototype.setPrevVertex = function (e) {
        return (
          e
            ? (this.m_vertex0.setVec2(e), (this.m_hasVertex0 = !0))
            : (this.m_vertex0.setZero(), (this.m_hasVertex0 = !1)),
          this
        );
      }),
      (t.prototype.getPrevVertex = function () {
        return this.m_vertex0;
      }),
      (t.prototype._set = function (e, t) {
        return (
          this.m_vertex1.setVec2(e),
          this.m_vertex2.setVec2(t),
          (this.m_hasVertex0 = !1),
          (this.m_hasVertex3 = !1),
          this
        );
      }),
      (t.prototype._clone = function () {
        var e = new t();
        return (
          (e.m_type = this.m_type),
          (e.m_radius = this.m_radius),
          e.m_vertex1.setVec2(this.m_vertex1),
          e.m_vertex2.setVec2(this.m_vertex2),
          e.m_vertex0.setVec2(this.m_vertex0),
          e.m_vertex3.setVec2(this.m_vertex3),
          (e.m_hasVertex0 = this.m_hasVertex0),
          (e.m_hasVertex3 = this.m_hasVertex3),
          e
        );
      }),
      (t.prototype.getChildCount = function () {
        return 1;
      }),
      (t.prototype.testPoint = function (e, t) {
        return !1;
      }),
      (t.prototype.rayCast = function (e, t, n, r) {
        var i = H.mulTVec2(n.q, D.sub(t.p1, n.p)),
          a = H.mulTVec2(n.q, D.sub(t.p2, n.p)),
          o = D.sub(a, i),
          s = this.m_vertex1,
          c = this.m_vertex2,
          l = D.sub(c, s),
          u = D.neo(l.y, -l.x);
        u.normalize();
        var d = D.dot(u, D.sub(s, i)),
          f = D.dot(u, o);
        if (f == 0) return !1;
        var p = d / f;
        if (p < 0 || t.maxFraction < p) return !1;
        var m = D.add(i, D.mulNumVec2(p, o)),
          h = D.sub(c, s),
          g = D.dot(h, h);
        if (g == 0) return !1;
        var _ = D.dot(D.sub(m, s), h) / g;
        return _ < 0 || 1 < _
          ? !1
          : ((e.fraction = p),
            (e.normal = d > 0 ? H.mulVec2(n.q, u).neg() : H.mulVec2(n.q, u)),
            !0);
      }),
      (t.prototype.computeAABB = function (e, t, n) {
        (V(Er, t, this.m_vertex1),
          V(Dr, t, this.m_vertex2),
          A.combinePoints(e, Er, Dr),
          A.extend(e, this.m_radius));
      }),
      (t.prototype.computeMass = function (e, t) {
        ((e.mass = 0),
          R(e.center, 0.5, this.m_vertex1, 0.5, this.m_vertex2),
          (e.I = 0));
      }),
      (t.prototype.computeDistanceProxy = function (e) {
        ((e.m_vertices[0] = this.m_vertex1),
          (e.m_vertices[1] = this.m_vertex2),
          (e.m_vertices.length = 2),
          (e.m_count = 2),
          (e.m_radius = this.m_radius));
      }),
      (t.TYPE = `edge`),
      t
    );
  })($e),
  kr = N(0, 0),
  Ar = N(0, 0),
  jr = (function (e) {
    m(t, e);
    function t(n, r) {
      var i = this;
      return i instanceof t
        ? ((i = e.call(this) || this),
          (i.m_type = t.TYPE),
          (i.m_radius = M.polygonRadius),
          (i.m_vertices = []),
          (i.m_count = 0),
          (i.m_prevVertex = null),
          (i.m_nextVertex = null),
          (i.m_hasPrevVertex = !1),
          (i.m_hasNextVertex = !1),
          (i.m_isLoop = !!r),
          n && n.length && (r ? i._createLoop(n) : i._createChain(n)),
          i)
        : new t(n, r);
    }
    return (
      (t.prototype._serialize = function () {
        var e = {
          type: this.m_type,
          vertices: this.m_isLoop
            ? this.m_vertices.slice(0, this.m_vertices.length - 1)
            : this.m_vertices,
          isLoop: this.m_isLoop,
          hasPrevVertex: this.m_hasPrevVertex,
          hasNextVertex: this.m_hasNextVertex,
          prevVertex: null,
          nextVertex: null,
        };
        return (
          this.m_prevVertex && (e.prevVertex = this.m_prevVertex),
          this.m_nextVertex && (e.nextVertex = this.m_nextVertex),
          e
        );
      }),
      (t._deserialize = function (e, n, r) {
        var i = [];
        if (e.vertices)
          for (var a = 0; a < e.vertices.length; a++)
            i.push(r(D, e.vertices[a]));
        var o = new t(i, e.isLoop);
        return (
          e.prevVertex && o.setPrevVertex(e.prevVertex),
          e.nextVertex && o.setNextVertex(e.nextVertex),
          o
        );
      }),
      (t.prototype.getType = function () {
        return this.m_type;
      }),
      (t.prototype.getRadius = function () {
        return this.m_radius;
      }),
      (t.prototype._createLoop = function (e) {
        if (!(e.length < 3)) {
          var t;
          ((this.m_vertices = []), (this.m_count = e.length + 1));
          for (var t = 0; t < e.length; ++t) this.m_vertices[t] = D.clone(e[t]);
          return (
            (this.m_vertices[e.length] = D.clone(e[0])),
            (this.m_prevVertex = this.m_vertices[this.m_count - 2]),
            (this.m_nextVertex = this.m_vertices[1]),
            (this.m_hasPrevVertex = !0),
            (this.m_hasNextVertex = !0),
            this
          );
        }
      }),
      (t.prototype._createChain = function (e) {
        var t;
        ((this.m_vertices = []), (this.m_count = e.length));
        for (var t = 0; t < e.length; ++t) this.m_vertices[t] = D.clone(e[t]);
        return (
          (this.m_prevVertex = null),
          (this.m_nextVertex = null),
          (this.m_hasPrevVertex = !1),
          (this.m_hasNextVertex = !1),
          this
        );
      }),
      (t.prototype._reset = function () {
        this.m_isLoop
          ? this._createLoop(
              this.m_vertices.slice(0, this.m_vertices.length - 1),
            )
          : this._createChain(this.m_vertices);
      }),
      (t.prototype.setPrevVertex = function (e) {
        ((this.m_prevVertex = e), (this.m_hasPrevVertex = !0));
      }),
      (t.prototype.getPrevVertex = function () {
        return this.m_prevVertex;
      }),
      (t.prototype.setNextVertex = function (e) {
        ((this.m_nextVertex = e), (this.m_hasNextVertex = !0));
      }),
      (t.prototype.getNextVertex = function () {
        return this.m_nextVertex;
      }),
      (t.prototype._clone = function () {
        var e = new t();
        return (
          e._createChain(this.m_vertices),
          (e.m_type = this.m_type),
          (e.m_radius = this.m_radius),
          (e.m_prevVertex = this.m_prevVertex),
          (e.m_nextVertex = this.m_nextVertex),
          (e.m_hasPrevVertex = this.m_hasPrevVertex),
          (e.m_hasNextVertex = this.m_hasNextVertex),
          e
        );
      }),
      (t.prototype.getChildCount = function () {
        return this.m_count - 1;
      }),
      (t.prototype.getChildEdge = function (e, t) {
        ((e.m_type = Or.TYPE),
          (e.m_radius = this.m_radius),
          (e.m_vertex1 = this.m_vertices[t]),
          (e.m_vertex2 = this.m_vertices[t + 1]),
          t > 0
            ? ((e.m_vertex0 = this.m_vertices[t - 1]), (e.m_hasVertex0 = !0))
            : ((e.m_vertex0 = this.m_prevVertex),
              (e.m_hasVertex0 = this.m_hasPrevVertex)),
          t < this.m_count - 2
            ? ((e.m_vertex3 = this.m_vertices[t + 2]), (e.m_hasVertex3 = !0))
            : ((e.m_vertex3 = this.m_nextVertex),
              (e.m_hasVertex3 = this.m_hasNextVertex)));
      }),
      (t.prototype.getVertex = function (e) {
        return e < this.m_count ? this.m_vertices[e] : this.m_vertices[0];
      }),
      (t.prototype.isLoop = function () {
        return this.m_isLoop;
      }),
      (t.prototype.testPoint = function (e, t) {
        return !1;
      }),
      (t.prototype.rayCast = function (e, t, n, r) {
        return new Or(this.getVertex(r), this.getVertex(r + 1)).rayCast(
          e,
          t,
          n,
          0,
        );
      }),
      (t.prototype.computeAABB = function (e, t, n) {
        (V(kr, t, this.getVertex(n)),
          V(Ar, t, this.getVertex(n + 1)),
          A.combinePoints(e, kr, Ar));
      }),
      (t.prototype.computeMass = function (e, t) {
        ((e.mass = 0), F(e.center), (e.I = 0));
      }),
      (t.prototype.computeDistanceProxy = function (e, t) {
        ((e.m_vertices[0] = this.getVertex(t)),
          (e.m_vertices[1] = this.getVertex(t + 1)),
          (e.m_count = 2),
          (e.m_radius = this.m_radius));
      }),
      (t.TYPE = `chain`),
      t
    );
  })($e),
  Mr = Math.max,
  Nr = Math.min,
  Pr = N(0, 0),
  Fr = N(0, 0),
  Ir = N(0, 0),
  Lr = N(0, 0),
  Rr = N(0, 0),
  zr = N(0, 0),
  Br = (function (e) {
    m(t, e);
    function t(n) {
      var r = this;
      return r instanceof t
        ? ((r = e.call(this) || this),
          (r.m_type = t.TYPE),
          (r.m_radius = M.polygonRadius),
          (r.m_centroid = D.zero()),
          (r.m_vertices = []),
          (r.m_normals = []),
          (r.m_count = 0),
          n && n.length && r._set(n),
          r)
        : new t(n);
    }
    return (
      (t.prototype._serialize = function () {
        return { type: this.m_type, vertices: this.m_vertices };
      }),
      (t._deserialize = function (e, n, r) {
        var i = [];
        if (e.vertices)
          for (var a = 0; a < e.vertices.length; a++)
            i.push(r(D, e.vertices[a]));
        return new t(i);
      }),
      (t.prototype.getType = function () {
        return this.m_type;
      }),
      (t.prototype.getRadius = function () {
        return this.m_radius;
      }),
      (t.prototype._clone = function () {
        var e = new t();
        ((e.m_type = this.m_type),
          (e.m_radius = this.m_radius),
          (e.m_count = this.m_count),
          e.m_centroid.setVec2(this.m_centroid));
        for (var n = 0; n < this.m_count; n++)
          e.m_vertices.push(this.m_vertices[n].clone());
        for (var n = 0; n < this.m_normals.length; n++)
          e.m_normals.push(this.m_normals[n].clone());
        return e;
      }),
      (t.prototype.getChildCount = function () {
        return 1;
      }),
      (t.prototype._reset = function () {
        this._set(this.m_vertices);
      }),
      (t.prototype._set = function (e) {
        if (e.length < 3) this._setAsBox(1, 1);
        else {
          for (
            var t = Nr(e.length, M.maxPolygonVertices), n = [], r = 0;
            r < t;
            ++r
          ) {
            for (var i = e[r], a = !0, o = 0; o < n.length; ++o)
              if (D.distanceSquared(i, n[o]) < 0.25 * M.linearSlopSquared) {
                a = !1;
                break;
              }
            a && n.push(D.clone(i));
          }
          if (((t = n.length), t < 3)) this._setAsBox(1, 1);
          else {
            for (var s = 0, c = n[0].x, r = 1; r < t; ++r) {
              var l = n[r].x;
              (l > c || (l === c && n[r].y < n[s].y)) && ((s = r), (c = l));
            }
            for (var u = [], d = 0, f = s; ;) {
              u[d] = f;
              for (var p = 0, o = 1; o < t; ++o)
                if (p === f) p = o;
                else {
                  var m = D.sub(n[p], n[u[d]]),
                    i = D.sub(n[o], n[u[d]]),
                    h = D.crossVec2Vec2(m, i);
                  (h < 0 && (p = o),
                    h === 0 &&
                      i.lengthSquared() > m.lengthSquared() &&
                      (p = o));
                }
              if ((++d, (f = p), p === s)) break;
            }
            if (d < 3) this._setAsBox(1, 1);
            else {
              ((this.m_count = d), (this.m_vertices = []));
              for (var r = 0; r < d; ++r) this.m_vertices[r] = n[u[r]];
              for (var r = 0; r < d; ++r) {
                var g = r,
                  _ = r + 1 < d ? r + 1 : 0,
                  v = D.sub(this.m_vertices[_], this.m_vertices[g]);
                ((this.m_normals[r] = D.crossVec2Num(v, 1)),
                  this.m_normals[r].normalize());
              }
              this.m_centroid = Vr(this.m_vertices, d);
            }
          }
        }
      }),
      (t.prototype._setAsBox = function (e, t, n, r) {
        if (
          ((this.m_vertices[0] = D.neo(e, -t)),
          (this.m_vertices[1] = D.neo(e, t)),
          (this.m_vertices[2] = D.neo(-e, t)),
          (this.m_vertices[3] = D.neo(-e, -t)),
          (this.m_normals[0] = D.neo(1, 0)),
          (this.m_normals[1] = D.neo(0, 1)),
          (this.m_normals[2] = D.neo(-1, 0)),
          (this.m_normals[3] = D.neo(0, -1)),
          (this.m_count = 4),
          n && D.isValid(n))
        ) {
          ((r ||= 0), P(this.m_centroid, n));
          var i = qe.identity();
          (i.p.setVec2(n), i.q.setAngle(r));
          for (var a = 0; a < this.m_count; ++a)
            ((this.m_vertices[a] = qe.mulVec2(i, this.m_vertices[a])),
              (this.m_normals[a] = H.mulVec2(i.q, this.m_normals[a])));
        }
      }),
      (t.prototype.testPoint = function (e, t) {
        for (var n = Le(Pr, e, t), r = 0; r < this.m_count; ++r)
          if (
            B(this.m_normals[r], n) - B(this.m_normals[r], this.m_vertices[r]) >
            0
          )
            return !1;
        return !0;
      }),
      (t.prototype.rayCast = function (e, t, n, r) {
        for (
          var i = H.mulTVec2(n.q, D.sub(t.p1, n.p)),
            a = H.mulTVec2(n.q, D.sub(t.p2, n.p)),
            o = D.sub(a, i),
            s = 0,
            c = t.maxFraction,
            l = -1,
            u = 0;
          u < this.m_count;
          ++u
        ) {
          var d = D.dot(this.m_normals[u], D.sub(this.m_vertices[u], i)),
            f = D.dot(this.m_normals[u], o);
          if (f == 0) {
            if (d < 0) return !1;
          } else
            f < 0 && d < s * f
              ? ((s = d / f), (l = u))
              : f > 0 && d < c * f && (c = d / f);
          if (c < s) return !1;
        }
        return (
          l >= 0 &&
          ((e.fraction = s), (e.normal = H.mulVec2(n.q, this.m_normals[l])), !0)
        );
      }),
      (t.prototype.computeAABB = function (e, t, n) {
        for (
          var r = 1 / 0, i = 1 / 0, a = -1 / 0, o = -1 / 0, s = 0;
          s < this.m_count;
          ++s
        ) {
          var c = V(Pr, t, this.m_vertices[s]);
          ((r = Nr(r, c.x)),
            (a = Mr(a, c.x)),
            (i = Nr(i, c.y)),
            (o = Mr(o, c.y)));
        }
        (he(e.lowerBound, r - this.m_radius, i - this.m_radius),
          he(e.upperBound, a + this.m_radius, o + this.m_radius));
      }),
      (t.prototype.computeMass = function (e, t) {
        F(Rr);
        var n = 0,
          r = 0;
        F(zr);
        for (var i = 0; i < this.m_count; ++i) _e(zr, this.m_vertices[i]);
        L(zr, 1 / this.m_count, zr);
        for (var a = 1 / 3, i = 0; i < this.m_count; ++i) {
          (I(Ir, this.m_vertices[i], zr),
            i + 1 < this.m_count
              ? I(Lr, this.m_vertices[i + 1], zr)
              : I(Lr, this.m_vertices[0], zr));
          var o = z(Ir, Lr),
            s = 0.5 * o;
          ((n += s), R(Pr, s * a, Ir, s * a, Lr), _e(Rr, Pr));
          var c = Ir.x,
            l = Ir.y,
            u = Lr.x,
            d = Lr.y,
            f = c * c + u * c + u * u,
            p = l * l + d * l + d * d;
          r += 0.25 * a * o * (f + p);
        }
        ((e.mass = t * n),
          L(Rr, 1 / n, Rr),
          ve(e.center, Rr, zr),
          (e.I = t * r),
          (e.I += e.mass * (B(e.center, e.center) - B(Rr, Rr))));
      }),
      (t.prototype.validate = function () {
        for (var e = 0; e < this.m_count; ++e) {
          var t = e,
            n = e < this.m_count - 1 ? t + 1 : 0,
            r = this.m_vertices[t];
          I(Fr, this.m_vertices[n], r);
          for (var i = 0; i < this.m_count; ++i)
            if (i != t && i != n && z(Fr, I(Pr, this.m_vertices[i], r)) < 0)
              return !1;
        }
        return !0;
      }),
      (t.prototype.computeDistanceProxy = function (e) {
        for (var t = 0; t < this.m_count; ++t)
          e.m_vertices[t] = this.m_vertices[t];
        ((e.m_vertices.length = this.m_count),
          (e.m_count = this.m_count),
          (e.m_radius = this.m_radius));
      }),
      (t.TYPE = `polygon`),
      t
    );
  })($e);
function Vr(e, t) {
  for (var n = D.zero(), r = 0, i = D.zero(), a, o = 1 / 3, a = 0; a < t; ++a) {
    var s = i,
      c = e[a],
      l = a + 1 < t ? e[a + 1] : e[0],
      u = D.sub(c, s),
      d = D.sub(l, s),
      f = 0.5 * D.crossVec2Vec2(u, d);
    ((r += f), Ce(Pr, 1, s, 1, c, 1, l), xe(n, f * o, Pr));
  }
  return (n.mul(1 / r), n);
}
var Hr = Math.sqrt,
  Ur = Math.PI,
  Wr = N(0, 0),
  Gr = (function (e) {
    m(t, e);
    function t(n, r) {
      var i = this;
      return i instanceof t
        ? ((i = e.call(this) || this),
          (i.m_type = t.TYPE),
          (i.m_p = D.zero()),
          (i.m_radius = 1),
          typeof n == `object` && D.isValid(n)
            ? (i.m_p.setVec2(n), typeof r == `number` && (i.m_radius = r))
            : typeof n == `number` && (i.m_radius = n),
          i)
        : new t(n, r);
    }
    return (
      (t.prototype._serialize = function () {
        return { type: this.m_type, p: this.m_p, radius: this.m_radius };
      }),
      (t._deserialize = function (e) {
        return new t(e.p, e.radius);
      }),
      (t.prototype._reset = function () {}),
      (t.prototype.getType = function () {
        return this.m_type;
      }),
      (t.prototype.getRadius = function () {
        return this.m_radius;
      }),
      (t.prototype.getCenter = function () {
        return this.m_p;
      }),
      (t.prototype._clone = function () {
        var e = new t();
        return (
          (e.m_type = this.m_type),
          (e.m_radius = this.m_radius),
          (e.m_p = this.m_p.clone()),
          e
        );
      }),
      (t.prototype.getChildCount = function () {
        return 1;
      }),
      (t.prototype.testPoint = function (e, t) {
        return Ae(t, V(Wr, e, this.m_p)) <= this.m_radius * this.m_radius;
      }),
      (t.prototype.rayCast = function (e, t, n, r) {
        var i = D.add(n.p, H.mulVec2(n.q, this.m_p)),
          a = D.sub(t.p1, i),
          o = D.dot(a, a) - this.m_radius * this.m_radius,
          s = D.sub(t.p2, t.p1),
          c = D.dot(a, s),
          l = D.dot(s, s),
          u = c * c - l * o;
        if (u < 0 || l < v) return !1;
        var d = -(c + Hr(u));
        return (
          0 <= d &&
          d <= t.maxFraction * l &&
          ((d /= l),
          (e.fraction = d),
          (e.normal = D.add(a, D.mulNumVec2(d, s))),
          e.normal.normalize(),
          !0)
        );
      }),
      (t.prototype.computeAABB = function (e, t, n) {
        var r = V(Wr, t, this.m_p);
        (he(e.lowerBound, r.x - this.m_radius, r.y - this.m_radius),
          he(e.upperBound, r.x + this.m_radius, r.y + this.m_radius));
      }),
      (t.prototype.computeMass = function (e, t) {
        ((e.mass = t * Ur * this.m_radius * this.m_radius),
          P(e.center, this.m_p),
          (e.I =
            e.mass * (0.5 * this.m_radius * this.m_radius + Oe(this.m_p))));
      }),
      (t.prototype.computeDistanceProxy = function (e) {
        ((e.m_vertices[0] = this.m_p),
          (e.m_vertices.length = 1),
          (e.m_count = 1),
          (e.m_radius = this.m_radius));
      }),
      (t.TYPE = `circle`),
      t
    );
  })($e),
  Kr = Math.abs,
  qr = Math.PI,
  Jr = { frequencyHz: 0, dampingRatio: 0 },
  Yr = (function (e) {
    m(t, e);
    function t(n, r, i, a, o) {
      var s = this;
      if (!(s instanceof t)) return new t(n, r, i, a, o);
      if (i && a && `m_type` in a && `x` in i && `y` in i) {
        var c = i;
        ((i = a), (a = c));
      }
      return (
        (n = g(n, Jr)),
        (s = e.call(this, n, r, i) || this),
        (r = s.m_bodyA),
        (i = s.m_bodyB),
        (s.m_type = t.TYPE),
        (s.m_localAnchorA = D.clone(
          a ? r.getLocalPoint(a) : n.localAnchorA || D.zero(),
        )),
        (s.m_localAnchorB = D.clone(
          o ? i.getLocalPoint(o) : n.localAnchorB || D.zero(),
        )),
        (s.m_length = Number.isFinite(n.length)
          ? n.length
          : D.distance(
              r.getWorldPoint(s.m_localAnchorA),
              i.getWorldPoint(s.m_localAnchorB),
            )),
        (s.m_frequencyHz = n.frequencyHz),
        (s.m_dampingRatio = n.dampingRatio),
        (s.m_impulse = 0),
        (s.m_gamma = 0),
        (s.m_bias = 0),
        s
      );
    }
    return (
      (t.prototype._serialize = function () {
        return {
          type: this.m_type,
          bodyA: this.m_bodyA,
          bodyB: this.m_bodyB,
          collideConnected: this.m_collideConnected,
          frequencyHz: this.m_frequencyHz,
          dampingRatio: this.m_dampingRatio,
          localAnchorA: this.m_localAnchorA,
          localAnchorB: this.m_localAnchorB,
          length: this.m_length,
          impulse: this.m_impulse,
          gamma: this.m_gamma,
          bias: this.m_bias,
        };
      }),
      (t._deserialize = function (e, n, r) {
        return (
          (e = h({}, e)),
          (e.bodyA = r(U, e.bodyA, n)),
          (e.bodyB = r(U, e.bodyB, n)),
          new t(e)
        );
      }),
      (t.prototype._reset = function (e) {
        (e.anchorA
          ? this.m_localAnchorA.setVec2(this.m_bodyA.getLocalPoint(e.anchorA))
          : e.localAnchorA && this.m_localAnchorA.setVec2(e.localAnchorA),
          e.anchorB
            ? this.m_localAnchorB.setVec2(this.m_bodyB.getLocalPoint(e.anchorB))
            : e.localAnchorB && this.m_localAnchorB.setVec2(e.localAnchorB),
          e.length > 0
            ? (this.m_length = +e.length)
            : e.length < 0 ||
              ((e.anchorA || e.anchorA || e.anchorA || e.anchorA) &&
                (this.m_length = D.distance(
                  this.m_bodyA.getWorldPoint(this.m_localAnchorA),
                  this.m_bodyB.getWorldPoint(this.m_localAnchorB),
                ))),
          Number.isFinite(e.frequencyHz) &&
            (this.m_frequencyHz = e.frequencyHz),
          Number.isFinite(e.dampingRatio) &&
            (this.m_dampingRatio = e.dampingRatio));
      }),
      (t.prototype.getLocalAnchorA = function () {
        return this.m_localAnchorA;
      }),
      (t.prototype.getLocalAnchorB = function () {
        return this.m_localAnchorB;
      }),
      (t.prototype.setLength = function (e) {
        this.m_length = e;
      }),
      (t.prototype.getLength = function () {
        return this.m_length;
      }),
      (t.prototype.setFrequency = function (e) {
        this.m_frequencyHz = e;
      }),
      (t.prototype.getFrequency = function () {
        return this.m_frequencyHz;
      }),
      (t.prototype.setDampingRatio = function (e) {
        this.m_dampingRatio = e;
      }),
      (t.prototype.getDampingRatio = function () {
        return this.m_dampingRatio;
      }),
      (t.prototype.getAnchorA = function () {
        return this.m_bodyA.getWorldPoint(this.m_localAnchorA);
      }),
      (t.prototype.getAnchorB = function () {
        return this.m_bodyB.getWorldPoint(this.m_localAnchorB);
      }),
      (t.prototype.getReactionForce = function (e) {
        return D.mulNumVec2(this.m_impulse, this.m_u).mul(e);
      }),
      (t.prototype.getReactionTorque = function (e) {
        return 0;
      }),
      (t.prototype.initVelocityConstraints = function (e) {
        ((this.m_localCenterA = this.m_bodyA.m_sweep.localCenter),
          (this.m_localCenterB = this.m_bodyB.m_sweep.localCenter),
          (this.m_invMassA = this.m_bodyA.m_invMass),
          (this.m_invMassB = this.m_bodyB.m_invMass),
          (this.m_invIA = this.m_bodyA.m_invI),
          (this.m_invIB = this.m_bodyB.m_invI));
        var t = this.m_bodyA.c_position.c,
          n = this.m_bodyA.c_position.a,
          r = this.m_bodyA.c_velocity.v,
          i = this.m_bodyA.c_velocity.w,
          a = this.m_bodyB.c_position.c,
          o = this.m_bodyB.c_position.a,
          s = this.m_bodyB.c_velocity.v,
          c = this.m_bodyB.c_velocity.w,
          l = H.neo(n),
          u = H.neo(o);
        ((this.m_rA = H.mulVec2(
          l,
          D.sub(this.m_localAnchorA, this.m_localCenterA),
        )),
          (this.m_rB = H.mulVec2(
            u,
            D.sub(this.m_localAnchorB, this.m_localCenterB),
          )),
          (this.m_u = D.sub(D.add(a, this.m_rB), D.add(t, this.m_rA))));
        var d = this.m_u.length();
        d > M.linearSlop ? this.m_u.mul(1 / d) : this.m_u.setNum(0, 0);
        var f = D.crossVec2Vec2(this.m_rA, this.m_u),
          p = D.crossVec2Vec2(this.m_rB, this.m_u),
          m =
            this.m_invMassA +
            this.m_invIA * f * f +
            this.m_invMassB +
            this.m_invIB * p * p;
        if (((this.m_mass = m == 0 ? 0 : 1 / m), this.m_frequencyHz > 0)) {
          var h = d - this.m_length,
            g = 2 * qr * this.m_frequencyHz,
            _ = 2 * this.m_mass * this.m_dampingRatio * g,
            v = this.m_mass * g * g,
            y = e.dt;
          ((this.m_gamma = y * (_ + y * v)),
            (this.m_gamma = this.m_gamma == 0 ? 0 : 1 / this.m_gamma),
            (this.m_bias = h * y * v * this.m_gamma),
            (m += this.m_gamma),
            (this.m_mass = m == 0 ? 0 : 1 / m));
        } else ((this.m_gamma = 0), (this.m_bias = 0));
        if (e.warmStarting) {
          this.m_impulse *= e.dtRatio;
          var b = D.mulNumVec2(this.m_impulse, this.m_u);
          (r.subMul(this.m_invMassA, b),
            (i -= this.m_invIA * D.crossVec2Vec2(this.m_rA, b)),
            s.addMul(this.m_invMassB, b),
            (c += this.m_invIB * D.crossVec2Vec2(this.m_rB, b)));
        } else this.m_impulse = 0;
        (this.m_bodyA.c_velocity.v.setVec2(r),
          (this.m_bodyA.c_velocity.w = i),
          this.m_bodyB.c_velocity.v.setVec2(s),
          (this.m_bodyB.c_velocity.w = c));
      }),
      (t.prototype.solveVelocityConstraints = function (e) {
        var t = this.m_bodyA.c_velocity.v,
          n = this.m_bodyA.c_velocity.w,
          r = this.m_bodyB.c_velocity.v,
          i = this.m_bodyB.c_velocity.w,
          a = D.add(t, D.crossNumVec2(n, this.m_rA)),
          o = D.add(r, D.crossNumVec2(i, this.m_rB)),
          s = D.dot(this.m_u, o) - D.dot(this.m_u, a),
          c = -this.m_mass * (s + this.m_bias + this.m_gamma * this.m_impulse);
        this.m_impulse += c;
        var l = D.mulNumVec2(c, this.m_u);
        (t.subMul(this.m_invMassA, l),
          (n -= this.m_invIA * D.crossVec2Vec2(this.m_rA, l)),
          r.addMul(this.m_invMassB, l),
          (i += this.m_invIB * D.crossVec2Vec2(this.m_rB, l)),
          this.m_bodyA.c_velocity.v.setVec2(t),
          (this.m_bodyA.c_velocity.w = n),
          this.m_bodyB.c_velocity.v.setVec2(r),
          (this.m_bodyB.c_velocity.w = i));
      }),
      (t.prototype.solvePositionConstraints = function (e) {
        if (this.m_frequencyHz > 0) return !0;
        var t = this.m_bodyA.c_position.c,
          n = this.m_bodyA.c_position.a,
          r = this.m_bodyB.c_position.c,
          i = this.m_bodyB.c_position.a,
          a = H.neo(n),
          o = H.neo(i),
          s = H.mulSub(a, this.m_localAnchorA, this.m_localCenterA),
          c = H.mulSub(o, this.m_localAnchorB, this.m_localCenterB),
          l = D.sub(D.add(r, c), D.add(t, s)),
          u = x(
            l.normalize() - this.m_length,
            -M.maxLinearCorrection,
            M.maxLinearCorrection,
          ),
          d = -this.m_mass * u,
          f = D.mulNumVec2(d, l);
        return (
          t.subMul(this.m_invMassA, f),
          (n -= this.m_invIA * D.crossVec2Vec2(s, f)),
          r.addMul(this.m_invMassB, f),
          (i += this.m_invIB * D.crossVec2Vec2(c, f)),
          this.m_bodyA.c_position.c.setVec2(t),
          (this.m_bodyA.c_position.a = n),
          this.m_bodyB.c_position.c.setVec2(r),
          (this.m_bodyB.c_position.a = i),
          Kr(u) < M.linearSlop
        );
      }),
      (t.TYPE = `distance-joint`),
      t
    );
  })(gt),
  Xr = { maxForce: 0, maxTorque: 0 },
  Zr = (function (e) {
    m(t, e);
    function t(n, r, i, a) {
      var o = this;
      return o instanceof t
        ? ((n = g(n, Xr)),
          (o = e.call(this, n, r, i) || this),
          (r = o.m_bodyA),
          (i = o.m_bodyB),
          (o.m_type = t.TYPE),
          (o.m_localAnchorA = D.clone(
            a ? r.getLocalPoint(a) : n.localAnchorA || D.zero(),
          )),
          (o.m_localAnchorB = D.clone(
            a ? i.getLocalPoint(a) : n.localAnchorB || D.zero(),
          )),
          (o.m_linearImpulse = D.zero()),
          (o.m_angularImpulse = 0),
          (o.m_maxForce = n.maxForce),
          (o.m_maxTorque = n.maxTorque),
          o)
        : new t(n, r, i, a);
    }
    return (
      (t.prototype._serialize = function () {
        return {
          type: this.m_type,
          bodyA: this.m_bodyA,
          bodyB: this.m_bodyB,
          collideConnected: this.m_collideConnected,
          maxForce: this.m_maxForce,
          maxTorque: this.m_maxTorque,
          localAnchorA: this.m_localAnchorA,
          localAnchorB: this.m_localAnchorB,
        };
      }),
      (t._deserialize = function (e, n, r) {
        return (
          (e = h({}, e)),
          (e.bodyA = r(U, e.bodyA, n)),
          (e.bodyB = r(U, e.bodyB, n)),
          new t(e)
        );
      }),
      (t.prototype._reset = function (e) {
        (e.anchorA
          ? this.m_localAnchorA.setVec2(this.m_bodyA.getLocalPoint(e.anchorA))
          : e.localAnchorA && this.m_localAnchorA.setVec2(e.localAnchorA),
          e.anchorB
            ? this.m_localAnchorB.setVec2(this.m_bodyB.getLocalPoint(e.anchorB))
            : e.localAnchorB && this.m_localAnchorB.setVec2(e.localAnchorB),
          Number.isFinite(e.maxForce) && (this.m_maxForce = e.maxForce),
          Number.isFinite(e.maxTorque) && (this.m_maxTorque = e.maxTorque));
      }),
      (t.prototype.getLocalAnchorA = function () {
        return this.m_localAnchorA;
      }),
      (t.prototype.getLocalAnchorB = function () {
        return this.m_localAnchorB;
      }),
      (t.prototype.setMaxForce = function (e) {
        this.m_maxForce = e;
      }),
      (t.prototype.getMaxForce = function () {
        return this.m_maxForce;
      }),
      (t.prototype.setMaxTorque = function (e) {
        this.m_maxTorque = e;
      }),
      (t.prototype.getMaxTorque = function () {
        return this.m_maxTorque;
      }),
      (t.prototype.getAnchorA = function () {
        return this.m_bodyA.getWorldPoint(this.m_localAnchorA);
      }),
      (t.prototype.getAnchorB = function () {
        return this.m_bodyB.getWorldPoint(this.m_localAnchorB);
      }),
      (t.prototype.getReactionForce = function (e) {
        return D.mulNumVec2(e, this.m_linearImpulse);
      }),
      (t.prototype.getReactionTorque = function (e) {
        return e * this.m_angularImpulse;
      }),
      (t.prototype.initVelocityConstraints = function (e) {
        ((this.m_localCenterA = this.m_bodyA.m_sweep.localCenter),
          (this.m_localCenterB = this.m_bodyB.m_sweep.localCenter),
          (this.m_invMassA = this.m_bodyA.m_invMass),
          (this.m_invMassB = this.m_bodyB.m_invMass),
          (this.m_invIA = this.m_bodyA.m_invI),
          (this.m_invIB = this.m_bodyB.m_invI));
        var t = this.m_bodyA.c_position.a,
          n = this.m_bodyA.c_velocity.v,
          r = this.m_bodyA.c_velocity.w,
          i = this.m_bodyB.c_position.a,
          a = this.m_bodyB.c_velocity.v,
          o = this.m_bodyB.c_velocity.w,
          s = H.neo(t),
          c = H.neo(i);
        ((this.m_rA = H.mulVec2(
          s,
          D.sub(this.m_localAnchorA, this.m_localCenterA),
        )),
          (this.m_rB = H.mulVec2(
            c,
            D.sub(this.m_localAnchorB, this.m_localCenterB),
          )));
        var l = this.m_invMassA,
          u = this.m_invMassB,
          d = this.m_invIA,
          f = this.m_invIB,
          p = new Sn();
        if (
          ((p.ex.x =
            l +
            u +
            d * this.m_rA.y * this.m_rA.y +
            f * this.m_rB.y * this.m_rB.y),
          (p.ex.y =
            -d * this.m_rA.x * this.m_rA.y - f * this.m_rB.x * this.m_rB.y),
          (p.ey.x = p.ex.y),
          (p.ey.y =
            l +
            u +
            d * this.m_rA.x * this.m_rA.x +
            f * this.m_rB.x * this.m_rB.x),
          (this.m_linearMass = p.getInverse()),
          (this.m_angularMass = d + f),
          this.m_angularMass > 0 &&
            (this.m_angularMass = 1 / this.m_angularMass),
          e.warmStarting)
        ) {
          (this.m_linearImpulse.mul(e.dtRatio),
            (this.m_angularImpulse *= e.dtRatio));
          var m = D.neo(this.m_linearImpulse.x, this.m_linearImpulse.y);
          (n.subMul(l, m),
            (r -= d * (D.crossVec2Vec2(this.m_rA, m) + this.m_angularImpulse)),
            a.addMul(u, m),
            (o += f * (D.crossVec2Vec2(this.m_rB, m) + this.m_angularImpulse)));
        } else (this.m_linearImpulse.setZero(), (this.m_angularImpulse = 0));
        ((this.m_bodyA.c_velocity.v = n),
          (this.m_bodyA.c_velocity.w = r),
          (this.m_bodyB.c_velocity.v = a),
          (this.m_bodyB.c_velocity.w = o));
      }),
      (t.prototype.solveVelocityConstraints = function (e) {
        var t = this.m_bodyA.c_velocity.v,
          n = this.m_bodyA.c_velocity.w,
          r = this.m_bodyB.c_velocity.v,
          i = this.m_bodyB.c_velocity.w,
          a = this.m_invMassA,
          o = this.m_invMassB,
          s = this.m_invIA,
          c = this.m_invIB,
          l = e.dt,
          u = i - n,
          d = -this.m_angularMass * u,
          f = this.m_angularImpulse,
          p = l * this.m_maxTorque;
        ((this.m_angularImpulse = x(this.m_angularImpulse + d, -p, p)),
          (d = this.m_angularImpulse - f),
          (n -= s * d),
          (i += c * d));
        var u = D.sub(
            D.add(r, D.crossNumVec2(i, this.m_rB)),
            D.add(t, D.crossNumVec2(n, this.m_rA)),
          ),
          d = D.neg(Sn.mulVec2(this.m_linearMass, u)),
          f = this.m_linearImpulse;
        this.m_linearImpulse.add(d);
        var p = l * this.m_maxForce;
        (this.m_linearImpulse.lengthSquared() > p * p &&
          (this.m_linearImpulse.normalize(), this.m_linearImpulse.mul(p)),
          (d = D.sub(this.m_linearImpulse, f)),
          t.subMul(a, d),
          (n -= s * D.crossVec2Vec2(this.m_rA, d)),
          r.addMul(o, d),
          (i += c * D.crossVec2Vec2(this.m_rB, d)),
          (this.m_bodyA.c_velocity.v = t),
          (this.m_bodyA.c_velocity.w = n),
          (this.m_bodyB.c_velocity.v = r),
          (this.m_bodyB.c_velocity.w = i));
      }),
      (t.prototype.solvePositionConstraints = function (e) {
        return !0;
      }),
      (t.TYPE = `friction-joint`),
      t
    );
  })(gt),
  Qr = (function () {
    function e(e, t, n) {
      typeof e == `object` && e
        ? ((this.ex = q.clone(e)),
          (this.ey = q.clone(t)),
          (this.ez = q.clone(n)))
        : ((this.ex = q.zero()), (this.ey = q.zero()), (this.ez = q.zero()));
    }
    return (
      (e.prototype.toString = function () {
        return JSON.stringify(this);
      }),
      (e.isValid = function (e) {
        return (
          e != null && q.isValid(e.ex) && q.isValid(e.ey) && q.isValid(e.ez)
        );
      }),
      (e.assert = function (e) {}),
      (e.prototype.setZero = function () {
        return (this.ex.setZero(), this.ey.setZero(), this.ez.setZero(), this);
      }),
      (e.prototype.solve33 = function (e) {
        var t = this.ey.y * this.ez.z - this.ey.z * this.ez.y,
          n = this.ey.z * this.ez.x - this.ey.x * this.ez.z,
          r = this.ey.x * this.ez.y - this.ey.y * this.ez.x,
          i = this.ex.x * t + this.ex.y * n + this.ex.z * r;
        i !== 0 && (i = 1 / i);
        var a = new q();
        return (
          (t = this.ey.y * this.ez.z - this.ey.z * this.ez.y),
          (n = this.ey.z * this.ez.x - this.ey.x * this.ez.z),
          (r = this.ey.x * this.ez.y - this.ey.y * this.ez.x),
          (a.x = i * (e.x * t + e.y * n + e.z * r)),
          (t = e.y * this.ez.z - e.z * this.ez.y),
          (n = e.z * this.ez.x - e.x * this.ez.z),
          (r = e.x * this.ez.y - e.y * this.ez.x),
          (a.y = i * (this.ex.x * t + this.ex.y * n + this.ex.z * r)),
          (t = this.ey.y * e.z - this.ey.z * e.y),
          (n = this.ey.z * e.x - this.ey.x * e.z),
          (r = this.ey.x * e.y - this.ey.y * e.x),
          (a.z = i * (this.ex.x * t + this.ex.y * n + this.ex.z * r)),
          a
        );
      }),
      (e.prototype.solve22 = function (e) {
        var t = this.ex.x,
          n = this.ey.x,
          r = this.ex.y,
          i = this.ey.y,
          a = t * i - n * r;
        a !== 0 && (a = 1 / a);
        var o = D.zero();
        return (
          (o.x = a * (i * e.x - n * e.y)),
          (o.y = a * (t * e.y - r * e.x)),
          o
        );
      }),
      (e.prototype.getInverse22 = function (e) {
        var t = this.ex.x,
          n = this.ey.x,
          r = this.ex.y,
          i = this.ey.y,
          a = t * i - n * r;
        (a !== 0 && (a = 1 / a),
          (e.ex.x = a * i),
          (e.ey.x = -a * n),
          (e.ex.z = 0),
          (e.ex.y = -a * r),
          (e.ey.y = a * t),
          (e.ey.z = 0),
          (e.ez.x = 0),
          (e.ez.y = 0),
          (e.ez.z = 0));
      }),
      (e.prototype.getSymInverse33 = function (e) {
        var t = q.dot(this.ex, q.cross(this.ey, this.ez));
        t !== 0 && (t = 1 / t);
        var n = this.ex.x,
          r = this.ey.x,
          i = this.ez.x,
          a = this.ey.y,
          o = this.ez.y,
          s = this.ez.z;
        ((e.ex.x = t * (a * s - o * o)),
          (e.ex.y = t * (i * o - r * s)),
          (e.ex.z = t * (r * o - i * a)),
          (e.ey.x = e.ex.y),
          (e.ey.y = t * (n * s - i * i)),
          (e.ey.z = t * (i * r - n * o)),
          (e.ez.x = e.ex.z),
          (e.ez.y = e.ey.z),
          (e.ez.z = t * (n * a - r * r)));
      }),
      (e.mul = function (e, t) {
        if (t && `z` in t && `y` in t && `x` in t) {
          var n = e.ex.x * t.x + e.ey.x * t.y + e.ez.x * t.z,
            r = e.ex.y * t.x + e.ey.y * t.y + e.ez.y * t.z;
          return new q(n, r, e.ex.z * t.x + e.ey.z * t.y + e.ez.z * t.z);
        }
        if (t && `y` in t && `x` in t) {
          var n = e.ex.x * t.x + e.ey.x * t.y,
            r = e.ex.y * t.x + e.ey.y * t.y;
          return D.neo(n, r);
        }
      }),
      (e.mulVec3 = function (e, t) {
        return new q(
          e.ex.x * t.x + e.ey.x * t.y + e.ez.x * t.z,
          e.ex.y * t.x + e.ey.y * t.y + e.ez.y * t.z,
          e.ex.z * t.x + e.ey.z * t.y + e.ez.z * t.z,
        );
      }),
      (e.mulVec2 = function (e, t) {
        var n = e.ex.x * t.x + e.ey.x * t.y,
          r = e.ex.y * t.x + e.ey.y * t.y;
        return D.neo(n, r);
      }),
      (e.add = function (t, n) {
        return new e(q.add(t.ex, n.ex), q.add(t.ey, n.ey), q.add(t.ez, n.ez));
      }),
      e
    );
  })(),
  $r = Math.abs,
  ei;
(function (e) {
  ((e[(e.inactiveLimit = 0)] = `inactiveLimit`),
    (e[(e.atLowerLimit = 1)] = `atLowerLimit`),
    (e[(e.atUpperLimit = 2)] = `atUpperLimit`),
    (e[(e.equalLimits = 3)] = `equalLimits`));
})((ei ||= {}));
var ti = {
    lowerAngle: 0,
    upperAngle: 0,
    maxMotorTorque: 0,
    motorSpeed: 0,
    enableLimit: !1,
    enableMotor: !1,
  },
  ni = (function (e) {
    m(t, e);
    function t(n, r, i, a) {
      var o = this;
      return o instanceof t
        ? ((n ??= {}),
          (o = e.call(this, n, r, i) || this),
          (r = o.m_bodyA),
          (i = o.m_bodyB),
          (o.m_mass = new Qr()),
          (o.m_limitState = ei.inactiveLimit),
          (o.m_type = t.TYPE),
          D.isValid(a)
            ? (o.m_localAnchorA = r.getLocalPoint(a))
            : D.isValid(n.localAnchorA)
              ? (o.m_localAnchorA = D.clone(n.localAnchorA))
              : (o.m_localAnchorA = D.zero()),
          D.isValid(a)
            ? (o.m_localAnchorB = i.getLocalPoint(a))
            : D.isValid(n.localAnchorB)
              ? (o.m_localAnchorB = D.clone(n.localAnchorB))
              : (o.m_localAnchorB = D.zero()),
          Number.isFinite(n.referenceAngle)
            ? (o.m_referenceAngle = n.referenceAngle)
            : (o.m_referenceAngle = i.getAngle() - r.getAngle()),
          (o.m_impulse = new q()),
          (o.m_motorImpulse = 0),
          (o.m_lowerAngle = n.lowerAngle ?? ti.lowerAngle),
          (o.m_upperAngle = n.upperAngle ?? ti.upperAngle),
          (o.m_maxMotorTorque = n.maxMotorTorque ?? ti.maxMotorTorque),
          (o.m_motorSpeed = n.motorSpeed ?? ti.motorSpeed),
          (o.m_enableLimit = n.enableLimit ?? ti.enableLimit),
          (o.m_enableMotor = n.enableMotor ?? ti.enableMotor),
          o)
        : new t(n, r, i, a);
    }
    return (
      (t.prototype._serialize = function () {
        return {
          type: this.m_type,
          bodyA: this.m_bodyA,
          bodyB: this.m_bodyB,
          collideConnected: this.m_collideConnected,
          lowerAngle: this.m_lowerAngle,
          upperAngle: this.m_upperAngle,
          maxMotorTorque: this.m_maxMotorTorque,
          motorSpeed: this.m_motorSpeed,
          enableLimit: this.m_enableLimit,
          enableMotor: this.m_enableMotor,
          localAnchorA: this.m_localAnchorA,
          localAnchorB: this.m_localAnchorB,
          referenceAngle: this.m_referenceAngle,
        };
      }),
      (t._deserialize = function (e, n, r) {
        return (
          (e = h({}, e)),
          (e.bodyA = r(U, e.bodyA, n)),
          (e.bodyB = r(U, e.bodyB, n)),
          new t(e)
        );
      }),
      (t.prototype._reset = function (e) {
        (e.anchorA
          ? this.m_localAnchorA.setVec2(this.m_bodyA.getLocalPoint(e.anchorA))
          : e.localAnchorA && this.m_localAnchorA.setVec2(e.localAnchorA),
          e.anchorB
            ? this.m_localAnchorB.setVec2(this.m_bodyB.getLocalPoint(e.anchorB))
            : e.localAnchorB && this.m_localAnchorB.setVec2(e.localAnchorB),
          Number.isFinite(e.referenceAngle) &&
            (this.m_referenceAngle = e.referenceAngle),
          e.enableLimit !== void 0 && (this.m_enableLimit = e.enableLimit),
          Number.isFinite(e.lowerAngle) && (this.m_lowerAngle = e.lowerAngle),
          Number.isFinite(e.upperAngle) && (this.m_upperAngle = e.upperAngle),
          Number.isFinite(e.maxMotorTorque) &&
            (this.m_maxMotorTorque = e.maxMotorTorque),
          Number.isFinite(e.motorSpeed) && (this.m_motorSpeed = e.motorSpeed),
          e.enableMotor !== void 0 && (this.m_enableMotor = e.enableMotor));
      }),
      (t.prototype.getLocalAnchorA = function () {
        return this.m_localAnchorA;
      }),
      (t.prototype.getLocalAnchorB = function () {
        return this.m_localAnchorB;
      }),
      (t.prototype.getReferenceAngle = function () {
        return this.m_referenceAngle;
      }),
      (t.prototype.getJointAngle = function () {
        var e = this.m_bodyA;
        return this.m_bodyB.m_sweep.a - e.m_sweep.a - this.m_referenceAngle;
      }),
      (t.prototype.getJointSpeed = function () {
        var e = this.m_bodyA;
        return this.m_bodyB.m_angularVelocity - e.m_angularVelocity;
      }),
      (t.prototype.isMotorEnabled = function () {
        return this.m_enableMotor;
      }),
      (t.prototype.enableMotor = function (e) {
        e != this.m_enableMotor &&
          (this.m_bodyA.setAwake(!0),
          this.m_bodyB.setAwake(!0),
          (this.m_enableMotor = e));
      }),
      (t.prototype.getMotorTorque = function (e) {
        return e * this.m_motorImpulse;
      }),
      (t.prototype.setMotorSpeed = function (e) {
        e != this.m_motorSpeed &&
          (this.m_bodyA.setAwake(!0),
          this.m_bodyB.setAwake(!0),
          (this.m_motorSpeed = e));
      }),
      (t.prototype.getMotorSpeed = function () {
        return this.m_motorSpeed;
      }),
      (t.prototype.setMaxMotorTorque = function (e) {
        e != this.m_maxMotorTorque &&
          (this.m_bodyA.setAwake(!0),
          this.m_bodyB.setAwake(!0),
          (this.m_maxMotorTorque = e));
      }),
      (t.prototype.getMaxMotorTorque = function () {
        return this.m_maxMotorTorque;
      }),
      (t.prototype.isLimitEnabled = function () {
        return this.m_enableLimit;
      }),
      (t.prototype.enableLimit = function (e) {
        e != this.m_enableLimit &&
          (this.m_bodyA.setAwake(!0),
          this.m_bodyB.setAwake(!0),
          (this.m_enableLimit = e),
          (this.m_impulse.z = 0));
      }),
      (t.prototype.getLowerLimit = function () {
        return this.m_lowerAngle;
      }),
      (t.prototype.getUpperLimit = function () {
        return this.m_upperAngle;
      }),
      (t.prototype.setLimits = function (e, t) {
        (e != this.m_lowerAngle || t != this.m_upperAngle) &&
          (this.m_bodyA.setAwake(!0),
          this.m_bodyB.setAwake(!0),
          (this.m_impulse.z = 0),
          (this.m_lowerAngle = e),
          (this.m_upperAngle = t));
      }),
      (t.prototype.getAnchorA = function () {
        return this.m_bodyA.getWorldPoint(this.m_localAnchorA);
      }),
      (t.prototype.getAnchorB = function () {
        return this.m_bodyB.getWorldPoint(this.m_localAnchorB);
      }),
      (t.prototype.getReactionForce = function (e) {
        return D.neo(this.m_impulse.x, this.m_impulse.y).mul(e);
      }),
      (t.prototype.getReactionTorque = function (e) {
        return e * this.m_impulse.z;
      }),
      (t.prototype.initVelocityConstraints = function (e) {
        ((this.m_localCenterA = this.m_bodyA.m_sweep.localCenter),
          (this.m_localCenterB = this.m_bodyB.m_sweep.localCenter),
          (this.m_invMassA = this.m_bodyA.m_invMass),
          (this.m_invMassB = this.m_bodyB.m_invMass),
          (this.m_invIA = this.m_bodyA.m_invI),
          (this.m_invIB = this.m_bodyB.m_invI));
        var t = this.m_bodyA.c_position.a,
          n = this.m_bodyA.c_velocity.v,
          r = this.m_bodyA.c_velocity.w,
          i = this.m_bodyB.c_position.a,
          a = this.m_bodyB.c_velocity.v,
          o = this.m_bodyB.c_velocity.w,
          s = H.neo(t),
          c = H.neo(i);
        ((this.m_rA = H.mulVec2(
          s,
          D.sub(this.m_localAnchorA, this.m_localCenterA),
        )),
          (this.m_rB = H.mulVec2(
            c,
            D.sub(this.m_localAnchorB, this.m_localCenterB),
          )));
        var l = this.m_invMassA,
          u = this.m_invMassB,
          d = this.m_invIA,
          f = this.m_invIB,
          p = d + f === 0;
        if (
          ((this.m_mass.ex.x =
            l +
            u +
            this.m_rA.y * this.m_rA.y * d +
            this.m_rB.y * this.m_rB.y * f),
          (this.m_mass.ey.x =
            -this.m_rA.y * this.m_rA.x * d - this.m_rB.y * this.m_rB.x * f),
          (this.m_mass.ez.x = -this.m_rA.y * d - this.m_rB.y * f),
          (this.m_mass.ex.y = this.m_mass.ey.x),
          (this.m_mass.ey.y =
            l +
            u +
            this.m_rA.x * this.m_rA.x * d +
            this.m_rB.x * this.m_rB.x * f),
          (this.m_mass.ez.y = this.m_rA.x * d + this.m_rB.x * f),
          (this.m_mass.ex.z = this.m_mass.ez.x),
          (this.m_mass.ey.z = this.m_mass.ez.y),
          (this.m_mass.ez.z = d + f),
          (this.m_motorMass = d + f),
          this.m_motorMass > 0 && (this.m_motorMass = 1 / this.m_motorMass),
          (this.m_enableMotor == 0 || p) && (this.m_motorImpulse = 0),
          this.m_enableLimit && p == 0)
        ) {
          var m = i - t - this.m_referenceAngle;
          $r(this.m_upperAngle - this.m_lowerAngle) < 2 * M.angularSlop
            ? (this.m_limitState = ei.equalLimits)
            : m <= this.m_lowerAngle
              ? (this.m_limitState != ei.atLowerLimit && (this.m_impulse.z = 0),
                (this.m_limitState = ei.atLowerLimit))
              : m >= this.m_upperAngle
                ? (this.m_limitState != ei.atUpperLimit &&
                    (this.m_impulse.z = 0),
                  (this.m_limitState = ei.atUpperLimit))
                : ((this.m_limitState = ei.inactiveLimit),
                  (this.m_impulse.z = 0));
        } else this.m_limitState = ei.inactiveLimit;
        if (e.warmStarting) {
          (this.m_impulse.mul(e.dtRatio), (this.m_motorImpulse *= e.dtRatio));
          var h = D.neo(this.m_impulse.x, this.m_impulse.y);
          (n.subMul(l, h),
            (r -=
              d *
              (D.crossVec2Vec2(this.m_rA, h) +
                this.m_motorImpulse +
                this.m_impulse.z)),
            a.addMul(u, h),
            (o +=
              f *
              (D.crossVec2Vec2(this.m_rB, h) +
                this.m_motorImpulse +
                this.m_impulse.z)));
        } else (this.m_impulse.setZero(), (this.m_motorImpulse = 0));
        ((this.m_bodyA.c_velocity.v = n),
          (this.m_bodyA.c_velocity.w = r),
          (this.m_bodyB.c_velocity.v = a),
          (this.m_bodyB.c_velocity.w = o));
      }),
      (t.prototype.solveVelocityConstraints = function (e) {
        var t = this.m_bodyA.c_velocity.v,
          n = this.m_bodyA.c_velocity.w,
          r = this.m_bodyB.c_velocity.v,
          i = this.m_bodyB.c_velocity.w,
          a = this.m_invMassA,
          o = this.m_invMassB,
          s = this.m_invIA,
          c = this.m_invIB,
          l = s + c === 0;
        if (
          this.m_enableMotor &&
          this.m_limitState != ei.equalLimits &&
          l == 0
        ) {
          var u = i - n - this.m_motorSpeed,
            d = -this.m_motorMass * u,
            f = this.m_motorImpulse,
            p = e.dt * this.m_maxMotorTorque;
          ((this.m_motorImpulse = x(this.m_motorImpulse + d, -p, p)),
            (d = this.m_motorImpulse - f),
            (n -= s * d),
            (i += c * d));
        }
        if (
          this.m_enableLimit &&
          this.m_limitState != ei.inactiveLimit &&
          l == 0
        ) {
          var m = D.zero();
          (m.addCombine(1, r, 1, D.crossNumVec2(i, this.m_rB)),
            m.subCombine(1, t, 1, D.crossNumVec2(n, this.m_rA)));
          var h = i - n,
            u = new q(m.x, m.y, h),
            d = q.neg(this.m_mass.solve33(u));
          if (this.m_limitState == ei.equalLimits) this.m_impulse.add(d);
          else if (this.m_limitState == ei.atLowerLimit) {
            var g = this.m_impulse.z + d.z;
            if (g < 0) {
              var _ = D.combine(
                  -1,
                  m,
                  this.m_impulse.z,
                  D.neo(this.m_mass.ez.x, this.m_mass.ez.y),
                ),
                v = this.m_mass.solve22(_);
              ((d.x = v.x),
                (d.y = v.y),
                (d.z = -this.m_impulse.z),
                (this.m_impulse.x += v.x),
                (this.m_impulse.y += v.y),
                (this.m_impulse.z = 0));
            } else this.m_impulse.add(d);
          } else if (this.m_limitState == ei.atUpperLimit) {
            var g = this.m_impulse.z + d.z;
            if (g > 0) {
              var _ = D.combine(
                  -1,
                  m,
                  this.m_impulse.z,
                  D.neo(this.m_mass.ez.x, this.m_mass.ez.y),
                ),
                v = this.m_mass.solve22(_);
              ((d.x = v.x),
                (d.y = v.y),
                (d.z = -this.m_impulse.z),
                (this.m_impulse.x += v.x),
                (this.m_impulse.y += v.y),
                (this.m_impulse.z = 0));
            } else this.m_impulse.add(d);
          }
          var y = D.neo(d.x, d.y);
          (t.subMul(a, y),
            (n -= s * (D.crossVec2Vec2(this.m_rA, y) + d.z)),
            r.addMul(o, y),
            (i += c * (D.crossVec2Vec2(this.m_rB, y) + d.z)));
        } else {
          var u = D.zero();
          (u.addCombine(1, r, 1, D.crossNumVec2(i, this.m_rB)),
            u.subCombine(1, t, 1, D.crossNumVec2(n, this.m_rA)));
          var d = this.m_mass.solve22(D.neg(u));
          ((this.m_impulse.x += d.x),
            (this.m_impulse.y += d.y),
            t.subMul(a, d),
            (n -= s * D.crossVec2Vec2(this.m_rA, d)),
            r.addMul(o, d),
            (i += c * D.crossVec2Vec2(this.m_rB, d)));
        }
        ((this.m_bodyA.c_velocity.v = t),
          (this.m_bodyA.c_velocity.w = n),
          (this.m_bodyB.c_velocity.v = r),
          (this.m_bodyB.c_velocity.w = i));
      }),
      (t.prototype.solvePositionConstraints = function (e) {
        var t = this.m_bodyA.c_position.c,
          n = this.m_bodyA.c_position.a,
          r = this.m_bodyB.c_position.c,
          i = this.m_bodyB.c_position.a,
          a = H.neo(n),
          o = H.neo(i),
          s = 0,
          c = 0,
          l = this.m_invIA + this.m_invIB == 0;
        if (
          this.m_enableLimit &&
          this.m_limitState != ei.inactiveLimit &&
          l == 0
        ) {
          var u = i - n - this.m_referenceAngle,
            d = 0;
          if (this.m_limitState == ei.equalLimits) {
            var f = x(
              u - this.m_lowerAngle,
              -M.maxAngularCorrection,
              M.maxAngularCorrection,
            );
            ((d = -this.m_motorMass * f), (s = $r(f)));
          } else if (this.m_limitState == ei.atLowerLimit) {
            var f = u - this.m_lowerAngle;
            ((s = -f),
              (f = x(f + M.angularSlop, -M.maxAngularCorrection, 0)),
              (d = -this.m_motorMass * f));
          } else if (this.m_limitState == ei.atUpperLimit) {
            var f = u - this.m_upperAngle;
            ((s = f),
              (f = x(f - M.angularSlop, 0, M.maxAngularCorrection)),
              (d = -this.m_motorMass * f));
          }
          ((n -= this.m_invIA * d), (i += this.m_invIB * d));
        }
        (a.setAngle(n), o.setAngle(i));
        var p = H.mulVec2(a, D.sub(this.m_localAnchorA, this.m_localCenterA)),
          m = H.mulVec2(o, D.sub(this.m_localAnchorB, this.m_localCenterB)),
          f = D.zero();
        (f.addCombine(1, r, 1, m), f.subCombine(1, t, 1, p), (c = f.length()));
        var h = this.m_invMassA,
          g = this.m_invMassB,
          _ = this.m_invIA,
          v = this.m_invIB,
          y = new Sn();
        ((y.ex.x = h + g + _ * p.y * p.y + v * m.y * m.y),
          (y.ex.y = -_ * p.x * p.y - v * m.x * m.y),
          (y.ey.x = y.ex.y),
          (y.ey.y = h + g + _ * p.x * p.x + v * m.x * m.x));
        var b = D.neg(y.solve(f));
        return (
          t.subMul(h, b),
          (n -= _ * D.crossVec2Vec2(p, b)),
          r.addMul(g, b),
          (i += v * D.crossVec2Vec2(m, b)),
          this.m_bodyA.c_position.c.setVec2(t),
          (this.m_bodyA.c_position.a = n),
          this.m_bodyB.c_position.c.setVec2(r),
          (this.m_bodyB.c_position.a = i),
          c <= M.linearSlop && s <= M.angularSlop
        );
      }),
      (t.TYPE = `revolute-joint`),
      t
    );
  })(gt),
  ri = Math.abs,
  ii = Math.max,
  ai = Math.min,
  oi;
(function (e) {
  ((e[(e.inactiveLimit = 0)] = `inactiveLimit`),
    (e[(e.atLowerLimit = 1)] = `atLowerLimit`),
    (e[(e.atUpperLimit = 2)] = `atUpperLimit`),
    (e[(e.equalLimits = 3)] = `equalLimits`));
})((oi ||= {}));
var si = {
    enableLimit: !1,
    lowerTranslation: 0,
    upperTranslation: 0,
    enableMotor: !1,
    maxMotorForce: 0,
    motorSpeed: 0,
  },
  ci = (function (e) {
    m(t, e);
    function t(n, r, i, a, o) {
      var s = this;
      return s instanceof t
        ? ((n = g(n, si)),
          (s = e.call(this, n, r, i) || this),
          (r = s.m_bodyA),
          (i = s.m_bodyB),
          (s.m_type = t.TYPE),
          (s.m_localAnchorA = D.clone(
            a ? r.getLocalPoint(a) : n.localAnchorA || D.zero(),
          )),
          (s.m_localAnchorB = D.clone(
            a ? i.getLocalPoint(a) : n.localAnchorB || D.zero(),
          )),
          (s.m_localXAxisA = D.clone(
            o ? r.getLocalVector(o) : n.localAxisA || D.neo(1, 0),
          )),
          s.m_localXAxisA.normalize(),
          (s.m_localYAxisA = D.crossNumVec2(1, s.m_localXAxisA)),
          (s.m_referenceAngle = Number.isFinite(n.referenceAngle)
            ? n.referenceAngle
            : i.getAngle() - r.getAngle()),
          (s.m_impulse = new q()),
          (s.m_motorMass = 0),
          (s.m_motorImpulse = 0),
          (s.m_lowerTranslation = n.lowerTranslation),
          (s.m_upperTranslation = n.upperTranslation),
          (s.m_maxMotorForce = n.maxMotorForce),
          (s.m_motorSpeed = n.motorSpeed),
          (s.m_enableLimit = n.enableLimit),
          (s.m_enableMotor = n.enableMotor),
          (s.m_limitState = oi.inactiveLimit),
          (s.m_axis = D.zero()),
          (s.m_perp = D.zero()),
          (s.m_K = new Qr()),
          s)
        : new t(n, r, i, a, o);
    }
    return (
      (t.prototype._serialize = function () {
        return {
          type: this.m_type,
          bodyA: this.m_bodyA,
          bodyB: this.m_bodyB,
          collideConnected: this.m_collideConnected,
          lowerTranslation: this.m_lowerTranslation,
          upperTranslation: this.m_upperTranslation,
          maxMotorForce: this.m_maxMotorForce,
          motorSpeed: this.m_motorSpeed,
          enableLimit: this.m_enableLimit,
          enableMotor: this.m_enableMotor,
          localAnchorA: this.m_localAnchorA,
          localAnchorB: this.m_localAnchorB,
          localAxisA: this.m_localXAxisA,
          referenceAngle: this.m_referenceAngle,
        };
      }),
      (t._deserialize = function (e, n, r) {
        return (
          (e = h({}, e)),
          (e.bodyA = r(U, e.bodyA, n)),
          (e.bodyB = r(U, e.bodyB, n)),
          (e.localAxisA = D.clone(e.localAxisA)),
          new t(e)
        );
      }),
      (t.prototype._reset = function (e) {
        (e.anchorA
          ? this.m_localAnchorA.setVec2(this.m_bodyA.getLocalPoint(e.anchorA))
          : e.localAnchorA && this.m_localAnchorA.setVec2(e.localAnchorA),
          e.anchorB
            ? this.m_localAnchorB.setVec2(this.m_bodyB.getLocalPoint(e.anchorB))
            : e.localAnchorB && this.m_localAnchorB.setVec2(e.localAnchorB),
          e.localAxisA &&
            (this.m_localXAxisA.setVec2(e.localAxisA),
            this.m_localYAxisA.setVec2(D.crossNumVec2(1, e.localAxisA))),
          Number.isFinite(e.referenceAngle) &&
            (this.m_referenceAngle = e.referenceAngle),
          e.enableLimit !== void 0 && (this.m_enableLimit = !!e.enableLimit),
          Number.isFinite(e.lowerTranslation) &&
            (this.m_lowerTranslation = e.lowerTranslation),
          Number.isFinite(e.upperTranslation) &&
            (this.m_upperTranslation = e.upperTranslation),
          e.enableMotor !== void 0 && (this.m_enableMotor = !!e.enableMotor),
          Number.isFinite(e.maxMotorForce) &&
            (this.m_maxMotorForce = e.maxMotorForce),
          Number.isFinite(e.motorSpeed) && (this.m_motorSpeed = e.motorSpeed));
      }),
      (t.prototype.getLocalAnchorA = function () {
        return this.m_localAnchorA;
      }),
      (t.prototype.getLocalAnchorB = function () {
        return this.m_localAnchorB;
      }),
      (t.prototype.getLocalAxisA = function () {
        return this.m_localXAxisA;
      }),
      (t.prototype.getReferenceAngle = function () {
        return this.m_referenceAngle;
      }),
      (t.prototype.getJointTranslation = function () {
        var e = this.m_bodyA.getWorldPoint(this.m_localAnchorA),
          t = this.m_bodyB.getWorldPoint(this.m_localAnchorB),
          n = D.sub(t, e),
          r = this.m_bodyA.getWorldVector(this.m_localXAxisA);
        return D.dot(n, r);
      }),
      (t.prototype.getJointSpeed = function () {
        var e = this.m_bodyA,
          t = this.m_bodyB,
          n = H.mulVec2(
            e.m_xf.q,
            D.sub(this.m_localAnchorA, e.m_sweep.localCenter),
          ),
          r = H.mulVec2(
            t.m_xf.q,
            D.sub(this.m_localAnchorB, t.m_sweep.localCenter),
          ),
          i = D.add(e.m_sweep.c, n),
          a = D.add(t.m_sweep.c, r),
          o = D.sub(a, i),
          s = H.mulVec2(e.m_xf.q, this.m_localXAxisA),
          c = e.m_linearVelocity,
          l = t.m_linearVelocity,
          u = e.m_angularVelocity,
          d = t.m_angularVelocity;
        return (
          D.dot(o, D.crossNumVec2(u, s)) +
          D.dot(
            s,
            D.sub(D.addCrossNumVec2(l, d, r), D.addCrossNumVec2(c, u, n)),
          )
        );
      }),
      (t.prototype.isLimitEnabled = function () {
        return this.m_enableLimit;
      }),
      (t.prototype.enableLimit = function (e) {
        e != this.m_enableLimit &&
          (this.m_bodyA.setAwake(!0),
          this.m_bodyB.setAwake(!0),
          (this.m_enableLimit = e),
          (this.m_impulse.z = 0));
      }),
      (t.prototype.getLowerLimit = function () {
        return this.m_lowerTranslation;
      }),
      (t.prototype.getUpperLimit = function () {
        return this.m_upperTranslation;
      }),
      (t.prototype.setLimits = function (e, t) {
        (e != this.m_lowerTranslation || t != this.m_upperTranslation) &&
          (this.m_bodyA.setAwake(!0),
          this.m_bodyB.setAwake(!0),
          (this.m_lowerTranslation = e),
          (this.m_upperTranslation = t),
          (this.m_impulse.z = 0));
      }),
      (t.prototype.isMotorEnabled = function () {
        return this.m_enableMotor;
      }),
      (t.prototype.enableMotor = function (e) {
        e != this.m_enableMotor &&
          (this.m_bodyA.setAwake(!0),
          this.m_bodyB.setAwake(!0),
          (this.m_enableMotor = e));
      }),
      (t.prototype.setMotorSpeed = function (e) {
        e != this.m_motorSpeed &&
          (this.m_bodyA.setAwake(!0),
          this.m_bodyB.setAwake(!0),
          (this.m_motorSpeed = e));
      }),
      (t.prototype.setMaxMotorForce = function (e) {
        e != this.m_maxMotorForce &&
          (this.m_bodyA.setAwake(!0),
          this.m_bodyB.setAwake(!0),
          (this.m_maxMotorForce = e));
      }),
      (t.prototype.getMaxMotorForce = function () {
        return this.m_maxMotorForce;
      }),
      (t.prototype.getMotorSpeed = function () {
        return this.m_motorSpeed;
      }),
      (t.prototype.getMotorForce = function (e) {
        return e * this.m_motorImpulse;
      }),
      (t.prototype.getAnchorA = function () {
        return this.m_bodyA.getWorldPoint(this.m_localAnchorA);
      }),
      (t.prototype.getAnchorB = function () {
        return this.m_bodyB.getWorldPoint(this.m_localAnchorB);
      }),
      (t.prototype.getReactionForce = function (e) {
        return D.combine(
          this.m_impulse.x,
          this.m_perp,
          this.m_motorImpulse + this.m_impulse.z,
          this.m_axis,
        ).mul(e);
      }),
      (t.prototype.getReactionTorque = function (e) {
        return e * this.m_impulse.y;
      }),
      (t.prototype.initVelocityConstraints = function (e) {
        ((this.m_localCenterA = this.m_bodyA.m_sweep.localCenter),
          (this.m_localCenterB = this.m_bodyB.m_sweep.localCenter),
          (this.m_invMassA = this.m_bodyA.m_invMass),
          (this.m_invMassB = this.m_bodyB.m_invMass),
          (this.m_invIA = this.m_bodyA.m_invI),
          (this.m_invIB = this.m_bodyB.m_invI));
        var t = this.m_bodyA.c_position.c,
          n = this.m_bodyA.c_position.a,
          r = this.m_bodyA.c_velocity.v,
          i = this.m_bodyA.c_velocity.w,
          a = this.m_bodyB.c_position.c,
          o = this.m_bodyB.c_position.a,
          s = this.m_bodyB.c_velocity.v,
          c = this.m_bodyB.c_velocity.w,
          l = H.neo(n),
          u = H.neo(o),
          d = H.mulVec2(l, D.sub(this.m_localAnchorA, this.m_localCenterA)),
          f = H.mulVec2(u, D.sub(this.m_localAnchorB, this.m_localCenterB)),
          p = D.zero();
        (p.addCombine(1, a, 1, f), p.subCombine(1, t, 1, d));
        var m = this.m_invMassA,
          h = this.m_invMassB,
          g = this.m_invIA,
          _ = this.m_invIB;
        ((this.m_axis = H.mulVec2(l, this.m_localXAxisA)),
          (this.m_a1 = D.crossVec2Vec2(D.add(p, d), this.m_axis)),
          (this.m_a2 = D.crossVec2Vec2(f, this.m_axis)),
          (this.m_motorMass =
            m + h + g * this.m_a1 * this.m_a1 + _ * this.m_a2 * this.m_a2),
          this.m_motorMass > 0 && (this.m_motorMass = 1 / this.m_motorMass),
          (this.m_perp = H.mulVec2(l, this.m_localYAxisA)),
          (this.m_s1 = D.crossVec2Vec2(D.add(p, d), this.m_perp)),
          (this.m_s2 = D.crossVec2Vec2(f, this.m_perp)),
          D.crossVec2Vec2(d, this.m_perp));
        var v = m + h + g * this.m_s1 * this.m_s1 + _ * this.m_s2 * this.m_s2,
          y = g * this.m_s1 + _ * this.m_s2,
          b = g * this.m_s1 * this.m_a1 + _ * this.m_s2 * this.m_a2,
          x = g + _;
        x == 0 && (x = 1);
        var S = g * this.m_a1 + _ * this.m_a2,
          C = m + h + g * this.m_a1 * this.m_a1 + _ * this.m_a2 * this.m_a2;
        if (
          (this.m_K.ex.set(v, y, b),
          this.m_K.ey.set(y, x, S),
          this.m_K.ez.set(b, S, C),
          this.m_enableLimit)
        ) {
          var w = D.dot(this.m_axis, p);
          ri(this.m_upperTranslation - this.m_lowerTranslation) <
          2 * M.linearSlop
            ? (this.m_limitState = oi.equalLimits)
            : w <= this.m_lowerTranslation
              ? this.m_limitState != oi.atLowerLimit &&
                ((this.m_limitState = oi.atLowerLimit), (this.m_impulse.z = 0))
              : w >= this.m_upperTranslation
                ? this.m_limitState != oi.atUpperLimit &&
                  ((this.m_limitState = oi.atUpperLimit),
                  (this.m_impulse.z = 0))
                : ((this.m_limitState = oi.inactiveLimit),
                  (this.m_impulse.z = 0));
        } else ((this.m_limitState = oi.inactiveLimit), (this.m_impulse.z = 0));
        if (
          (this.m_enableMotor == 0 && (this.m_motorImpulse = 0), e.warmStarting)
        ) {
          (this.m_impulse.mul(e.dtRatio), (this.m_motorImpulse *= e.dtRatio));
          var T = D.combine(
              this.m_impulse.x,
              this.m_perp,
              this.m_motorImpulse + this.m_impulse.z,
              this.m_axis,
            ),
            E =
              this.m_impulse.x * this.m_s1 +
              this.m_impulse.y +
              (this.m_motorImpulse + this.m_impulse.z) * this.m_a1,
            O =
              this.m_impulse.x * this.m_s2 +
              this.m_impulse.y +
              (this.m_motorImpulse + this.m_impulse.z) * this.m_a2;
          (r.subMul(m, T), (i -= g * E), s.addMul(h, T), (c += _ * O));
        } else (this.m_impulse.setZero(), (this.m_motorImpulse = 0));
        (this.m_bodyA.c_velocity.v.setVec2(r),
          (this.m_bodyA.c_velocity.w = i),
          this.m_bodyB.c_velocity.v.setVec2(s),
          (this.m_bodyB.c_velocity.w = c));
      }),
      (t.prototype.solveVelocityConstraints = function (e) {
        var t = this.m_bodyA.c_velocity.v,
          n = this.m_bodyA.c_velocity.w,
          r = this.m_bodyB.c_velocity.v,
          i = this.m_bodyB.c_velocity.w,
          a = this.m_invMassA,
          o = this.m_invMassB,
          s = this.m_invIA,
          c = this.m_invIB;
        if (this.m_enableMotor && this.m_limitState != oi.equalLimits) {
          var l =
              D.dot(this.m_axis, D.sub(r, t)) + this.m_a2 * i - this.m_a1 * n,
            u = this.m_motorMass * (this.m_motorSpeed - l),
            d = this.m_motorImpulse,
            f = e.dt * this.m_maxMotorForce;
          ((this.m_motorImpulse = x(this.m_motorImpulse + u, -f, f)),
            (u = this.m_motorImpulse - d));
          var p = D.mulNumVec2(u, this.m_axis),
            m = u * this.m_a1,
            h = u * this.m_a2;
          (t.subMul(a, p), (n -= s * m), r.addMul(o, p), (i += c * h));
        }
        var g = D.zero();
        if (
          ((g.x += D.dot(this.m_perp, r) + this.m_s2 * i),
          (g.x -= D.dot(this.m_perp, t) + this.m_s1 * n),
          (g.y = i - n),
          this.m_enableLimit && this.m_limitState != oi.inactiveLimit)
        ) {
          var _ = 0;
          ((_ += D.dot(this.m_axis, r) + this.m_a2 * i),
            (_ -= D.dot(this.m_axis, t) + this.m_a1 * n));
          var l = new q(g.x, g.y, _),
            v = q.clone(this.m_impulse),
            y = this.m_K.solve33(q.neg(l));
          (this.m_impulse.add(y),
            this.m_limitState == oi.atLowerLimit
              ? (this.m_impulse.z = ii(this.m_impulse.z, 0))
              : this.m_limitState == oi.atUpperLimit &&
                (this.m_impulse.z = ai(this.m_impulse.z, 0)));
          var b = D.combine(
              -1,
              g,
              -(this.m_impulse.z - v.z),
              D.neo(this.m_K.ez.x, this.m_K.ez.y),
            ),
            S = D.add(this.m_K.solve22(b), D.neo(v.x, v.y));
          ((this.m_impulse.x = S.x),
            (this.m_impulse.y = S.y),
            (y = q.sub(this.m_impulse, v)));
          var p = D.combine(y.x, this.m_perp, y.z, this.m_axis),
            m = y.x * this.m_s1 + y.y + y.z * this.m_a1,
            h = y.x * this.m_s2 + y.y + y.z * this.m_a2;
          (t.subMul(a, p), (n -= s * m), r.addMul(o, p), (i += c * h));
        } else {
          var y = this.m_K.solve22(D.neg(g));
          ((this.m_impulse.x += y.x), (this.m_impulse.y += y.y));
          var p = D.mulNumVec2(y.x, this.m_perp),
            m = y.x * this.m_s1 + y.y,
            h = y.x * this.m_s2 + y.y;
          (t.subMul(a, p), (n -= s * m), r.addMul(o, p), (i += c * h));
        }
        ((this.m_bodyA.c_velocity.v = t),
          (this.m_bodyA.c_velocity.w = n),
          (this.m_bodyB.c_velocity.v = r),
          (this.m_bodyB.c_velocity.w = i));
      }),
      (t.prototype.solvePositionConstraints = function (e) {
        var t = this.m_bodyA.c_position.c,
          n = this.m_bodyA.c_position.a,
          r = this.m_bodyB.c_position.c,
          i = this.m_bodyB.c_position.a,
          a = H.neo(n),
          o = H.neo(i),
          s = this.m_invMassA,
          c = this.m_invMassB,
          l = this.m_invIA,
          u = this.m_invIB,
          d = H.mulVec2(a, D.sub(this.m_localAnchorA, this.m_localCenterA)),
          f = H.mulVec2(o, D.sub(this.m_localAnchorB, this.m_localCenterB)),
          p = D.sub(D.add(r, f), D.add(t, d)),
          m = H.mulVec2(a, this.m_localXAxisA),
          h = D.crossVec2Vec2(D.add(p, d), m),
          g = D.crossVec2Vec2(f, m),
          _ = H.mulVec2(a, this.m_localYAxisA),
          v = D.crossVec2Vec2(D.add(p, d), _),
          y = D.crossVec2Vec2(f, _),
          b = new q(),
          S = D.zero();
        ((S.x = D.dot(_, p)), (S.y = i - n - this.m_referenceAngle));
        var C = ri(S.x),
          w = ri(S.y),
          T = M.linearSlop,
          E = M.maxLinearCorrection,
          O = !1,
          k = 0;
        if (this.m_enableLimit) {
          var A = D.dot(m, p);
          ri(this.m_upperTranslation - this.m_lowerTranslation) < 2 * T
            ? ((k = x(A, -E, E)), (C = ii(C, ri(A))), (O = !0))
            : A <= this.m_lowerTranslation
              ? ((k = x(A - this.m_lowerTranslation + T, -E, 0)),
                (C = Math.max(C, this.m_lowerTranslation - A)),
                (O = !0))
              : A >= this.m_upperTranslation &&
                ((k = x(A - this.m_upperTranslation - T, 0, E)),
                (C = Math.max(C, A - this.m_upperTranslation)),
                (O = !0));
        }
        if (O) {
          var ee = s + c + l * v * v + u * y * y,
            j = l * v + u * y,
            te = l * v * h + u * y * g,
            ne = l + u;
          ne == 0 && (ne = 1);
          var re = l * h + u * g,
            ie = s + c + l * h * h + u * g * g,
            ae = new Qr();
          (ae.ex.set(ee, j, te), ae.ey.set(j, ne, re), ae.ez.set(te, re, ie));
          var oe = new q();
          ((oe.x = S.x), (oe.y = S.y), (oe.z = k), (b = ae.solve33(q.neg(oe))));
        } else {
          var ee = s + c + l * v * v + u * y * y,
            j = l * v + u * y,
            ne = l + u;
          ne == 0 && (ne = 1);
          var ae = new Sn();
          (ae.ex.setNum(ee, j), ae.ey.setNum(j, ne));
          var se = ae.solve(D.neg(S));
          ((b.x = se.x), (b.y = se.y), (b.z = 0));
        }
        var ce = D.combine(b.x, _, b.z, m),
          le = b.x * v + b.y + b.z * h,
          ue = b.x * y + b.y + b.z * g;
        return (
          t.subMul(s, ce),
          (n -= l * le),
          r.addMul(c, ce),
          (i += u * ue),
          (this.m_bodyA.c_position.c = t),
          (this.m_bodyA.c_position.a = n),
          (this.m_bodyB.c_position.c = r),
          (this.m_bodyB.c_position.a = i),
          C <= M.linearSlop && w <= M.angularSlop
        );
      }),
      (t.TYPE = `prismatic-joint`),
      t
    );
  })(gt),
  li = { ratio: 1 },
  ui = (function (e) {
    m(t, e);
    function t(n, r, i, a, o, s) {
      var c = this;
      if (!(c instanceof t)) return new t(n, r, i, a, o, s);
      ((n = g(n, li)),
        (c = e.call(this, n, r, i) || this),
        (r = c.m_bodyA),
        (i = c.m_bodyB),
        (c.m_type = t.TYPE),
        (c.m_joint1 = a || n.joint1),
        (c.m_joint2 = o || n.joint2),
        (c.m_ratio = Number.isFinite(s) ? s : n.ratio),
        (c.m_type1 = c.m_joint1.getType()),
        (c.m_type2 = c.m_joint2.getType()));
      var l, u;
      ((c.m_bodyC = c.m_joint1.getBodyA()),
        (c.m_bodyA = c.m_joint1.getBodyB()));
      var d = c.m_bodyA.m_xf,
        f = c.m_bodyA.m_sweep.a,
        p = c.m_bodyC.m_xf,
        m = c.m_bodyC.m_sweep.a;
      if (c.m_type1 === ni.TYPE) {
        var h = c.m_joint1;
        ((c.m_localAnchorC = h.m_localAnchorA),
          (c.m_localAnchorA = h.m_localAnchorB),
          (c.m_referenceAngleA = h.m_referenceAngle),
          (c.m_localAxisC = D.zero()),
          (l = f - m - c.m_referenceAngleA));
      } else {
        var _ = c.m_joint1;
        ((c.m_localAnchorC = _.m_localAnchorA),
          (c.m_localAnchorA = _.m_localAnchorB),
          (c.m_referenceAngleA = _.m_referenceAngle),
          (c.m_localAxisC = _.m_localXAxisA));
        var v = c.m_localAnchorC,
          y = H.mulTVec2(
            p.q,
            D.add(H.mulVec2(d.q, c.m_localAnchorA), D.sub(d.p, p.p)),
          );
        l = D.dot(y, c.m_localAxisC) - D.dot(v, c.m_localAxisC);
      }
      ((c.m_bodyD = c.m_joint2.getBodyA()),
        (c.m_bodyB = c.m_joint2.getBodyB()));
      var b = c.m_bodyB.m_xf,
        x = c.m_bodyB.m_sweep.a,
        S = c.m_bodyD.m_xf,
        C = c.m_bodyD.m_sweep.a;
      if (c.m_type2 === ni.TYPE) {
        var h = c.m_joint2;
        ((c.m_localAnchorD = h.m_localAnchorA),
          (c.m_localAnchorB = h.m_localAnchorB),
          (c.m_referenceAngleB = h.m_referenceAngle),
          (c.m_localAxisD = D.zero()),
          (u = x - C - c.m_referenceAngleB));
      } else {
        var _ = c.m_joint2;
        ((c.m_localAnchorD = _.m_localAnchorA),
          (c.m_localAnchorB = _.m_localAnchorB),
          (c.m_referenceAngleB = _.m_referenceAngle),
          (c.m_localAxisD = _.m_localXAxisA));
        var w = c.m_localAnchorD,
          T = H.mulTVec2(
            S.q,
            D.add(H.mulVec2(b.q, c.m_localAnchorB), D.sub(b.p, S.p)),
          );
        u = D.dot(T, c.m_localAxisD) - D.dot(w, c.m_localAxisD);
      }
      return ((c.m_constant = l + c.m_ratio * u), (c.m_impulse = 0), c);
    }
    return (
      (t.prototype._serialize = function () {
        return {
          type: this.m_type,
          bodyA: this.m_bodyA,
          bodyB: this.m_bodyB,
          collideConnected: this.m_collideConnected,
          joint1: this.m_joint1,
          joint2: this.m_joint2,
          ratio: this.m_ratio,
        };
      }),
      (t._deserialize = function (e, n, r) {
        return (
          (e = h({}, e)),
          (e.bodyA = r(U, e.bodyA, n)),
          (e.bodyB = r(U, e.bodyB, n)),
          (e.joint1 = r(gt, e.joint1, n)),
          (e.joint2 = r(gt, e.joint2, n)),
          new t(e)
        );
      }),
      (t.prototype._reset = function (e) {
        Number.isFinite(e.ratio) && (this.m_ratio = e.ratio);
      }),
      (t.prototype.getJoint1 = function () {
        return this.m_joint1;
      }),
      (t.prototype.getJoint2 = function () {
        return this.m_joint2;
      }),
      (t.prototype.setRatio = function (e) {
        this.m_ratio = e;
      }),
      (t.prototype.getRatio = function () {
        return this.m_ratio;
      }),
      (t.prototype.getAnchorA = function () {
        return this.m_bodyA.getWorldPoint(this.m_localAnchorA);
      }),
      (t.prototype.getAnchorB = function () {
        return this.m_bodyB.getWorldPoint(this.m_localAnchorB);
      }),
      (t.prototype.getReactionForce = function (e) {
        return D.mulNumVec2(this.m_impulse, this.m_JvAC).mul(e);
      }),
      (t.prototype.getReactionTorque = function (e) {
        return e * (this.m_impulse * this.m_JwA);
      }),
      (t.prototype.initVelocityConstraints = function (e) {
        ((this.m_lcA = this.m_bodyA.m_sweep.localCenter),
          (this.m_lcB = this.m_bodyB.m_sweep.localCenter),
          (this.m_lcC = this.m_bodyC.m_sweep.localCenter),
          (this.m_lcD = this.m_bodyD.m_sweep.localCenter),
          (this.m_mA = this.m_bodyA.m_invMass),
          (this.m_mB = this.m_bodyB.m_invMass),
          (this.m_mC = this.m_bodyC.m_invMass),
          (this.m_mD = this.m_bodyD.m_invMass),
          (this.m_iA = this.m_bodyA.m_invI),
          (this.m_iB = this.m_bodyB.m_invI),
          (this.m_iC = this.m_bodyC.m_invI),
          (this.m_iD = this.m_bodyD.m_invI));
        var t = this.m_bodyA.c_position.a,
          n = this.m_bodyA.c_velocity.v,
          r = this.m_bodyA.c_velocity.w,
          i = this.m_bodyB.c_position.a,
          a = this.m_bodyB.c_velocity.v,
          o = this.m_bodyB.c_velocity.w,
          s = this.m_bodyC.c_position.a,
          c = this.m_bodyC.c_velocity.v,
          l = this.m_bodyC.c_velocity.w,
          u = this.m_bodyD.c_position.a,
          d = this.m_bodyD.c_velocity.v,
          f = this.m_bodyD.c_velocity.w,
          p = H.neo(t),
          m = H.neo(i),
          h = H.neo(s),
          g = H.neo(u);
        if (((this.m_mass = 0), this.m_type1 == ni.TYPE))
          ((this.m_JvAC = D.zero()),
            (this.m_JwA = 1),
            (this.m_JwC = 1),
            (this.m_mass += this.m_iA + this.m_iC));
        else {
          var _ = H.mulVec2(h, this.m_localAxisC),
            v = H.mulSub(h, this.m_localAnchorC, this.m_lcC),
            y = H.mulSub(p, this.m_localAnchorA, this.m_lcA);
          ((this.m_JvAC = _),
            (this.m_JwC = D.crossVec2Vec2(v, _)),
            (this.m_JwA = D.crossVec2Vec2(y, _)),
            (this.m_mass +=
              this.m_mC +
              this.m_mA +
              this.m_iC * this.m_JwC * this.m_JwC +
              this.m_iA * this.m_JwA * this.m_JwA));
        }
        if (this.m_type2 == ni.TYPE)
          ((this.m_JvBD = D.zero()),
            (this.m_JwB = this.m_ratio),
            (this.m_JwD = this.m_ratio),
            (this.m_mass +=
              this.m_ratio * this.m_ratio * (this.m_iB + this.m_iD)));
        else {
          var _ = H.mulVec2(g, this.m_localAxisD),
            b = H.mulSub(g, this.m_localAnchorD, this.m_lcD),
            x = H.mulSub(m, this.m_localAnchorB, this.m_lcB);
          ((this.m_JvBD = D.mulNumVec2(this.m_ratio, _)),
            (this.m_JwD = this.m_ratio * D.crossVec2Vec2(b, _)),
            (this.m_JwB = this.m_ratio * D.crossVec2Vec2(x, _)),
            (this.m_mass +=
              this.m_ratio * this.m_ratio * (this.m_mD + this.m_mB) +
              this.m_iD * this.m_JwD * this.m_JwD +
              this.m_iB * this.m_JwB * this.m_JwB));
        }
        ((this.m_mass = this.m_mass > 0 ? 1 / this.m_mass : 0),
          e.warmStarting
            ? (n.addMul(this.m_mA * this.m_impulse, this.m_JvAC),
              (r += this.m_iA * this.m_impulse * this.m_JwA),
              a.addMul(this.m_mB * this.m_impulse, this.m_JvBD),
              (o += this.m_iB * this.m_impulse * this.m_JwB),
              c.subMul(this.m_mC * this.m_impulse, this.m_JvAC),
              (l -= this.m_iC * this.m_impulse * this.m_JwC),
              d.subMul(this.m_mD * this.m_impulse, this.m_JvBD),
              (f -= this.m_iD * this.m_impulse * this.m_JwD))
            : (this.m_impulse = 0),
          this.m_bodyA.c_velocity.v.setVec2(n),
          (this.m_bodyA.c_velocity.w = r),
          this.m_bodyB.c_velocity.v.setVec2(a),
          (this.m_bodyB.c_velocity.w = o),
          this.m_bodyC.c_velocity.v.setVec2(c),
          (this.m_bodyC.c_velocity.w = l),
          this.m_bodyD.c_velocity.v.setVec2(d),
          (this.m_bodyD.c_velocity.w = f));
      }),
      (t.prototype.solveVelocityConstraints = function (e) {
        var t = this.m_bodyA.c_velocity.v,
          n = this.m_bodyA.c_velocity.w,
          r = this.m_bodyB.c_velocity.v,
          i = this.m_bodyB.c_velocity.w,
          a = this.m_bodyC.c_velocity.v,
          o = this.m_bodyC.c_velocity.w,
          s = this.m_bodyD.c_velocity.v,
          c = this.m_bodyD.c_velocity.w,
          l =
            D.dot(this.m_JvAC, t) -
            D.dot(this.m_JvAC, a) +
            D.dot(this.m_JvBD, r) -
            D.dot(this.m_JvBD, s);
        l +=
          this.m_JwA * n - this.m_JwC * o + (this.m_JwB * i - this.m_JwD * c);
        var u = -this.m_mass * l;
        ((this.m_impulse += u),
          t.addMul(this.m_mA * u, this.m_JvAC),
          (n += this.m_iA * u * this.m_JwA),
          r.addMul(this.m_mB * u, this.m_JvBD),
          (i += this.m_iB * u * this.m_JwB),
          a.subMul(this.m_mC * u, this.m_JvAC),
          (o -= this.m_iC * u * this.m_JwC),
          s.subMul(this.m_mD * u, this.m_JvBD),
          (c -= this.m_iD * u * this.m_JwD),
          this.m_bodyA.c_velocity.v.setVec2(t),
          (this.m_bodyA.c_velocity.w = n),
          this.m_bodyB.c_velocity.v.setVec2(r),
          (this.m_bodyB.c_velocity.w = i),
          this.m_bodyC.c_velocity.v.setVec2(a),
          (this.m_bodyC.c_velocity.w = o),
          this.m_bodyD.c_velocity.v.setVec2(s),
          (this.m_bodyD.c_velocity.w = c));
      }),
      (t.prototype.solvePositionConstraints = function (e) {
        var t = this.m_bodyA.c_position.c,
          n = this.m_bodyA.c_position.a,
          r = this.m_bodyB.c_position.c,
          i = this.m_bodyB.c_position.a,
          a = this.m_bodyC.c_position.c,
          o = this.m_bodyC.c_position.a,
          s = this.m_bodyD.c_position.c,
          c = this.m_bodyD.c_position.a,
          l = H.neo(n),
          u = H.neo(i),
          d = H.neo(o),
          f = H.neo(c),
          p = 0,
          m,
          h,
          g,
          _,
          v,
          y,
          b,
          x,
          S = 0;
        if (this.m_type1 == ni.TYPE)
          ((g = D.zero()),
            (v = 1),
            (b = 1),
            (S += this.m_iA + this.m_iC),
            (m = n - o - this.m_referenceAngleA));
        else {
          var C = H.mulVec2(d, this.m_localAxisC),
            w = H.mulSub(d, this.m_localAnchorC, this.m_lcC),
            T = H.mulSub(l, this.m_localAnchorA, this.m_lcA);
          ((g = C),
            (b = D.crossVec2Vec2(w, C)),
            (v = D.crossVec2Vec2(T, C)),
            (S +=
              this.m_mC + this.m_mA + this.m_iC * b * b + this.m_iA * v * v));
          var E = D.sub(this.m_localAnchorC, this.m_lcC),
            O = H.mulTVec2(d, D.add(T, D.sub(t, a)));
          m = D.dot(D.sub(O, E), this.m_localAxisC);
        }
        if (this.m_type2 == ni.TYPE)
          ((_ = D.zero()),
            (y = this.m_ratio),
            (x = this.m_ratio),
            (S += this.m_ratio * this.m_ratio * (this.m_iB + this.m_iD)),
            (h = i - c - this.m_referenceAngleB));
        else {
          var C = H.mulVec2(f, this.m_localAxisD),
            k = H.mulSub(f, this.m_localAnchorD, this.m_lcD),
            A = H.mulSub(u, this.m_localAnchorB, this.m_lcB);
          ((_ = D.mulNumVec2(this.m_ratio, C)),
            (x = this.m_ratio * D.crossVec2Vec2(k, C)),
            (y = this.m_ratio * D.crossVec2Vec2(A, C)),
            (S +=
              this.m_ratio * this.m_ratio * (this.m_mD + this.m_mB) +
              this.m_iD * x * x +
              this.m_iB * y * y));
          var ee = D.sub(this.m_localAnchorD, this.m_lcD),
            j = H.mulTVec2(f, D.add(A, D.sub(r, s)));
          h = D.dot(j, this.m_localAxisD) - D.dot(ee, this.m_localAxisD);
        }
        var te = m + this.m_ratio * h - this.m_constant,
          ne = 0;
        return (
          S > 0 && (ne = -te / S),
          t.addMul(this.m_mA * ne, g),
          (n += this.m_iA * ne * v),
          r.addMul(this.m_mB * ne, _),
          (i += this.m_iB * ne * y),
          a.subMul(this.m_mC * ne, g),
          (o -= this.m_iC * ne * b),
          s.subMul(this.m_mD * ne, _),
          (c -= this.m_iD * ne * x),
          this.m_bodyA.c_position.c.setVec2(t),
          (this.m_bodyA.c_position.a = n),
          this.m_bodyB.c_position.c.setVec2(r),
          (this.m_bodyB.c_position.a = i),
          this.m_bodyC.c_position.c.setVec2(a),
          (this.m_bodyC.c_position.a = o),
          this.m_bodyD.c_position.c.setVec2(s),
          (this.m_bodyD.c_position.a = c),
          p < M.linearSlop
        );
      }),
      (t.TYPE = `gear-joint`),
      t
    );
  })(gt),
  di = { maxForce: 1, maxTorque: 1, correctionFactor: 0.3 },
  fi = (function (e) {
    m(t, e);
    function t(n, r, i) {
      var a = this;
      return a instanceof t
        ? ((n = g(n, di)),
          (a = e.call(this, n, r, i) || this),
          (r = a.m_bodyA),
          (i = a.m_bodyB),
          (a.m_type = t.TYPE),
          (a.m_linearOffset = D.isValid(n.linearOffset)
            ? D.clone(n.linearOffset)
            : r.getLocalPoint(i.getPosition())),
          (a.m_angularOffset = Number.isFinite(n.angularOffset)
            ? n.angularOffset
            : i.getAngle() - r.getAngle()),
          (a.m_linearImpulse = D.zero()),
          (a.m_angularImpulse = 0),
          (a.m_maxForce = n.maxForce),
          (a.m_maxTorque = n.maxTorque),
          (a.m_correctionFactor = n.correctionFactor),
          a)
        : new t(n, r, i);
    }
    return (
      (t.prototype._serialize = function () {
        return {
          type: this.m_type,
          bodyA: this.m_bodyA,
          bodyB: this.m_bodyB,
          collideConnected: this.m_collideConnected,
          maxForce: this.m_maxForce,
          maxTorque: this.m_maxTorque,
          correctionFactor: this.m_correctionFactor,
          linearOffset: this.m_linearOffset,
          angularOffset: this.m_angularOffset,
        };
      }),
      (t._deserialize = function (e, n, r) {
        return (
          (e = h({}, e)),
          (e.bodyA = r(U, e.bodyA, n)),
          (e.bodyB = r(U, e.bodyB, n)),
          new t(e)
        );
      }),
      (t.prototype._reset = function (e) {
        (Number.isFinite(e.angularOffset) &&
          (this.m_angularOffset = e.angularOffset),
          Number.isFinite(e.maxForce) && (this.m_maxForce = e.maxForce),
          Number.isFinite(e.maxTorque) && (this.m_maxTorque = e.maxTorque),
          Number.isFinite(e.correctionFactor) &&
            (this.m_correctionFactor = e.correctionFactor),
          D.isValid(e.linearOffset) && this.m_linearOffset.set(e.linearOffset));
      }),
      (t.prototype.setMaxForce = function (e) {
        this.m_maxForce = e;
      }),
      (t.prototype.getMaxForce = function () {
        return this.m_maxForce;
      }),
      (t.prototype.setMaxTorque = function (e) {
        this.m_maxTorque = e;
      }),
      (t.prototype.getMaxTorque = function () {
        return this.m_maxTorque;
      }),
      (t.prototype.setCorrectionFactor = function (e) {
        this.m_correctionFactor = e;
      }),
      (t.prototype.getCorrectionFactor = function () {
        return this.m_correctionFactor;
      }),
      (t.prototype.setLinearOffset = function (e) {
        (e.x != this.m_linearOffset.x || e.y != this.m_linearOffset.y) &&
          (this.m_bodyA.setAwake(!0),
          this.m_bodyB.setAwake(!0),
          this.m_linearOffset.set(e));
      }),
      (t.prototype.getLinearOffset = function () {
        return this.m_linearOffset;
      }),
      (t.prototype.setAngularOffset = function (e) {
        e != this.m_angularOffset &&
          (this.m_bodyA.setAwake(!0),
          this.m_bodyB.setAwake(!0),
          (this.m_angularOffset = e));
      }),
      (t.prototype.getAngularOffset = function () {
        return this.m_angularOffset;
      }),
      (t.prototype.getAnchorA = function () {
        return this.m_bodyA.getPosition();
      }),
      (t.prototype.getAnchorB = function () {
        return this.m_bodyB.getPosition();
      }),
      (t.prototype.getReactionForce = function (e) {
        return D.mulNumVec2(e, this.m_linearImpulse);
      }),
      (t.prototype.getReactionTorque = function (e) {
        return e * this.m_angularImpulse;
      }),
      (t.prototype.initVelocityConstraints = function (e) {
        ((this.m_localCenterA = this.m_bodyA.m_sweep.localCenter),
          (this.m_localCenterB = this.m_bodyB.m_sweep.localCenter),
          (this.m_invMassA = this.m_bodyA.m_invMass),
          (this.m_invMassB = this.m_bodyB.m_invMass),
          (this.m_invIA = this.m_bodyA.m_invI),
          (this.m_invIB = this.m_bodyB.m_invI));
        var t = this.m_bodyA.c_position.c,
          n = this.m_bodyA.c_position.a,
          r = this.m_bodyA.c_velocity.v,
          i = this.m_bodyA.c_velocity.w,
          a = this.m_bodyB.c_position.c,
          o = this.m_bodyB.c_position.a,
          s = this.m_bodyB.c_velocity.v,
          c = this.m_bodyB.c_velocity.w,
          l = H.neo(n),
          u = H.neo(o);
        ((this.m_rA = H.mulVec2(
          l,
          D.sub(this.m_linearOffset, this.m_localCenterA),
        )),
          (this.m_rB = H.mulVec2(u, D.neg(this.m_localCenterB))));
        var d = this.m_invMassA,
          f = this.m_invMassB,
          p = this.m_invIA,
          m = this.m_invIB,
          h = new Sn();
        if (
          ((h.ex.x =
            d +
            f +
            p * this.m_rA.y * this.m_rA.y +
            m * this.m_rB.y * this.m_rB.y),
          (h.ex.y =
            -p * this.m_rA.x * this.m_rA.y - m * this.m_rB.x * this.m_rB.y),
          (h.ey.x = h.ex.y),
          (h.ey.y =
            d +
            f +
            p * this.m_rA.x * this.m_rA.x +
            m * this.m_rB.x * this.m_rB.x),
          (this.m_linearMass = h.getInverse()),
          (this.m_angularMass = p + m),
          this.m_angularMass > 0 &&
            (this.m_angularMass = 1 / this.m_angularMass),
          (this.m_linearError = D.zero()),
          this.m_linearError.addCombine(1, a, 1, this.m_rB),
          this.m_linearError.subCombine(1, t, 1, this.m_rA),
          (this.m_angularError = o - n - this.m_angularOffset),
          e.warmStarting)
        ) {
          (this.m_linearImpulse.mul(e.dtRatio),
            (this.m_angularImpulse *= e.dtRatio));
          var g = D.neo(this.m_linearImpulse.x, this.m_linearImpulse.y);
          (r.subMul(d, g),
            (i -= p * (D.crossVec2Vec2(this.m_rA, g) + this.m_angularImpulse)),
            s.addMul(f, g),
            (c += m * (D.crossVec2Vec2(this.m_rB, g) + this.m_angularImpulse)));
        } else (this.m_linearImpulse.setZero(), (this.m_angularImpulse = 0));
        ((this.m_bodyA.c_velocity.v = r),
          (this.m_bodyA.c_velocity.w = i),
          (this.m_bodyB.c_velocity.v = s),
          (this.m_bodyB.c_velocity.w = c));
      }),
      (t.prototype.solveVelocityConstraints = function (e) {
        var t = this.m_bodyA.c_velocity.v,
          n = this.m_bodyA.c_velocity.w,
          r = this.m_bodyB.c_velocity.v,
          i = this.m_bodyB.c_velocity.w,
          a = this.m_invMassA,
          o = this.m_invMassB,
          s = this.m_invIA,
          c = this.m_invIB,
          l = e.dt,
          u = e.inv_dt,
          d = i - n + u * this.m_correctionFactor * this.m_angularError,
          f = -this.m_angularMass * d,
          p = this.m_angularImpulse,
          m = l * this.m_maxTorque;
        ((this.m_angularImpulse = x(this.m_angularImpulse + f, -m, m)),
          (f = this.m_angularImpulse - p),
          (n -= s * f),
          (i += c * f));
        var d = D.zero();
        (d.addCombine(1, r, 1, D.crossNumVec2(i, this.m_rB)),
          d.subCombine(1, t, 1, D.crossNumVec2(n, this.m_rA)),
          d.addMul(u * this.m_correctionFactor, this.m_linearError));
        var f = D.neg(Sn.mulVec2(this.m_linearMass, d)),
          p = D.clone(this.m_linearImpulse);
        this.m_linearImpulse.add(f);
        var m = l * this.m_maxForce;
        (this.m_linearImpulse.clamp(m),
          (f = D.sub(this.m_linearImpulse, p)),
          t.subMul(a, f),
          (n -= s * D.crossVec2Vec2(this.m_rA, f)),
          r.addMul(o, f),
          (i += c * D.crossVec2Vec2(this.m_rB, f)),
          (this.m_bodyA.c_velocity.v = t),
          (this.m_bodyA.c_velocity.w = n),
          (this.m_bodyB.c_velocity.v = r),
          (this.m_bodyB.c_velocity.w = i));
      }),
      (t.prototype.solvePositionConstraints = function (e) {
        return !0;
      }),
      (t.TYPE = `motor-joint`),
      t
    );
  })(gt),
  pi = Math.PI,
  mi = { maxForce: 0, frequencyHz: 5, dampingRatio: 0.7 },
  hi = (function (e) {
    m(t, e);
    function t(n, r, i, a) {
      var o = this;
      return o instanceof t
        ? ((n = g(n, mi)),
          (o = e.call(this, n, r, i) || this),
          (r = o.m_bodyA),
          (i = o.m_bodyB),
          (o.m_type = t.TYPE),
          D.isValid(a)
            ? (o.m_targetA = D.clone(a))
            : D.isValid(n.target)
              ? (o.m_targetA = D.clone(n.target))
              : (o.m_targetA = D.zero()),
          (o.m_localAnchorB = qe.mulTVec2(i.getTransform(), o.m_targetA)),
          (o.m_maxForce = n.maxForce),
          (o.m_impulse = D.zero()),
          (o.m_frequencyHz = n.frequencyHz),
          (o.m_dampingRatio = n.dampingRatio),
          (o.m_beta = 0),
          (o.m_gamma = 0),
          (o.m_rB = D.zero()),
          (o.m_localCenterB = D.zero()),
          (o.m_invMassB = 0),
          (o.m_invIB = 0),
          (o.m_mass = new Sn()),
          (o.m_C = D.zero()),
          o)
        : new t(n, r, i, a);
    }
    return (
      (t.prototype._serialize = function () {
        return {
          type: this.m_type,
          bodyA: this.m_bodyA,
          bodyB: this.m_bodyB,
          collideConnected: this.m_collideConnected,
          target: this.m_targetA,
          maxForce: this.m_maxForce,
          frequencyHz: this.m_frequencyHz,
          dampingRatio: this.m_dampingRatio,
          _localAnchorB: this.m_localAnchorB,
        };
      }),
      (t._deserialize = function (e, n, r) {
        ((e = h({}, e)),
          (e.bodyA = r(U, e.bodyA, n)),
          (e.bodyB = r(U, e.bodyB, n)),
          (e.target = D.clone(e.target)));
        var i = new t(e);
        return (e._localAnchorB && (i.m_localAnchorB = e._localAnchorB), i);
      }),
      (t.prototype._reset = function (e) {
        (Number.isFinite(e.maxForce) && (this.m_maxForce = e.maxForce),
          Number.isFinite(e.frequencyHz) &&
            (this.m_frequencyHz = e.frequencyHz),
          Number.isFinite(e.dampingRatio) &&
            (this.m_dampingRatio = e.dampingRatio));
      }),
      (t.prototype.setTarget = function (e) {
        D.areEqual(e, this.m_targetA) ||
          (this.m_bodyB.setAwake(!0), this.m_targetA.set(e));
      }),
      (t.prototype.getTarget = function () {
        return this.m_targetA;
      }),
      (t.prototype.setMaxForce = function (e) {
        this.m_maxForce = e;
      }),
      (t.prototype.getMaxForce = function () {
        return this.m_maxForce;
      }),
      (t.prototype.setFrequency = function (e) {
        this.m_frequencyHz = e;
      }),
      (t.prototype.getFrequency = function () {
        return this.m_frequencyHz;
      }),
      (t.prototype.setDampingRatio = function (e) {
        this.m_dampingRatio = e;
      }),
      (t.prototype.getDampingRatio = function () {
        return this.m_dampingRatio;
      }),
      (t.prototype.getAnchorA = function () {
        return D.clone(this.m_targetA);
      }),
      (t.prototype.getAnchorB = function () {
        return this.m_bodyB.getWorldPoint(this.m_localAnchorB);
      }),
      (t.prototype.getReactionForce = function (e) {
        return D.mulNumVec2(e, this.m_impulse);
      }),
      (t.prototype.getReactionTorque = function (e) {
        return e * 0;
      }),
      (t.prototype.shiftOrigin = function (e) {
        this.m_targetA.sub(e);
      }),
      (t.prototype.initVelocityConstraints = function (e) {
        ((this.m_localCenterB = this.m_bodyB.m_sweep.localCenter),
          (this.m_invMassB = this.m_bodyB.m_invMass),
          (this.m_invIB = this.m_bodyB.m_invI));
        var t = this.m_bodyB.c_position,
          n = this.m_bodyB.c_velocity,
          r = t.c,
          i = t.a,
          a = n.v,
          o = n.w,
          s = H.neo(i),
          c = this.m_bodyB.getMass(),
          l = 2 * pi * this.m_frequencyHz,
          u = 2 * c * this.m_dampingRatio * l,
          d = l * l * c,
          f = e.dt;
        ((this.m_gamma = f * (u + f * d)),
          this.m_gamma != 0 && (this.m_gamma = 1 / this.m_gamma),
          (this.m_beta = f * d * this.m_gamma),
          (this.m_rB = H.mulVec2(
            s,
            D.sub(this.m_localAnchorB, this.m_localCenterB),
          )));
        var p = new Sn();
        ((p.ex.x =
          this.m_invMassB +
          this.m_invIB * this.m_rB.y * this.m_rB.y +
          this.m_gamma),
          (p.ex.y = -this.m_invIB * this.m_rB.x * this.m_rB.y),
          (p.ey.x = p.ex.y),
          (p.ey.y =
            this.m_invMassB +
            this.m_invIB * this.m_rB.x * this.m_rB.x +
            this.m_gamma),
          (this.m_mass = p.getInverse()),
          this.m_C.setVec2(r),
          this.m_C.addCombine(1, this.m_rB, -1, this.m_targetA),
          this.m_C.mul(this.m_beta),
          (o *= 0.98),
          e.warmStarting
            ? (this.m_impulse.mul(e.dtRatio),
              a.addMul(this.m_invMassB, this.m_impulse),
              (o += this.m_invIB * D.crossVec2Vec2(this.m_rB, this.m_impulse)))
            : this.m_impulse.setZero(),
          n.v.setVec2(a),
          (n.w = o));
      }),
      (t.prototype.solveVelocityConstraints = function (e) {
        var t = this.m_bodyB.c_velocity,
          n = D.clone(t.v),
          r = t.w,
          i = D.crossNumVec2(r, this.m_rB);
        (i.add(n),
          i.addCombine(1, this.m_C, this.m_gamma, this.m_impulse),
          i.neg());
        var a = Sn.mulVec2(this.m_mass, i),
          o = D.clone(this.m_impulse);
        this.m_impulse.add(a);
        var s = e.dt * this.m_maxForce;
        (this.m_impulse.clamp(s),
          (a = D.sub(this.m_impulse, o)),
          n.addMul(this.m_invMassB, a),
          (r += this.m_invIB * D.crossVec2Vec2(this.m_rB, a)),
          t.v.setVec2(n),
          (t.w = r));
      }),
      (t.prototype.solvePositionConstraints = function (e) {
        return !0;
      }),
      (t.TYPE = `mouse-joint`),
      t
    );
  })(gt),
  gi = Math.abs,
  _i = { collideConnected: !0 },
  vi = (function (e) {
    m(t, e);
    function t(n, r, i, a, o, s, c, l) {
      var u = this;
      return u instanceof t
        ? ((n = g(n, _i)),
          (u = e.call(this, n, r, i) || this),
          (r = u.m_bodyA),
          (i = u.m_bodyB),
          (u.m_type = t.TYPE),
          (u.m_groundAnchorA = D.clone(a || n.groundAnchorA || D.neo(-1, 1))),
          (u.m_groundAnchorB = D.clone(o || n.groundAnchorB || D.neo(1, 1))),
          (u.m_localAnchorA = D.clone(
            s ? r.getLocalPoint(s) : n.localAnchorA || D.neo(-1, 0),
          )),
          (u.m_localAnchorB = D.clone(
            c ? i.getLocalPoint(c) : n.localAnchorB || D.neo(1, 0),
          )),
          (u.m_lengthA = Number.isFinite(n.lengthA)
            ? n.lengthA
            : D.distance(s, a)),
          (u.m_lengthB = Number.isFinite(n.lengthB)
            ? n.lengthB
            : D.distance(c, o)),
          (u.m_ratio = Number.isFinite(l) ? l : n.ratio),
          (u.m_constant = u.m_lengthA + u.m_ratio * u.m_lengthB),
          (u.m_impulse = 0),
          u)
        : new t(n, r, i, a, o, s, c, l);
    }
    return (
      (t.prototype._serialize = function () {
        return {
          type: this.m_type,
          bodyA: this.m_bodyA,
          bodyB: this.m_bodyB,
          collideConnected: this.m_collideConnected,
          groundAnchorA: this.m_groundAnchorA,
          groundAnchorB: this.m_groundAnchorB,
          localAnchorA: this.m_localAnchorA,
          localAnchorB: this.m_localAnchorB,
          lengthA: this.m_lengthA,
          lengthB: this.m_lengthB,
          ratio: this.m_ratio,
        };
      }),
      (t._deserialize = function (e, n, r) {
        return (
          (e = h({}, e)),
          (e.bodyA = r(U, e.bodyA, n)),
          (e.bodyB = r(U, e.bodyB, n)),
          new t(e)
        );
      }),
      (t.prototype._reset = function (e) {
        (D.isValid(e.groundAnchorA) &&
          this.m_groundAnchorA.set(e.groundAnchorA),
          D.isValid(e.groundAnchorB) &&
            this.m_groundAnchorB.set(e.groundAnchorB),
          D.isValid(e.localAnchorA)
            ? this.m_localAnchorA.set(e.localAnchorA)
            : D.isValid(e.anchorA) &&
              this.m_localAnchorA.set(this.m_bodyA.getLocalPoint(e.anchorA)),
          D.isValid(e.localAnchorB)
            ? this.m_localAnchorB.set(e.localAnchorB)
            : D.isValid(e.anchorB) &&
              this.m_localAnchorB.set(this.m_bodyB.getLocalPoint(e.anchorB)),
          Number.isFinite(e.lengthA) && (this.m_lengthA = e.lengthA),
          Number.isFinite(e.lengthB) && (this.m_lengthB = e.lengthB),
          Number.isFinite(e.ratio) && (this.m_ratio = e.ratio));
      }),
      (t.prototype.getGroundAnchorA = function () {
        return this.m_groundAnchorA;
      }),
      (t.prototype.getGroundAnchorB = function () {
        return this.m_groundAnchorB;
      }),
      (t.prototype.getLengthA = function () {
        return this.m_lengthA;
      }),
      (t.prototype.getLengthB = function () {
        return this.m_lengthB;
      }),
      (t.prototype.getRatio = function () {
        return this.m_ratio;
      }),
      (t.prototype.getCurrentLengthA = function () {
        var e = this.m_bodyA.getWorldPoint(this.m_localAnchorA),
          t = this.m_groundAnchorA;
        return D.distance(e, t);
      }),
      (t.prototype.getCurrentLengthB = function () {
        var e = this.m_bodyB.getWorldPoint(this.m_localAnchorB),
          t = this.m_groundAnchorB;
        return D.distance(e, t);
      }),
      (t.prototype.shiftOrigin = function (e) {
        (this.m_groundAnchorA.sub(e), this.m_groundAnchorB.sub(e));
      }),
      (t.prototype.getAnchorA = function () {
        return this.m_bodyA.getWorldPoint(this.m_localAnchorA);
      }),
      (t.prototype.getAnchorB = function () {
        return this.m_bodyB.getWorldPoint(this.m_localAnchorB);
      }),
      (t.prototype.getReactionForce = function (e) {
        return D.mulNumVec2(this.m_impulse, this.m_uB).mul(e);
      }),
      (t.prototype.getReactionTorque = function (e) {
        return 0;
      }),
      (t.prototype.initVelocityConstraints = function (e) {
        ((this.m_localCenterA = this.m_bodyA.m_sweep.localCenter),
          (this.m_localCenterB = this.m_bodyB.m_sweep.localCenter),
          (this.m_invMassA = this.m_bodyA.m_invMass),
          (this.m_invMassB = this.m_bodyB.m_invMass),
          (this.m_invIA = this.m_bodyA.m_invI),
          (this.m_invIB = this.m_bodyB.m_invI));
        var t = this.m_bodyA.c_position.c,
          n = this.m_bodyA.c_position.a,
          r = this.m_bodyA.c_velocity.v,
          i = this.m_bodyA.c_velocity.w,
          a = this.m_bodyB.c_position.c,
          o = this.m_bodyB.c_position.a,
          s = this.m_bodyB.c_velocity.v,
          c = this.m_bodyB.c_velocity.w,
          l = H.neo(n),
          u = H.neo(o);
        ((this.m_rA = H.mulVec2(
          l,
          D.sub(this.m_localAnchorA, this.m_localCenterA),
        )),
          (this.m_rB = H.mulVec2(
            u,
            D.sub(this.m_localAnchorB, this.m_localCenterB),
          )),
          (this.m_uA = D.sub(D.add(t, this.m_rA), this.m_groundAnchorA)),
          (this.m_uB = D.sub(D.add(a, this.m_rB), this.m_groundAnchorB)));
        var d = this.m_uA.length(),
          f = this.m_uB.length();
        (d > 10 * M.linearSlop ? this.m_uA.mul(1 / d) : this.m_uA.setZero(),
          f > 10 * M.linearSlop ? this.m_uB.mul(1 / f) : this.m_uB.setZero());
        var p = D.crossVec2Vec2(this.m_rA, this.m_uA),
          m = D.crossVec2Vec2(this.m_rB, this.m_uB),
          h = this.m_invMassA + this.m_invIA * p * p,
          g = this.m_invMassB + this.m_invIB * m * m;
        if (
          ((this.m_mass = h + this.m_ratio * this.m_ratio * g),
          this.m_mass > 0 && (this.m_mass = 1 / this.m_mass),
          e.warmStarting)
        ) {
          this.m_impulse *= e.dtRatio;
          var _ = D.mulNumVec2(-this.m_impulse, this.m_uA),
            v = D.mulNumVec2(-this.m_ratio * this.m_impulse, this.m_uB);
          (r.addMul(this.m_invMassA, _),
            (i += this.m_invIA * D.crossVec2Vec2(this.m_rA, _)),
            s.addMul(this.m_invMassB, v),
            (c += this.m_invIB * D.crossVec2Vec2(this.m_rB, v)));
        } else this.m_impulse = 0;
        ((this.m_bodyA.c_velocity.v = r),
          (this.m_bodyA.c_velocity.w = i),
          (this.m_bodyB.c_velocity.v = s),
          (this.m_bodyB.c_velocity.w = c));
      }),
      (t.prototype.solveVelocityConstraints = function (e) {
        var t = this.m_bodyA.c_velocity.v,
          n = this.m_bodyA.c_velocity.w,
          r = this.m_bodyB.c_velocity.v,
          i = this.m_bodyB.c_velocity.w,
          a = D.add(t, D.crossNumVec2(n, this.m_rA)),
          o = D.add(r, D.crossNumVec2(i, this.m_rB)),
          s = -D.dot(this.m_uA, a) - this.m_ratio * D.dot(this.m_uB, o),
          c = -this.m_mass * s;
        this.m_impulse += c;
        var l = D.mulNumVec2(-c, this.m_uA),
          u = D.mulNumVec2(-this.m_ratio * c, this.m_uB);
        (t.addMul(this.m_invMassA, l),
          (n += this.m_invIA * D.crossVec2Vec2(this.m_rA, l)),
          r.addMul(this.m_invMassB, u),
          (i += this.m_invIB * D.crossVec2Vec2(this.m_rB, u)),
          (this.m_bodyA.c_velocity.v = t),
          (this.m_bodyA.c_velocity.w = n),
          (this.m_bodyB.c_velocity.v = r),
          (this.m_bodyB.c_velocity.w = i));
      }),
      (t.prototype.solvePositionConstraints = function (e) {
        var t = this.m_bodyA.c_position.c,
          n = this.m_bodyA.c_position.a,
          r = this.m_bodyB.c_position.c,
          i = this.m_bodyB.c_position.a,
          a = H.neo(n),
          o = H.neo(i),
          s = H.mulVec2(a, D.sub(this.m_localAnchorA, this.m_localCenterA)),
          c = H.mulVec2(o, D.sub(this.m_localAnchorB, this.m_localCenterB)),
          l = D.sub(D.add(t, this.m_rA), this.m_groundAnchorA),
          u = D.sub(D.add(r, this.m_rB), this.m_groundAnchorB),
          d = l.length(),
          f = u.length();
        (d > 10 * M.linearSlop ? l.mul(1 / d) : l.setZero(),
          f > 10 * M.linearSlop ? u.mul(1 / f) : u.setZero());
        var p = D.crossVec2Vec2(s, l),
          m = D.crossVec2Vec2(c, u),
          h = this.m_invMassA + this.m_invIA * p * p,
          g = this.m_invMassB + this.m_invIB * m * m,
          _ = h + this.m_ratio * this.m_ratio * g;
        _ > 0 && (_ = 1 / _);
        var v = this.m_constant - d - this.m_ratio * f,
          y = gi(v),
          b = -_ * v,
          x = D.mulNumVec2(-b, l),
          S = D.mulNumVec2(-this.m_ratio * b, u);
        return (
          t.addMul(this.m_invMassA, x),
          (n += this.m_invIA * D.crossVec2Vec2(s, x)),
          r.addMul(this.m_invMassB, S),
          (i += this.m_invIB * D.crossVec2Vec2(c, S)),
          (this.m_bodyA.c_position.c = t),
          (this.m_bodyA.c_position.a = n),
          (this.m_bodyB.c_position.c = r),
          (this.m_bodyB.c_position.a = i),
          y < M.linearSlop
        );
      }),
      (t.TYPE = `pulley-joint`),
      t
    );
  })(gt),
  yi = Math.min,
  bi;
(function (e) {
  ((e[(e.inactiveLimit = 0)] = `inactiveLimit`),
    (e[(e.atLowerLimit = 1)] = `atLowerLimit`),
    (e[(e.atUpperLimit = 2)] = `atUpperLimit`),
    (e[(e.equalLimits = 3)] = `equalLimits`));
})((bi ||= {}));
var xi = { maxLength: 0 },
  Si = (function (e) {
    m(t, e);
    function t(n, r, i, a) {
      var o = this;
      return o instanceof t
        ? ((n = g(n, xi)),
          (o = e.call(this, n, r, i) || this),
          (r = o.m_bodyA),
          (i = o.m_bodyB),
          (o.m_type = t.TYPE),
          (o.m_localAnchorA = D.clone(
            a ? r.getLocalPoint(a) : n.localAnchorA || D.neo(-1, 0),
          )),
          (o.m_localAnchorB = D.clone(
            a ? i.getLocalPoint(a) : n.localAnchorB || D.neo(1, 0),
          )),
          (o.m_maxLength = n.maxLength),
          (o.m_mass = 0),
          (o.m_impulse = 0),
          (o.m_length = 0),
          (o.m_state = bi.inactiveLimit),
          o)
        : new t(n, r, i, a);
    }
    return (
      (t.prototype._serialize = function () {
        return {
          type: this.m_type,
          bodyA: this.m_bodyA,
          bodyB: this.m_bodyB,
          collideConnected: this.m_collideConnected,
          localAnchorA: this.m_localAnchorA,
          localAnchorB: this.m_localAnchorB,
          maxLength: this.m_maxLength,
        };
      }),
      (t._deserialize = function (e, n, r) {
        return (
          (e = h({}, e)),
          (e.bodyA = r(U, e.bodyA, n)),
          (e.bodyB = r(U, e.bodyB, n)),
          new t(e)
        );
      }),
      (t.prototype._reset = function (e) {
        Number.isFinite(e.maxLength) && (this.m_maxLength = e.maxLength);
      }),
      (t.prototype.getLocalAnchorA = function () {
        return this.m_localAnchorA;
      }),
      (t.prototype.getLocalAnchorB = function () {
        return this.m_localAnchorB;
      }),
      (t.prototype.setMaxLength = function (e) {
        this.m_maxLength = e;
      }),
      (t.prototype.getMaxLength = function () {
        return this.m_maxLength;
      }),
      (t.prototype.getLimitState = function () {
        return this.m_state;
      }),
      (t.prototype.getAnchorA = function () {
        return this.m_bodyA.getWorldPoint(this.m_localAnchorA);
      }),
      (t.prototype.getAnchorB = function () {
        return this.m_bodyB.getWorldPoint(this.m_localAnchorB);
      }),
      (t.prototype.getReactionForce = function (e) {
        return D.mulNumVec2(this.m_impulse, this.m_u).mul(e);
      }),
      (t.prototype.getReactionTorque = function (e) {
        return 0;
      }),
      (t.prototype.initVelocityConstraints = function (e) {
        ((this.m_localCenterA = this.m_bodyA.m_sweep.localCenter),
          (this.m_localCenterB = this.m_bodyB.m_sweep.localCenter),
          (this.m_invMassA = this.m_bodyA.m_invMass),
          (this.m_invMassB = this.m_bodyB.m_invMass),
          (this.m_invIA = this.m_bodyA.m_invI),
          (this.m_invIB = this.m_bodyB.m_invI));
        var t = this.m_bodyA.c_position.c,
          n = this.m_bodyA.c_position.a,
          r = this.m_bodyA.c_velocity.v,
          i = this.m_bodyA.c_velocity.w,
          a = this.m_bodyB.c_position.c,
          o = this.m_bodyB.c_position.a,
          s = this.m_bodyB.c_velocity.v,
          c = this.m_bodyB.c_velocity.w,
          l = H.neo(n),
          u = H.neo(o);
        if (
          ((this.m_rA = H.mulSub(l, this.m_localAnchorA, this.m_localCenterA)),
          (this.m_rB = H.mulSub(u, this.m_localAnchorB, this.m_localCenterB)),
          (this.m_u = D.zero()),
          this.m_u.addCombine(1, a, 1, this.m_rB),
          this.m_u.subCombine(1, t, 1, this.m_rA),
          (this.m_length = this.m_u.length()),
          (this.m_state =
            this.m_length - this.m_maxLength > 0
              ? bi.atUpperLimit
              : bi.inactiveLimit),
          this.m_length > M.linearSlop)
        )
          this.m_u.mul(1 / this.m_length);
        else {
          (this.m_u.setZero(), (this.m_mass = 0), (this.m_impulse = 0));
          return;
        }
        var d = D.crossVec2Vec2(this.m_rA, this.m_u),
          f = D.crossVec2Vec2(this.m_rB, this.m_u),
          p =
            this.m_invMassA +
            this.m_invIA * d * d +
            this.m_invMassB +
            this.m_invIB * f * f;
        if (((this.m_mass = p == 0 ? 0 : 1 / p), e.warmStarting)) {
          this.m_impulse *= e.dtRatio;
          var m = D.mulNumVec2(this.m_impulse, this.m_u);
          (r.subMul(this.m_invMassA, m),
            (i -= this.m_invIA * D.crossVec2Vec2(this.m_rA, m)),
            s.addMul(this.m_invMassB, m),
            (c += this.m_invIB * D.crossVec2Vec2(this.m_rB, m)));
        } else this.m_impulse = 0;
        (this.m_bodyA.c_velocity.v.setVec2(r),
          (this.m_bodyA.c_velocity.w = i),
          this.m_bodyB.c_velocity.v.setVec2(s),
          (this.m_bodyB.c_velocity.w = c));
      }),
      (t.prototype.solveVelocityConstraints = function (e) {
        var t = this.m_bodyA.c_velocity.v,
          n = this.m_bodyA.c_velocity.w,
          r = this.m_bodyB.c_velocity.v,
          i = this.m_bodyB.c_velocity.w,
          a = D.addCrossNumVec2(t, n, this.m_rA),
          o = D.addCrossNumVec2(r, i, this.m_rB),
          s = this.m_length - this.m_maxLength,
          c = D.dot(this.m_u, D.sub(o, a));
        s < 0 && (c += e.inv_dt * s);
        var l = -this.m_mass * c,
          u = this.m_impulse;
        ((this.m_impulse = yi(0, this.m_impulse + l)),
          (l = this.m_impulse - u));
        var d = D.mulNumVec2(l, this.m_u);
        (t.subMul(this.m_invMassA, d),
          (n -= this.m_invIA * D.crossVec2Vec2(this.m_rA, d)),
          r.addMul(this.m_invMassB, d),
          (i += this.m_invIB * D.crossVec2Vec2(this.m_rB, d)),
          (this.m_bodyA.c_velocity.v = t),
          (this.m_bodyA.c_velocity.w = n),
          (this.m_bodyB.c_velocity.v = r),
          (this.m_bodyB.c_velocity.w = i));
      }),
      (t.prototype.solvePositionConstraints = function (e) {
        var t = this.m_bodyA.c_position.c,
          n = this.m_bodyA.c_position.a,
          r = this.m_bodyB.c_position.c,
          i = this.m_bodyB.c_position.a,
          a = H.neo(n),
          o = H.neo(i),
          s = H.mulSub(a, this.m_localAnchorA, this.m_localCenterA),
          c = H.mulSub(o, this.m_localAnchorB, this.m_localCenterB),
          l = D.zero();
        (l.addCombine(1, r, 1, c), l.subCombine(1, t, 1, s));
        var u = l.normalize(),
          d = u - this.m_maxLength;
        d = x(d, 0, M.maxLinearCorrection);
        var f = -this.m_mass * d,
          p = D.mulNumVec2(f, l);
        return (
          t.subMul(this.m_invMassA, p),
          (n -= this.m_invIA * D.crossVec2Vec2(s, p)),
          r.addMul(this.m_invMassB, p),
          (i += this.m_invIB * D.crossVec2Vec2(c, p)),
          this.m_bodyA.c_position.c.setVec2(t),
          (this.m_bodyA.c_position.a = n),
          this.m_bodyB.c_position.c.setVec2(r),
          (this.m_bodyB.c_position.a = i),
          u - this.m_maxLength < M.linearSlop
        );
      }),
      (t.TYPE = `rope-joint`),
      t
    );
  })(gt),
  Ci = Math.abs,
  wi = Math.PI,
  Ti = { frequencyHz: 0, dampingRatio: 0 },
  Ei = (function (e) {
    m(t, e);
    function t(n, r, i, a) {
      var o = this;
      return o instanceof t
        ? ((n = g(n, Ti)),
          (o = e.call(this, n, r, i) || this),
          (r = o.m_bodyA),
          (i = o.m_bodyB),
          (o.m_type = t.TYPE),
          (o.m_localAnchorA = D.clone(
            a ? r.getLocalPoint(a) : n.localAnchorA || D.zero(),
          )),
          (o.m_localAnchorB = D.clone(
            a ? i.getLocalPoint(a) : n.localAnchorB || D.zero(),
          )),
          (o.m_referenceAngle = Number.isFinite(n.referenceAngle)
            ? n.referenceAngle
            : i.getAngle() - r.getAngle()),
          (o.m_frequencyHz = n.frequencyHz),
          (o.m_dampingRatio = n.dampingRatio),
          (o.m_impulse = new q()),
          (o.m_bias = 0),
          (o.m_gamma = 0),
          (o.m_mass = new Qr()),
          o)
        : new t(n, r, i, a);
    }
    return (
      (t.prototype._serialize = function () {
        return {
          type: this.m_type,
          bodyA: this.m_bodyA,
          bodyB: this.m_bodyB,
          collideConnected: this.m_collideConnected,
          frequencyHz: this.m_frequencyHz,
          dampingRatio: this.m_dampingRatio,
          localAnchorA: this.m_localAnchorA,
          localAnchorB: this.m_localAnchorB,
          referenceAngle: this.m_referenceAngle,
        };
      }),
      (t._deserialize = function (e, n, r) {
        return (
          (e = h({}, e)),
          (e.bodyA = r(U, e.bodyA, n)),
          (e.bodyB = r(U, e.bodyB, n)),
          new t(e)
        );
      }),
      (t.prototype._reset = function (e) {
        (e.anchorA
          ? this.m_localAnchorA.setVec2(this.m_bodyA.getLocalPoint(e.anchorA))
          : e.localAnchorA && this.m_localAnchorA.setVec2(e.localAnchorA),
          e.anchorB
            ? this.m_localAnchorB.setVec2(this.m_bodyB.getLocalPoint(e.anchorB))
            : e.localAnchorB && this.m_localAnchorB.setVec2(e.localAnchorB),
          Number.isFinite(e.frequencyHz) &&
            (this.m_frequencyHz = e.frequencyHz),
          Number.isFinite(e.dampingRatio) &&
            (this.m_dampingRatio = e.dampingRatio));
      }),
      (t.prototype.getLocalAnchorA = function () {
        return this.m_localAnchorA;
      }),
      (t.prototype.getLocalAnchorB = function () {
        return this.m_localAnchorB;
      }),
      (t.prototype.getReferenceAngle = function () {
        return this.m_referenceAngle;
      }),
      (t.prototype.setFrequency = function (e) {
        this.m_frequencyHz = e;
      }),
      (t.prototype.getFrequency = function () {
        return this.m_frequencyHz;
      }),
      (t.prototype.setDampingRatio = function (e) {
        this.m_dampingRatio = e;
      }),
      (t.prototype.getDampingRatio = function () {
        return this.m_dampingRatio;
      }),
      (t.prototype.getAnchorA = function () {
        return this.m_bodyA.getWorldPoint(this.m_localAnchorA);
      }),
      (t.prototype.getAnchorB = function () {
        return this.m_bodyB.getWorldPoint(this.m_localAnchorB);
      }),
      (t.prototype.getReactionForce = function (e) {
        return D.neo(this.m_impulse.x, this.m_impulse.y).mul(e);
      }),
      (t.prototype.getReactionTorque = function (e) {
        return e * this.m_impulse.z;
      }),
      (t.prototype.initVelocityConstraints = function (e) {
        ((this.m_localCenterA = this.m_bodyA.m_sweep.localCenter),
          (this.m_localCenterB = this.m_bodyB.m_sweep.localCenter),
          (this.m_invMassA = this.m_bodyA.m_invMass),
          (this.m_invMassB = this.m_bodyB.m_invMass),
          (this.m_invIA = this.m_bodyA.m_invI),
          (this.m_invIB = this.m_bodyB.m_invI));
        var t = this.m_bodyA.c_position.a,
          n = this.m_bodyA.c_velocity.v,
          r = this.m_bodyA.c_velocity.w,
          i = this.m_bodyB.c_position.a,
          a = this.m_bodyB.c_velocity.v,
          o = this.m_bodyB.c_velocity.w,
          s = H.neo(t),
          c = H.neo(i);
        ((this.m_rA = H.mulVec2(
          s,
          D.sub(this.m_localAnchorA, this.m_localCenterA),
        )),
          (this.m_rB = H.mulVec2(
            c,
            D.sub(this.m_localAnchorB, this.m_localCenterB),
          )));
        var l = this.m_invMassA,
          u = this.m_invMassB,
          d = this.m_invIA,
          f = this.m_invIB,
          p = new Qr();
        if (
          ((p.ex.x =
            l +
            u +
            this.m_rA.y * this.m_rA.y * d +
            this.m_rB.y * this.m_rB.y * f),
          (p.ey.x =
            -this.m_rA.y * this.m_rA.x * d - this.m_rB.y * this.m_rB.x * f),
          (p.ez.x = -this.m_rA.y * d - this.m_rB.y * f),
          (p.ex.y = p.ey.x),
          (p.ey.y =
            l +
            u +
            this.m_rA.x * this.m_rA.x * d +
            this.m_rB.x * this.m_rB.x * f),
          (p.ez.y = this.m_rA.x * d + this.m_rB.x * f),
          (p.ex.z = p.ez.x),
          (p.ey.z = p.ez.y),
          (p.ez.z = d + f),
          this.m_frequencyHz > 0)
        ) {
          p.getInverse22(this.m_mass);
          var m = d + f,
            h = m > 0 ? 1 / m : 0,
            g = i - t - this.m_referenceAngle,
            _ = 2 * wi * this.m_frequencyHz,
            v = 2 * h * this.m_dampingRatio * _,
            y = h * _ * _,
            b = e.dt;
          ((this.m_gamma = b * (v + b * y)),
            (this.m_gamma = this.m_gamma == 0 ? 0 : 1 / this.m_gamma),
            (this.m_bias = g * b * y * this.m_gamma),
            (m += this.m_gamma),
            (this.m_mass.ez.z = m == 0 ? 0 : 1 / m));
        } else
          p.ez.z == 0
            ? (p.getInverse22(this.m_mass),
              (this.m_gamma = 0),
              (this.m_bias = 0))
            : (p.getSymInverse33(this.m_mass),
              (this.m_gamma = 0),
              (this.m_bias = 0));
        if (e.warmStarting) {
          this.m_impulse.mul(e.dtRatio);
          var x = D.neo(this.m_impulse.x, this.m_impulse.y);
          (n.subMul(l, x),
            (r -= d * (D.crossVec2Vec2(this.m_rA, x) + this.m_impulse.z)),
            a.addMul(u, x),
            (o += f * (D.crossVec2Vec2(this.m_rB, x) + this.m_impulse.z)));
        } else this.m_impulse.setZero();
        ((this.m_bodyA.c_velocity.v = n),
          (this.m_bodyA.c_velocity.w = r),
          (this.m_bodyB.c_velocity.v = a),
          (this.m_bodyB.c_velocity.w = o));
      }),
      (t.prototype.solveVelocityConstraints = function (e) {
        var t = this.m_bodyA.c_velocity.v,
          n = this.m_bodyA.c_velocity.w,
          r = this.m_bodyB.c_velocity.v,
          i = this.m_bodyB.c_velocity.w,
          a = this.m_invMassA,
          o = this.m_invMassB,
          s = this.m_invIA,
          c = this.m_invIB;
        if (this.m_frequencyHz > 0) {
          var l = i - n,
            u =
              -this.m_mass.ez.z *
              (l + this.m_bias + this.m_gamma * this.m_impulse.z);
          ((this.m_impulse.z += u), (n -= s * u), (i += c * u));
          var d = D.zero();
          (d.addCombine(1, r, 1, D.crossNumVec2(i, this.m_rB)),
            d.subCombine(1, t, 1, D.crossNumVec2(n, this.m_rA)));
          var f = D.neg(Qr.mulVec2(this.m_mass, d));
          ((this.m_impulse.x += f.x), (this.m_impulse.y += f.y));
          var p = D.clone(f);
          (t.subMul(a, p),
            (n -= s * D.crossVec2Vec2(this.m_rA, p)),
            r.addMul(o, p),
            (i += c * D.crossVec2Vec2(this.m_rB, p)));
        } else {
          var d = D.zero();
          (d.addCombine(1, r, 1, D.crossNumVec2(i, this.m_rB)),
            d.subCombine(1, t, 1, D.crossNumVec2(n, this.m_rA)));
          var l = i - n,
            m = new q(d.x, d.y, l),
            h = q.neg(Qr.mulVec3(this.m_mass, m));
          this.m_impulse.add(h);
          var p = D.neo(h.x, h.y);
          (t.subMul(a, p),
            (n -= s * (D.crossVec2Vec2(this.m_rA, p) + h.z)),
            r.addMul(o, p),
            (i += c * (D.crossVec2Vec2(this.m_rB, p) + h.z)));
        }
        ((this.m_bodyA.c_velocity.v = t),
          (this.m_bodyA.c_velocity.w = n),
          (this.m_bodyB.c_velocity.v = r),
          (this.m_bodyB.c_velocity.w = i));
      }),
      (t.prototype.solvePositionConstraints = function (e) {
        var t = this.m_bodyA.c_position.c,
          n = this.m_bodyA.c_position.a,
          r = this.m_bodyB.c_position.c,
          i = this.m_bodyB.c_position.a,
          a = H.neo(n),
          o = H.neo(i),
          s = this.m_invMassA,
          c = this.m_invMassB,
          l = this.m_invIA,
          u = this.m_invIB,
          d = H.mulVec2(a, D.sub(this.m_localAnchorA, this.m_localCenterA)),
          f = H.mulVec2(o, D.sub(this.m_localAnchorB, this.m_localCenterB)),
          p,
          m,
          h = new Qr();
        if (
          ((h.ex.x = s + c + d.y * d.y * l + f.y * f.y * u),
          (h.ey.x = -d.y * d.x * l - f.y * f.x * u),
          (h.ez.x = -d.y * l - f.y * u),
          (h.ex.y = h.ey.x),
          (h.ey.y = s + c + d.x * d.x * l + f.x * f.x * u),
          (h.ez.y = d.x * l + f.x * u),
          (h.ex.z = h.ez.x),
          (h.ey.z = h.ez.y),
          (h.ez.z = l + u),
          this.m_frequencyHz > 0)
        ) {
          var g = D.zero();
          (g.addCombine(1, r, 1, f),
            g.subCombine(1, t, 1, d),
            (p = g.length()),
            (m = 0));
          var _ = D.neg(h.solve22(g));
          (t.subMul(s, _),
            (n -= l * D.crossVec2Vec2(d, _)),
            r.addMul(c, _),
            (i += u * D.crossVec2Vec2(f, _)));
        } else {
          var g = D.zero();
          (g.addCombine(1, r, 1, f), g.subCombine(1, t, 1, d));
          var v = i - n - this.m_referenceAngle;
          ((p = g.length()), (m = Ci(v)));
          var y = new q(g.x, g.y, v),
            b = new q();
          if (h.ez.z > 0) b = q.neg(h.solve33(y));
          else {
            var x = D.neg(h.solve22(g));
            b.set(x.x, x.y, 0);
          }
          var _ = D.neo(b.x, b.y);
          (t.subMul(s, _),
            (n -= l * (D.crossVec2Vec2(d, _) + b.z)),
            r.addMul(c, _),
            (i += u * (D.crossVec2Vec2(f, _) + b.z)));
        }
        return (
          (this.m_bodyA.c_position.c = t),
          (this.m_bodyA.c_position.a = n),
          (this.m_bodyB.c_position.c = r),
          (this.m_bodyB.c_position.a = i),
          p <= M.linearSlop && m <= M.angularSlop
        );
      }),
      (t.TYPE = `weld-joint`),
      t
    );
  })(gt),
  Di = Math.abs,
  Oi = Math.PI,
  ki = {
    enableMotor: !1,
    maxMotorTorque: 0,
    motorSpeed: 0,
    frequencyHz: 2,
    dampingRatio: 0.7,
  },
  Ai = (function (e) {
    m(t, e);
    function t(n, r, i, a, o) {
      var s = this;
      return s instanceof t
        ? ((n = g(n, ki)),
          (s = e.call(this, n, r, i) || this),
          (r = s.m_bodyA),
          (i = s.m_bodyB),
          (s.m_ax = D.zero()),
          (s.m_ay = D.zero()),
          (s.m_type = t.TYPE),
          (s.m_localAnchorA = D.clone(
            a ? r.getLocalPoint(a) : n.localAnchorA || D.zero(),
          )),
          (s.m_localAnchorB = D.clone(
            a ? i.getLocalPoint(a) : n.localAnchorB || D.zero(),
          )),
          D.isValid(o)
            ? (s.m_localXAxisA = r.getLocalVector(o))
            : D.isValid(n.localAxisA)
              ? (s.m_localXAxisA = D.clone(n.localAxisA))
              : D.isValid(n.localAxis)
                ? (s.m_localXAxisA = D.clone(n.localAxis))
                : (s.m_localXAxisA = D.neo(1, 0)),
          (s.m_localYAxisA = D.crossNumVec2(1, s.m_localXAxisA)),
          (s.m_mass = 0),
          (s.m_impulse = 0),
          (s.m_motorMass = 0),
          (s.m_motorImpulse = 0),
          (s.m_springMass = 0),
          (s.m_springImpulse = 0),
          (s.m_maxMotorTorque = n.maxMotorTorque),
          (s.m_motorSpeed = n.motorSpeed),
          (s.m_enableMotor = n.enableMotor),
          (s.m_frequencyHz = n.frequencyHz),
          (s.m_dampingRatio = n.dampingRatio),
          (s.m_bias = 0),
          (s.m_gamma = 0),
          s)
        : new t(n, r, i, a, o);
    }
    return (
      (t.prototype._serialize = function () {
        return {
          type: this.m_type,
          bodyA: this.m_bodyA,
          bodyB: this.m_bodyB,
          collideConnected: this.m_collideConnected,
          enableMotor: this.m_enableMotor,
          maxMotorTorque: this.m_maxMotorTorque,
          motorSpeed: this.m_motorSpeed,
          frequencyHz: this.m_frequencyHz,
          dampingRatio: this.m_dampingRatio,
          localAnchorA: this.m_localAnchorA,
          localAnchorB: this.m_localAnchorB,
          localAxisA: this.m_localXAxisA,
        };
      }),
      (t._deserialize = function (e, n, r) {
        return (
          (e = h({}, e)),
          (e.bodyA = r(U, e.bodyA, n)),
          (e.bodyB = r(U, e.bodyB, n)),
          new t(e)
        );
      }),
      (t.prototype._reset = function (e) {
        (e.anchorA
          ? this.m_localAnchorA.setVec2(this.m_bodyA.getLocalPoint(e.anchorA))
          : e.localAnchorA && this.m_localAnchorA.setVec2(e.localAnchorA),
          e.anchorB
            ? this.m_localAnchorB.setVec2(this.m_bodyB.getLocalPoint(e.anchorB))
            : e.localAnchorB && this.m_localAnchorB.setVec2(e.localAnchorB),
          e.localAxisA &&
            (this.m_localXAxisA.setVec2(e.localAxisA),
            this.m_localYAxisA.setVec2(D.crossNumVec2(1, e.localAxisA))),
          e.enableMotor !== void 0 && (this.m_enableMotor = e.enableMotor),
          Number.isFinite(e.maxMotorTorque) &&
            (this.m_maxMotorTorque = e.maxMotorTorque),
          Number.isFinite(e.motorSpeed) && (this.m_motorSpeed = e.motorSpeed),
          Number.isFinite(e.frequencyHz) &&
            (this.m_frequencyHz = e.frequencyHz),
          Number.isFinite(e.dampingRatio) &&
            (this.m_dampingRatio = e.dampingRatio));
      }),
      (t.prototype.getLocalAnchorA = function () {
        return this.m_localAnchorA;
      }),
      (t.prototype.getLocalAnchorB = function () {
        return this.m_localAnchorB;
      }),
      (t.prototype.getLocalAxisA = function () {
        return this.m_localXAxisA;
      }),
      (t.prototype.getJointTranslation = function () {
        var e = this.m_bodyA,
          t = this.m_bodyB,
          n = e.getWorldPoint(this.m_localAnchorA),
          r = t.getWorldPoint(this.m_localAnchorB),
          i = D.sub(r, n),
          a = e.getWorldVector(this.m_localXAxisA);
        return D.dot(i, a);
      }),
      (t.prototype.getJointSpeed = function () {
        var e = this.m_bodyA.m_angularVelocity;
        return this.m_bodyB.m_angularVelocity - e;
      }),
      (t.prototype.isMotorEnabled = function () {
        return this.m_enableMotor;
      }),
      (t.prototype.enableMotor = function (e) {
        e != this.m_enableMotor &&
          (this.m_bodyA.setAwake(!0),
          this.m_bodyB.setAwake(!0),
          (this.m_enableMotor = e));
      }),
      (t.prototype.setMotorSpeed = function (e) {
        e != this.m_motorSpeed &&
          (this.m_bodyA.setAwake(!0),
          this.m_bodyB.setAwake(!0),
          (this.m_motorSpeed = e));
      }),
      (t.prototype.getMotorSpeed = function () {
        return this.m_motorSpeed;
      }),
      (t.prototype.setMaxMotorTorque = function (e) {
        e != this.m_maxMotorTorque &&
          (this.m_bodyA.setAwake(!0),
          this.m_bodyB.setAwake(!0),
          (this.m_maxMotorTorque = e));
      }),
      (t.prototype.getMaxMotorTorque = function () {
        return this.m_maxMotorTorque;
      }),
      (t.prototype.getMotorTorque = function (e) {
        return e * this.m_motorImpulse;
      }),
      (t.prototype.setSpringFrequencyHz = function (e) {
        this.m_frequencyHz = e;
      }),
      (t.prototype.getSpringFrequencyHz = function () {
        return this.m_frequencyHz;
      }),
      (t.prototype.setSpringDampingRatio = function (e) {
        this.m_dampingRatio = e;
      }),
      (t.prototype.getSpringDampingRatio = function () {
        return this.m_dampingRatio;
      }),
      (t.prototype.getAnchorA = function () {
        return this.m_bodyA.getWorldPoint(this.m_localAnchorA);
      }),
      (t.prototype.getAnchorB = function () {
        return this.m_bodyB.getWorldPoint(this.m_localAnchorB);
      }),
      (t.prototype.getReactionForce = function (e) {
        return D.combine(
          this.m_impulse,
          this.m_ay,
          this.m_springImpulse,
          this.m_ax,
        ).mul(e);
      }),
      (t.prototype.getReactionTorque = function (e) {
        return e * this.m_motorImpulse;
      }),
      (t.prototype.initVelocityConstraints = function (e) {
        ((this.m_localCenterA = this.m_bodyA.m_sweep.localCenter),
          (this.m_localCenterB = this.m_bodyB.m_sweep.localCenter),
          (this.m_invMassA = this.m_bodyA.m_invMass),
          (this.m_invMassB = this.m_bodyB.m_invMass),
          (this.m_invIA = this.m_bodyA.m_invI),
          (this.m_invIB = this.m_bodyB.m_invI));
        var t = this.m_invMassA,
          n = this.m_invMassB,
          r = this.m_invIA,
          i = this.m_invIB,
          a = this.m_bodyA.c_position.c,
          o = this.m_bodyA.c_position.a,
          s = this.m_bodyA.c_velocity.v,
          c = this.m_bodyA.c_velocity.w,
          l = this.m_bodyB.c_position.c,
          u = this.m_bodyB.c_position.a,
          d = this.m_bodyB.c_velocity.v,
          f = this.m_bodyB.c_velocity.w,
          p = H.neo(o),
          m = H.neo(u),
          h = H.mulVec2(p, D.sub(this.m_localAnchorA, this.m_localCenterA)),
          g = H.mulVec2(m, D.sub(this.m_localAnchorB, this.m_localCenterB)),
          _ = D.zero();
        if (
          (_.addCombine(1, l, 1, g),
          _.subCombine(1, a, 1, h),
          (this.m_ay = H.mulVec2(p, this.m_localYAxisA)),
          (this.m_sAy = D.crossVec2Vec2(D.add(_, h), this.m_ay)),
          (this.m_sBy = D.crossVec2Vec2(g, this.m_ay)),
          (this.m_mass =
            t + n + r * this.m_sAy * this.m_sAy + i * this.m_sBy * this.m_sBy),
          this.m_mass > 0 && (this.m_mass = 1 / this.m_mass),
          (this.m_springMass = 0),
          (this.m_bias = 0),
          (this.m_gamma = 0),
          this.m_frequencyHz > 0)
        ) {
          ((this.m_ax = H.mulVec2(p, this.m_localXAxisA)),
            (this.m_sAx = D.crossVec2Vec2(D.add(_, h), this.m_ax)),
            (this.m_sBx = D.crossVec2Vec2(g, this.m_ax)));
          var v =
            t + n + r * this.m_sAx * this.m_sAx + i * this.m_sBx * this.m_sBx;
          if (v > 0) {
            this.m_springMass = 1 / v;
            var y = D.dot(_, this.m_ax),
              b = 2 * Oi * this.m_frequencyHz,
              x = 2 * this.m_springMass * this.m_dampingRatio * b,
              S = this.m_springMass * b * b,
              C = e.dt;
            ((this.m_gamma = C * (x + C * S)),
              this.m_gamma > 0 && (this.m_gamma = 1 / this.m_gamma),
              (this.m_bias = y * C * S * this.m_gamma),
              (this.m_springMass = v + this.m_gamma),
              this.m_springMass > 0 &&
                (this.m_springMass = 1 / this.m_springMass));
          }
        } else this.m_springImpulse = 0;
        if (
          (this.m_enableMotor
            ? ((this.m_motorMass = r + i),
              this.m_motorMass > 0 && (this.m_motorMass = 1 / this.m_motorMass))
            : ((this.m_motorMass = 0), (this.m_motorImpulse = 0)),
          e.warmStarting)
        ) {
          ((this.m_impulse *= e.dtRatio),
            (this.m_springImpulse *= e.dtRatio),
            (this.m_motorImpulse *= e.dtRatio));
          var w = D.combine(
              this.m_impulse,
              this.m_ay,
              this.m_springImpulse,
              this.m_ax,
            ),
            T =
              this.m_impulse * this.m_sAy +
              this.m_springImpulse * this.m_sAx +
              this.m_motorImpulse,
            E =
              this.m_impulse * this.m_sBy +
              this.m_springImpulse * this.m_sBx +
              this.m_motorImpulse;
          (s.subMul(this.m_invMassA, w),
            (c -= this.m_invIA * T),
            d.addMul(this.m_invMassB, w),
            (f += this.m_invIB * E));
        } else
          ((this.m_impulse = 0),
            (this.m_springImpulse = 0),
            (this.m_motorImpulse = 0));
        (this.m_bodyA.c_velocity.v.setVec2(s),
          (this.m_bodyA.c_velocity.w = c),
          this.m_bodyB.c_velocity.v.setVec2(d),
          (this.m_bodyB.c_velocity.w = f));
      }),
      (t.prototype.solveVelocityConstraints = function (e) {
        var t = this.m_invMassA,
          n = this.m_invMassB,
          r = this.m_invIA,
          i = this.m_invIB,
          a = this.m_bodyA.c_velocity.v,
          o = this.m_bodyA.c_velocity.w,
          s = this.m_bodyB.c_velocity.v,
          c = this.m_bodyB.c_velocity.w,
          l =
            D.dot(this.m_ax, s) -
            D.dot(this.m_ax, a) +
            this.m_sBx * c -
            this.m_sAx * o,
          u =
            -this.m_springMass *
            (l + this.m_bias + this.m_gamma * this.m_springImpulse);
        this.m_springImpulse += u;
        var d = D.mulNumVec2(u, this.m_ax),
          f = u * this.m_sAx,
          p = u * this.m_sBx;
        (a.subMul(t, d), (o -= r * f), s.addMul(n, d), (c += i * p));
        var l = c - o - this.m_motorSpeed,
          u = -this.m_motorMass * l,
          m = this.m_motorImpulse,
          h = e.dt * this.m_maxMotorTorque;
        ((this.m_motorImpulse = x(this.m_motorImpulse + u, -h, h)),
          (u = this.m_motorImpulse - m),
          (o -= r * u),
          (c += i * u));
        var l =
            D.dot(this.m_ay, s) -
            D.dot(this.m_ay, a) +
            this.m_sBy * c -
            this.m_sAy * o,
          u = -this.m_mass * l;
        this.m_impulse += u;
        var d = D.mulNumVec2(u, this.m_ay),
          f = u * this.m_sAy,
          p = u * this.m_sBy;
        (a.subMul(t, d),
          (o -= r * f),
          s.addMul(n, d),
          (c += i * p),
          this.m_bodyA.c_velocity.v.setVec2(a),
          (this.m_bodyA.c_velocity.w = o),
          this.m_bodyB.c_velocity.v.setVec2(s),
          (this.m_bodyB.c_velocity.w = c));
      }),
      (t.prototype.solvePositionConstraints = function (e) {
        var t = this.m_bodyA.c_position.c,
          n = this.m_bodyA.c_position.a,
          r = this.m_bodyB.c_position.c,
          i = this.m_bodyB.c_position.a,
          a = H.neo(n),
          o = H.neo(i),
          s = H.mulVec2(a, D.sub(this.m_localAnchorA, this.m_localCenterA)),
          c = H.mulVec2(o, D.sub(this.m_localAnchorB, this.m_localCenterB)),
          l = D.zero();
        (l.addCombine(1, r, 1, c), l.subCombine(1, t, 1, s));
        var u = H.mulVec2(a, this.m_localYAxisA),
          d = D.crossVec2Vec2(D.add(l, s), u),
          f = D.crossVec2Vec2(c, u),
          p = D.dot(l, u),
          m =
            this.m_invMassA +
            this.m_invMassB +
            this.m_invIA * this.m_sAy * this.m_sAy +
            this.m_invIB * this.m_sBy * this.m_sBy,
          h = m == 0 ? 0 : -p / m,
          g = D.mulNumVec2(h, u),
          _ = h * d,
          v = h * f;
        return (
          t.subMul(this.m_invMassA, g),
          (n -= this.m_invIA * _),
          r.addMul(this.m_invMassB, g),
          (i += this.m_invIB * v),
          this.m_bodyA.c_position.c.setVec2(t),
          (this.m_bodyA.c_position.a = n),
          this.m_bodyB.c_position.c.setVec2(r),
          (this.m_bodyB.c_position.a = i),
          Di(p) <= M.linearSlop
        );
      }),
      (t.TYPE = `wheel-joint`),
      t
    );
  })(gt),
  ji,
  Mi = 0,
  Ni = { World: Tr, Body: U, Joint: gt, Fixture: at, Shape: $e },
  Pi = {
    Vec2: D,
    Vec3: q,
    World: Tr,
    Body: U,
    Joint: gt,
    Fixture: at,
    Shape: $e,
  },
  Fi =
    ((ji = {}),
    (ji[U.STATIC] = U),
    (ji[U.DYNAMIC] = U),
    (ji[U.KINEMATIC] = U),
    (ji[jr.TYPE] = jr),
    (ji[Br.TYPE] = Br),
    (ji[Or.TYPE] = Or),
    (ji[Gr.TYPE] = Gr),
    (ji[Yr.TYPE] = Yr),
    (ji[Zr.TYPE] = Zr),
    (ji[ui.TYPE] = ui),
    (ji[fi.TYPE] = fi),
    (ji[hi.TYPE] = hi),
    (ji[ci.TYPE] = ci),
    (ji[vi.TYPE] = vi),
    (ji[ni.TYPE] = ni),
    (ji[Si.TYPE] = Si),
    (ji[Ei.TYPE] = Ei),
    (ji[Ai.TYPE] = Ai),
    ji),
  Ii = {
    rootClass: Tr,
    preSerialize: function (e) {
      return e;
    },
    postSerialize: function (e, t) {
      return e;
    },
    preDeserialize: function (e) {
      return e;
    },
    postDeserialize: function (e, t) {
      return e;
    },
  },
  Li = (function () {
    function e(e) {
      var t = this;
      ((this.toJson = function (e) {
        var n = t.options.preSerialize,
          r = t.options.postSerialize,
          i = [],
          a = [e],
          o = {};
        function s(e, t) {
          if (((e.__sid = e.__sid || ++Mi), !o[e.__sid])) {
            a.push(e);
            var n = { refIndex: i.length + a.length, refType: t };
            o[e.__sid] = n;
          }
          return o[e.__sid];
        }
        function c(e) {
          e = n(e);
          var t = e._serialize();
          return ((t = r(t, e)), t);
        }
        function l(e, t) {
          if ((t === void 0 && (t = !1), typeof e != `object` || !e)) return e;
          if (typeof e._serialize == `function`) {
            if (!t) {
              for (var n in Ni) if (e instanceof Ni[n]) return s(e, n);
            }
            e = c(e);
          }
          if (Array.isArray(e)) {
            for (var r = [], i = 0; i < e.length; i++) r[i] = l(e[i]);
            e = r;
          } else {
            var r = {};
            for (var i in e) e.hasOwnProperty(i) && (r[i] = l(e[i]));
            e = r;
          }
          return e;
        }
        for (; a.length;) {
          var u = l(a.shift(), !0);
          i.push(u);
        }
        return i;
      }),
        (this.fromJson = function (e) {
          var n = t.options.preDeserialize,
            r = t.options.postDeserialize,
            i = t.options.rootClass,
            a = {};
          function o(e, t, i) {
            if (
              ((e && e._deserialize) || (e = Fi[t.type]), e && e._deserialize)
            ) {
              t = n(t);
              var a = (0, e._deserialize)(t, i, s);
              return ((a = r(a, t)), a);
            }
          }
          function s(t, n, r) {
            if (!(n.refIndex && n.refType)) return o(t, n, r);
            var i = n;
            Pi[i.refType] && (t = Pi[i.refType]);
            var s = i.refIndex;
            if (!a[s]) {
              var c = e[s];
              a[s] = o(t, c, r);
            }
            return a[s];
          }
          return o(i, e[0], null);
        }),
        (this.options = h(h({}, Ii), e)));
    }
    return e;
  })(),
  Ri = new Li({ rootClass: Tr });
((Li.fromJson = Ri.fromJson),
  (Li.toJson = Ri.toJson),
  (function () {
    function e() {}
    return (
      (e.mount = function (e) {
        throw Error(`Not implemented`);
      }),
      (e.start = function (t) {
        var n = e.mount();
        return (n.start(t), n);
      }),
      e
    );
  })());
var zi = (function (e) {
  m(t, e);
  function t(n, r, i, a) {
    var o = this;
    return o instanceof t
      ? ((o = e.call(this) || this), o._setAsBox(n, r, i, a), o)
      : new t(n, r, i, a);
  }
  return ((t.TYPE = `polygon`), t);
})(Br);
Cr.addType(Gr.TYPE, Gr.TYPE, Bi);
function Bi(e, t, n, r, i, a, o) {
  Ui(e, n.getShape(), t, a.getShape(), i);
}
var Vi = N(0, 0),
  Hi = N(0, 0),
  Ui = function (e, t, n, r, i) {
    ((e.pointCount = 0), V(Vi, n, t.m_p), V(Hi, i, r.m_p));
    var a = Ae(Hi, Vi),
      o = t.m_radius + r.m_radius;
    a > o * o ||
      ((e.type = Mn.e_circles),
      P(e.localPoint, t.m_p),
      F(e.localNormal),
      (e.pointCount = 1),
      P(e.points[0].localPoint, r.m_p),
      e.points[0].id.setFeatures(0, G.e_vertex, 0, G.e_vertex));
  };
(Cr.addType(Or.TYPE, Gr.TYPE, Wi), Cr.addType(jr.TYPE, Gr.TYPE, Gi));
function Wi(e, t, n, r, i, a, o) {
  Qi(e, n.getShape(), t, a.getShape(), i);
}
function Gi(e, t, n, r, i, a, o) {
  var s = n.getShape(),
    c = new Or();
  (s.getChildEdge(c, r), Qi(e, c, t, a.getShape(), i));
}
var Ki = N(0, 0),
  qi = N(0, 0),
  Ji = N(0, 0),
  Yi = N(0, 0),
  Xi = N(0, 0),
  Zi = N(0, 0),
  Qi = function (e, t, n, r, i) {
    ((e.pointCount = 0), Re(Yi, i, n, r.m_p));
    var a = t.m_vertex1,
      o = t.m_vertex2;
    I(Ki, o, a);
    var s = B(Ki, o) - B(Ki, Yi),
      c = B(Ki, Yi) - B(Ki, a),
      l = t.m_radius + r.m_radius;
    if (c <= 0) {
      if ((P(Xi, a), Ae(Yi, a) > l * l)) return;
      if (t.m_hasVertex0) {
        var u = t.m_vertex0,
          d = a;
        if ((I(qi, d, u), B(qi, d) - B(qi, Yi) > 0)) return;
      }
      ((e.type = Mn.e_circles),
        F(e.localNormal),
        P(e.localPoint, Xi),
        (e.pointCount = 1),
        P(e.points[0].localPoint, r.m_p),
        e.points[0].id.setFeatures(0, G.e_vertex, 0, G.e_vertex));
    } else if (s <= 0) {
      if ((P(Xi, o), Ae(Yi, Xi) > l * l)) return;
      if (t.m_hasVertex3) {
        var f = t.m_vertex3,
          p = o;
        if ((I(Ji, f, p), B(Ji, Yi) - B(Ji, p) > 0)) return;
      }
      ((e.type = Mn.e_circles),
        F(e.localNormal),
        P(e.localPoint, Xi),
        (e.pointCount = 1),
        P(e.points[0].localPoint, r.m_p),
        e.points[0].id.setFeatures(1, G.e_vertex, 0, G.e_vertex));
    } else {
      var m = Oe(Ki);
      (R(Xi, s / m, a, c / m, o),
        Ae(Yi, Xi) > l * l ||
          (De(Zi, 1, Ki),
          B(Zi, Yi) - B(Zi, a) < 0 && ge(Zi),
          Te(Zi),
          (e.type = Mn.e_faceA),
          P(e.localNormal, Zi),
          P(e.localPoint, a),
          (e.pointCount = 1),
          P(e.points[0].localPoint, r.m_p),
          e.points[0].id.setFeatures(0, G.e_face, 0, G.e_vertex)));
    }
  },
  $i = [new Pn(), new Pn()],
  ea = [new Pn(), new Pn()],
  ta = [new Pn(), new Pn()],
  na = N(0, 0),
  ra = N(0, 0),
  ia = N(0, 0),
  aa = Fe(0, 0, 0),
  oa = N(0, 0),
  sa = N(0, 0),
  ca = N(0, 0),
  la = N(0, 0),
  ua = N(0, 0),
  da = N(0, 0),
  fa = N(0, 0),
  pa = N(0, 0);
Cr.addType(Br.TYPE, Br.TYPE, ma);
function ma(e, t, n, r, i, a, o) {
  va(e, n.getShape(), t, a.getShape(), i);
}
function ha(e, t, n, r, i) {
  var a = e.m_count,
    o = n.m_count,
    s = e.m_normals,
    c = e.m_vertices,
    l = n.m_vertices;
  ze(aa, r, t);
  for (var u = 0, d = -1 / 0, f = 0; f < a; ++f) {
    (Me(ia, aa.q, s[f]), V(ra, aa, c[f]));
    for (var p = 1 / 0, m = 0; m < o; ++m) {
      var h = B(ia, l[m]) - B(ia, ra);
      h < p && (p = h);
    }
    p > d && ((d = p), (u = f));
  }
  ((i.maxSeparation = d), (i.bestIndex = u));
}
function ga(e, t, n, r, i, a) {
  var o = t.m_normals,
    s = i.m_count,
    c = i.m_vertices,
    l = i.m_normals;
  Pe(pa, a.q, n.q, o[r]);
  for (var u = 0, d = 1 / 0, f = 0; f < s; ++f) {
    var p = B(pa, l[f]);
    p < d && ((d = p), (u = f));
  }
  var m = u,
    h = m + 1 < s ? m + 1 : 0;
  (V(e[0].v, a, c[m]),
    e[0].id.setFeatures(r, G.e_face, m, G.e_vertex),
    V(e[1].v, a, c[h]),
    e[1].id.setFeatures(r, G.e_face, h, G.e_vertex));
}
var _a = { maxSeparation: 0, bestIndex: 0 },
  va = function (e, t, n, r, i) {
    e.pointCount = 0;
    var a = t.m_radius + r.m_radius;
    ha(t, n, r, i, _a);
    var o = _a.bestIndex,
      s = _a.maxSeparation;
    if (!(s > a)) {
      ha(r, i, t, n, _a);
      var c = _a.bestIndex,
        l = _a.maxSeparation;
      if (!(l > a)) {
        var u, d, f, p, m, h;
        (l > s + 0.1 * M.linearSlop
          ? ((u = r),
            (d = t),
            (f = i),
            (p = n),
            (m = c),
            (e.type = Mn.e_faceB),
            (h = !0))
          : ((u = t),
            (d = r),
            (f = n),
            (p = i),
            (m = o),
            (e.type = Mn.e_faceA),
            (h = !1)),
          $i[0].recycle(),
          $i[1].recycle(),
          ga($i, u, f, m, d, p));
        var g = u.m_count,
          _ = u.m_vertices,
          v = m,
          y = m + 1 < g ? m + 1 : 0;
        (P(oa, _[v]),
          P(sa, _[y]),
          I(ca, sa, oa),
          Te(ca),
          Ee(la, ca, 1),
          R(ua, 0.5, oa, 0.5, sa),
          Me(da, f.q, ca),
          Ee(fa, da, 1),
          V(oa, f, oa),
          V(sa, f, sa));
        var b = B(fa, oa),
          x = -B(da, oa) + a,
          S = B(da, sa) + a;
        if (
          (ea[0].recycle(),
          ea[1].recycle(),
          ta[0].recycle(),
          ta[1].recycle(),
          he(na, -da.x, -da.y),
          !(Bn(ea, $i, na, x, v) < 2) &&
            (he(na, da.x, da.y), !(Bn(ta, ea, na, S, y) < 2)))
        ) {
          (P(e.localNormal, la), P(e.localPoint, ua));
          for (var C = 0, w = 0; w < ta.length; ++w)
            if (B(fa, ta[w].v) - b <= a) {
              var T = e.points[C];
              (Le(T.localPoint, p, ta[w].v),
                T.id.set(ta[w].id),
                h && T.id.swapFeatures(),
                ++C);
            }
          e.pointCount = C;
        }
      }
    }
  };
Cr.addType(Br.TYPE, Gr.TYPE, ya);
function ya(e, t, n, r, i, a, o) {
  Sa(e, n.getShape(), t, a.getShape(), i);
}
var ba = N(0, 0),
  xa = N(0, 0),
  Sa = function (e, t, n, r, i) {
    ((e.pointCount = 0), Re(ba, i, n, r.m_p));
    for (
      var a = 0,
        o = -1 / 0,
        s = t.m_radius + r.m_radius,
        c = t.m_count,
        l = t.m_vertices,
        u = t.m_normals,
        d = 0;
      d < c;
      ++d
    ) {
      var f = B(u[d], ba) - B(u[d], l[d]);
      if (f > s) return;
      f > o && ((o = f), (a = d));
    }
    var p = a,
      m = p + 1 < c ? p + 1 : 0,
      h = l[p],
      g = l[m];
    if (o < v)
      ((e.pointCount = 1),
        (e.type = Mn.e_faceA),
        P(e.localNormal, u[a]),
        R(e.localPoint, 0.5, h, 0.5, g),
        P(e.points[0].localPoint, r.m_p),
        e.points[0].id.setFeatures(0, G.e_vertex, 0, G.e_vertex));
    else {
      var _ = B(ba, g) - B(ba, h) - B(h, g) + B(h, h),
        y = B(ba, h) - B(ba, g) - B(g, h) + B(g, g);
      if (_ <= 0) {
        if (Ae(ba, h) > s * s) return;
        ((e.pointCount = 1),
          (e.type = Mn.e_faceA),
          I(e.localNormal, ba, h),
          Te(e.localNormal),
          P(e.localPoint, h),
          P(e.points[0].localPoint, r.m_p),
          e.points[0].id.setFeatures(0, G.e_vertex, 0, G.e_vertex));
      } else if (y <= 0) {
        if (Ae(ba, g) > s * s) return;
        ((e.pointCount = 1),
          (e.type = Mn.e_faceA),
          I(e.localNormal, ba, g),
          Te(e.localNormal),
          P(e.localPoint, g),
          P(e.points[0].localPoint, r.m_p),
          e.points[0].id.setFeatures(0, G.e_vertex, 0, G.e_vertex));
      } else {
        if ((R(xa, 0.5, h, 0.5, g), B(ba, u[p]) - B(xa, u[p]) > s)) return;
        ((e.pointCount = 1),
          (e.type = Mn.e_faceA),
          P(e.localNormal, u[p]),
          P(e.localPoint, xa),
          P(e.points[0].localPoint, r.m_p),
          e.points[0].id.setFeatures(0, G.e_vertex, 0, G.e_vertex));
      }
    }
  },
  Ca = Math.min;
(Cr.addType(Or.TYPE, Br.TYPE, wa), Cr.addType(jr.TYPE, Br.TYPE, Ea));
function wa(e, t, n, r, i, a, o) {
  Ya(e, n.getShape(), t, a.getShape(), i);
}
var Ta = new Or();
function Ea(e, t, n, r, i, a, o) {
  (n.getShape().getChildEdge(Ta, r), Ya(e, Ta, t, a.getShape(), i));
}
var Da;
(function (e) {
  ((e[(e.e_unknown = -1)] = `e_unknown`),
    (e[(e.e_edgeA = 1)] = `e_edgeA`),
    (e[(e.e_edgeB = 2)] = `e_edgeB`));
})((Da ||= {}));
var Oa;
(function (e) {
  ((e[(e.e_isolated = 0)] = `e_isolated`),
    (e[(e.e_concave = 1)] = `e_concave`),
    (e[(e.e_convex = 2)] = `e_convex`));
})((Oa ||= {}));
var ka = (function () {
    function e() {}
    return e;
  })(),
  Aa = (function () {
    function e() {
      ((this.vertices = []), (this.normals = []), (this.count = 0));
      for (var e = 0; e < M.maxPolygonVertices; e++)
        (this.vertices.push(N(0, 0)), this.normals.push(N(0, 0)));
    }
    return e;
  })(),
  ja = (function () {
    function e() {
      ((this.v1 = N(0, 0)),
        (this.v2 = N(0, 0)),
        (this.normal = N(0, 0)),
        (this.sideNormal1 = N(0, 0)),
        (this.sideNormal2 = N(0, 0)));
    }
    return (
      (e.prototype.recycle = function () {
        (F(this.v1),
          F(this.v2),
          F(this.normal),
          F(this.sideNormal1),
          F(this.sideNormal2));
      }),
      e
    );
  })(),
  Ma = [new Pn(), new Pn()],
  Na = [new Pn(), new Pn()],
  Pa = [new Pn(), new Pn()],
  Fa = new ka(),
  Ia = new ka(),
  La = new Aa(),
  J = new ja(),
  Ra = N(0, 0),
  za = N(0, 0),
  Ba = N(0, 0),
  Va = N(0, 0),
  Ha = Fe(0, 0, 0),
  Y = N(0, 0),
  Ua = N(0, 0),
  X = N(0, 0),
  Wa = N(0, 0),
  Ga = N(0, 0),
  Ka = N(0, 0),
  qa = N(0, 0),
  Ja = N(0, 0),
  Ya = function (e, t, n, r, i) {
    (ze(Ha, n, i), V(Ra, Ha, r.m_centroid));
    var a = t.m_vertex0,
      o = t.m_vertex1,
      s = t.m_vertex2,
      c = t.m_vertex3,
      l = t.m_hasVertex0,
      u = t.m_hasVertex3;
    (I(Ba, s, o), Te(Ba), he(X, Ba.y, -Ba.x));
    var d = B(X, Ra) - B(X, o),
      f = 0,
      p = 0,
      m = !1,
      h = !1;
    (F(Ua),
      F(Wa),
      l &&
        (I(za, o, a),
        Te(za),
        he(Ua, za.y, -za.x),
        (m = z(za, Ba) >= 0),
        (f = D.dot(Ua, Ra) - D.dot(Ua, a))),
      u &&
        (I(Va, c, s),
        Te(Va),
        he(Wa, Va.y, -Va.x),
        (h = D.crossVec2Vec2(Ba, Va) > 0),
        (p = D.dot(Wa, Ra) - D.dot(Wa, s))));
    var g;
    (F(Y),
      F(Ga),
      F(Ka),
      l && u
        ? m && h
          ? ((g = f >= 0 || d >= 0 || p >= 0),
            g
              ? (P(Y, X), P(Ga, Ua), P(Ka, Wa))
              : (L(Y, -1, X), L(Ga, -1, X), L(Ka, -1, X)))
          : m
            ? ((g = f >= 0 || (d >= 0 && p >= 0)),
              g
                ? (P(Y, X), P(Ga, Ua), P(Ka, X))
                : (L(Y, -1, X), L(Ga, -1, Wa), L(Ka, -1, X)))
            : h
              ? ((g = p >= 0 || (f >= 0 && d >= 0)),
                g
                  ? (P(Y, X), P(Ga, X), P(Ka, Wa))
                  : (L(Y, -1, X), L(Ga, -1, X), L(Ka, -1, Ua)))
              : ((g = f >= 0 && d >= 0 && p >= 0),
                g
                  ? (P(Y, X), P(Ga, X), P(Ka, X))
                  : (L(Y, -1, X), L(Ga, -1, Wa), L(Ka, -1, Ua)))
        : l
          ? m
            ? ((g = f >= 0 || d >= 0),
              g
                ? (P(Y, X), P(Ga, Ua), L(Ka, -1, X))
                : (L(Y, -1, X), P(Ga, X), L(Ka, -1, X)))
            : ((g = f >= 0 && d >= 0),
              g
                ? (P(Y, X), P(Ga, X), L(Ka, -1, X))
                : (L(Y, -1, X), P(Ga, X), L(Ka, -1, Ua)))
          : u
            ? h
              ? ((g = d >= 0 || p >= 0),
                g
                  ? (P(Y, X), L(Ga, -1, X), P(Ka, Wa))
                  : (L(Y, -1, X), L(Ga, -1, X), P(Ka, X)))
              : ((g = d >= 0 && p >= 0),
                g
                  ? (P(Y, X), L(Ga, -1, X), P(Ka, X))
                  : (L(Y, -1, X), L(Ga, -1, Wa), P(Ka, X)))
            : ((g = d >= 0),
              g
                ? (P(Y, X), L(Ga, -1, X), L(Ka, -1, X))
                : (L(Y, -1, X), P(Ga, X), P(Ka, X))),
      (La.count = r.m_count));
    for (var _ = 0; _ < r.m_count; ++_)
      (V(La.vertices[_], Ha, r.m_vertices[_]),
        Me(La.normals[_], Ha.q, r.m_normals[_]));
    var v = r.m_radius + t.m_radius;
    ((e.pointCount = 0),
      (Fa.type = Da.e_edgeA),
      (Fa.index = +!g),
      (Fa.separation = 1 / 0));
    for (var _ = 0; _ < La.count; ++_) {
      var y = B(Y, La.vertices[_]) - B(Y, o);
      y < Fa.separation && (Fa.separation = y);
    }
    if (Fa.type != Da.e_unknown && !(Fa.separation > v)) {
      ((Ia.type = Da.e_unknown),
        (Ia.index = -1),
        (Ia.separation = -1 / 0),
        he(qa, -Y.y, Y.x));
      for (var _ = 0; _ < La.count; ++_) {
        L(Ja, -1, La.normals[_]);
        var y = Ca(
          B(Ja, La.vertices[_]) - B(Ja, o),
          B(Ja, La.vertices[_]) - B(Ja, s),
        );
        if (y > v) {
          ((Ia.type = Da.e_edgeB), (Ia.index = _), (Ia.separation = y));
          break;
        }
        if (B(Ja, qa) >= 0) {
          if (B(Ja, Y) - B(Ka, Y) < -M.angularSlop) continue;
        } else if (B(Ja, Y) - B(Ga, Y) < -M.angularSlop) continue;
        y > Ia.separation &&
          ((Ia.type = Da.e_edgeB), (Ia.index = _), (Ia.separation = y));
      }
      if (!(Ia.type != Da.e_unknown && Ia.separation > v)) {
        var b =
          Ia.type == Da.e_unknown
            ? Fa
            : Ia.separation > 0.98 * Fa.separation + 0.001
              ? Ia
              : Fa;
        if ((Pa[0].recycle(), Pa[1].recycle(), b.type == Da.e_edgeA)) {
          e.type = Mn.e_faceA;
          for (var x = 0, S = B(Y, La.normals[0]), _ = 1; _ < La.count; ++_) {
            var C = B(Y, La.normals[_]);
            C < S && ((S = C), (x = _));
          }
          var w = x,
            T = w + 1 < La.count ? w + 1 : 0;
          (P(Pa[0].v, La.vertices[w]),
            Pa[0].id.setFeatures(0, G.e_face, w, G.e_vertex),
            P(Pa[1].v, La.vertices[T]),
            Pa[1].id.setFeatures(0, G.e_face, T, G.e_vertex),
            g
              ? ((J.i1 = 0), (J.i2 = 1), P(J.v1, o), P(J.v2, s), P(J.normal, X))
              : ((J.i1 = 1),
                (J.i2 = 0),
                P(J.v1, s),
                P(J.v2, o),
                L(J.normal, -1, X)));
        } else
          ((e.type = Mn.e_faceB),
            P(Pa[0].v, o),
            Pa[0].id.setFeatures(0, G.e_vertex, b.index, G.e_face),
            P(Pa[1].v, s),
            Pa[1].id.setFeatures(0, G.e_vertex, b.index, G.e_face),
            (J.i1 = b.index),
            (J.i2 = J.i1 + 1 < La.count ? J.i1 + 1 : 0),
            P(J.v1, La.vertices[J.i1]),
            P(J.v2, La.vertices[J.i2]),
            P(J.normal, La.normals[J.i1]));
        if (
          (he(J.sideNormal1, J.normal.y, -J.normal.x),
          he(J.sideNormal2, -J.sideNormal1.x, -J.sideNormal1.y),
          (J.sideOffset1 = B(J.sideNormal1, J.v1)),
          (J.sideOffset2 = B(J.sideNormal2, J.v2)),
          Ma[0].recycle(),
          Ma[1].recycle(),
          Na[0].recycle(),
          Na[1].recycle(),
          !(
            Bn(Ma, Pa, J.sideNormal1, J.sideOffset1, J.i1) < M.maxManifoldPoints
          ) &&
            !(
              Bn(Na, Ma, J.sideNormal2, J.sideOffset2, J.i2) <
              M.maxManifoldPoints
            ))
        ) {
          b.type == Da.e_edgeA
            ? (P(e.localNormal, J.normal), P(e.localPoint, J.v1))
            : (P(e.localNormal, r.m_normals[J.i1]),
              P(e.localPoint, r.m_vertices[J.i1]));
          for (var E = 0, _ = 0; _ < M.maxManifoldPoints; ++_)
            if (B(J.normal, Na[_].v) - B(J.normal, J.v1) <= v) {
              var O = e.points[E];
              (b.type == Da.e_edgeA
                ? (Le(O.localPoint, Ha, Na[_].v), O.id.set(Na[_].id))
                : (P(O.localPoint, Na[_].v),
                  O.id.set(Na[_].id),
                  O.id.swapFeatures()),
                ++E);
            }
          e.pointCount = E;
        }
      }
    }
  };
(function () {
  function e(e, t) {
    ((this._refMap = {}),
      (this._map = {}),
      (this._xmap = {}),
      (this._data = []),
      (this._entered = []),
      (this._exited = []),
      (this._key = e),
      (this._listener = t));
  }
  return (
    (e.prototype.update = function (e) {
      if (!Array.isArray(e)) throw `Invalid data: ` + e;
      ((this._entered.length = 0),
        (this._exited.length = 0),
        (this._data.length = e.length));
      for (var t = 0; t < e.length; t++)
        if (typeof e[t] == `object` && e[t] !== null) {
          var n = e[t],
            r = this._key(n);
          (this._map[r] ? delete this._map[r] : this._entered.push(n),
            (this._data[t] = n),
            (this._xmap[r] = n));
        }
      for (var r in this._map)
        (this._exited.push(this._map[r]), delete this._map[r]);
      var i = this._map;
      ((this._map = this._xmap), (this._xmap = i));
      for (var t = 0; t < this._exited.length; t++) {
        var n = this._exited[t],
          a = this._key(n),
          o = this._refMap[a];
        (this._listener.exit(n, o), delete this._refMap[a]);
      }
      for (var t = 0; t < this._entered.length; t++) {
        var n = this._entered[t],
          a = this._key(n),
          o = this._listener.enter(n);
        o && (this._refMap[a] = o);
      }
      for (var t = 0; t < this._data.length; t++)
        if (typeof e[t] == `object` && e[t] !== null) {
          var n = this._data[t],
            a = this._key(n),
            o = this._refMap[a];
          this._listener.update(n, o);
        }
      ((this._entered.length = 0),
        (this._exited.length = 0),
        (this._data.length = 0));
    }),
    (e.prototype.ref = function (e) {
      return this._refMap[this._key(e)];
    }),
    e
  );
})();
export {D as Vec2, Tr as World, Br as Polygon, Gr as Circle, zi as Box, ni as RevoluteJoint};
