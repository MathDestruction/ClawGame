import { Vec2, World, Polygon, Circle, Box, RevoluteJoint } from "./engine.mjs";
import { stickPose, gripLimit, RenderBudget } from "./tuning.mjs";
(function () {
  let e = document.createElement(`link`).relList;
  if (e && e.supports && e.supports(`modulepreload`)) return;
  for (let e of document.querySelectorAll(`link[rel="modulepreload"]`)) n(e);
  new MutationObserver((e) => {
    for (let t of e)
      if (t.type === `childList`)
        for (let e of t.addedNodes)
          e.tagName === `LINK` && e.rel === `modulepreload` && n(e);
  }).observe(document, { childList: !0, subtree: !0 });
  function t(e) {
    let t = {};
    return (
      e.integrity && (t.integrity = e.integrity),
      e.referrerPolicy && (t.referrerPolicy = e.referrerPolicy),
      (t.credentials =
        e.crossOrigin === `use-credentials`
          ? `include`
          : e.crossOrigin === `anonymous`
            ? `omit`
            : `same-origin`),
      t
    );
  }
  function n(e) {
    if (e.ep) return;
    e.ep = !0;
    let n = t(e);
    fetch(e.href, n);
  }
})();
var prizes = {
    beanbag: {
      name: `Bean Bag`,
      points: 20,
      color: `#a0d658`,
      width: 1.32,
      height: 0.89,
      density: 1.06,
      friction: 0.82,
      bounce: 0.07,
    },
    star: {
      name: `Felt Star`,
      points: 30,
      color: `#f88094`,
      width: 1.64,
      height: 1.55,
      density: 0.85,
      friction: 0.85,
      bounce: 0.15,
    },
    gem: {
      name: `Prism Gem`,
      points: 40,
      color: `#b58df1`,
      width: 1.02,
      height: 0.94,
      density: 1.28,
      friction: 0.39,
      bounce: 0.22,
    },
    moth: {
      name: `Plush Moth`,
      points: 50,
      color: `#a7a9ff`,
      width: 1.91,
      height: 1.72,
      density: 0.91,
      friction: 0.77,
      bounce: 0.12,
    },
  },
  t = Object.keys(prizes);
function n(t) {
  return typeof t == `string` && Object.hasOwn(prizes, t);
}
var r = {
    beanbag: [558, 109, 422, 358],
    star: [1069, 63, 424, 408],
    gem: [71, 579, 370, 397],
    moth: [523, 571, 490, 407],
  },
  i = `/art/prizes.webp`;
async function a() {
  let e = new Image();
  return (
    (e.src = i),
    await e.decode(),
    Object.fromEntries(
      t.map((t) => {
        let [n, i, a, o] = r[t],
          s = document.createElement(`canvas`),
          c = 200 / Math.max(a, o);
        return (
          (s.width = Math.round(a * c)),
          (s.height = Math.round(o * c)),
          s.getContext(`2d`).drawImage(e, n, i, a, o, 0, 0, s.width, s.height),
          [t, s]
        );
      }),
    )
  );
}
function o(e, t) {
  let n = document.createElement(`canvas`);
  if (
    ((n.width = 100), (n.height = 96), n.setAttribute(`aria-hidden`, `true`), t)
  ) {
    let r = t[e],
      i = n.getContext(`2d`),
      a = Math.min(91 / r.width, 88 / r.height),
      o = r.width * a,
      s = r.height * a;
    i.drawImage(r, (100 - o) / 2, (96 - s) / 2, o, s);
  }
  return n;
}
var s = new Set([`ArrowLeft`, `ArrowRight`, `ArrowUp`, `ArrowDown`]),
  c = (e) => Math.min(1, Math.max(-1, e)),
  l = new Set([`Space`]),
  u = 5,
  d = 38,
  Controls = class {
    joystick;
    thumbGuide;
    grabButton;
    canAim;
    onPress;
    onRelease;
    onGesture;
    thumb = null;
    grabId = null;
    moved = { x: 0, y: 0 };
    keys = new Set();
    activeGrip = !1;
    constructor(e, t, n, r, i, a, o) {
      ((this.joystick = e),
        (this.thumbGuide = t),
        (this.grabButton = n),
        (this.canAim = r),
        (this.onPress = i),
        (this.onRelease = a),
        (this.onGesture = o),
        e.addEventListener(`pointerdown`, (n) => {
          if (this.thumb || !this.canAim() || n.button !== 0) return;
          (n.preventDefault(),
            this.onGesture(),
            (this.thumb = { id: n.pointerId, x: n.clientX, y: n.clientY }),
            e.setPointerCapture(n.pointerId),
            e.classList.add(`dragging`));
          let r = e.getBoundingClientRect();
          (t.style.setProperty(`--thumb-origin-x`, n.clientX - r.left + `px`),
            t.style.setProperty(`--thumb-origin-y`, n.clientY - r.top + `px`),
            (t.hidden = !1),
            this.updateStick());
        }),
        e.addEventListener(`pointermove`, (e) => {
          this.thumb?.id === e.pointerId && this.readPointer(e, this.thumb);
        }),
        n.addEventListener(`pointerdown`, (e) => {
          this.grabId === null &&
            this.canAim() &&
            e.button === 0 &&
            (e.preventDefault(),
            this.onGesture(),
            (this.grabId = e.pointerId),
            n.setPointerCapture(e.pointerId),
            this.syncGrip());
        }));
      for (let t of [`pointerup`, `pointercancel`, `lostpointercapture`])
        (e.addEventListener(t, (e) => {
          e.pointerId === this.thumb?.id && this.releaseThumb();
        }),
          n.addEventListener(t, (e) => {
            e.pointerId === this.grabId &&
              ((this.grabId = null), this.syncGrip());
          }));
      for (let t of [e, n])
        t.addEventListener(`contextmenu`, (e) => e.preventDefault());
      (window.addEventListener(`keydown`, (e) => {
        let t = e.code;
        if (!this.canAim() || e.altKey || e.ctrlKey || e.metaKey) return;
        let r = e.target;
        if (!(
          r instanceof HTMLElement &&
          (r.isContentEditable || r.matches(`textarea, input, select`))
        )) {
          if (s.has(t))
            (e.preventDefault(),
              e.repeat || this.onGesture(),
              this.keys.add(t),
              this.updateStick());
          else if (
            l.has(t) &&
            (!(r instanceof HTMLElement) || !r.closest(`a,button`) || r === n)
          ) {
            if ((e.preventDefault(), e.repeat || n.disabled)) return;
            (this.onGesture(), this.keys.add(t), this.syncGrip());
          }
        }
      }),
        window.addEventListener(`keyup`, (e) => {
          this.keys.delete(e.code) &&
            (e.preventDefault(), this.updateStick(), this.syncGrip());
        }));
    }
    read() {
      let e =
          Number(this.keys.has(`ArrowRight`)) -
          Number(this.keys.has(`ArrowLeft`)),
        t =
          Number(this.keys.has(`ArrowDown`)) - Number(this.keys.has(`ArrowUp`));
      return {
        x: c(this.moved.x + e),
        y: c(this.moved.y + t),
        held: this.activeGrip,
      };
    }
    clear() {
      let e = this.grabId;
      ((this.grabId = null),
        this.keys.clear(),
        this.releaseThumb(),
        e !== null &&
          this.grabButton.hasPointerCapture(e) &&
          this.grabButton.releasePointerCapture(e),
        this.syncGrip());
    }
    releaseThumb() {
      let e = this.thumb;
      ((this.thumb = null),
        (this.moved = { x: 0, y: 0 }),
        (this.thumbGuide.hidden = !0),
        this.joystick.classList.remove(`dragging`),
        e &&
          this.joystick.hasPointerCapture(e.id) &&
          this.joystick.releasePointerCapture(e.id),
        this.updateStick());
    }
    readPointer(e, t) {
      let n = e.clientX - t.x,
        r = e.clientY - t.y,
        i = Math.hypot(n, r),
        a = Math.max(0, Math.min(1, (i - u) / 33)) / (i || 1);
      ((this.moved = { x: n * a, y: r * a }), this.updateStick());
    }
    updateStick() {
      let { x: e, y: t } = this.read(),
        pose = stickPose(e, t);
      this.joystick.style.setProperty("--angle", pose.angle + "rad");
      this.joystick.style.setProperty("--length", pose.length);
      this.joystick.style.setProperty("--stick-x", pose.dx + "px");
      this.joystick.style.setProperty("--stick-y", pose.dy + "px");
      (this.thumbGuide.style.setProperty(`--thumb-x`, this.moved.x * d + `px`),
        this.thumbGuide.style.setProperty(
          `--thumb-y`,
          this.moved.y * d + `px`,
        ));
    }
    syncGrip() {
      let e = this.grabId !== null || this.keys.has(`Space`);
      e && !this.activeGrip
        ? (this.activeGrip = this.onPress())
        : !e && this.activeGrip && ((this.activeGrip = !1), this.onRelease());
    }
  };
var Xa = 7.42,
  Za = 7.15,
  chute = { left: 7.56, right: 9.82, lip: 3.73, gate: 5.35, floor: 7.06 },
  STEP = 1 / 60,
  $a = [
    [0, 0],
    [-0.39, 0.32],
    [-0.35, 0.68],
    [0.14, 0.98],
  ],
  eo = 3,
  to = -1.05,
  no = Vec2(0, -0.32),
  ro = 0.97,
  io = 6.75,
  // Jaw tip gap = 2 × (0.6 + 0.98 sin(angle) − 0.14 cos(angle)).
  ao = 0.595,
  oo = -0.46,
  so = { friction: 0.52, restitution: 0.1 },
  co = (e, t, n) => Math.max(t, Math.min(n, e));
function lo(e) {
  let t = e >>> 0;
  return () => (
    (t = (Math.imul(1664525, t) + 0x3c6ef35f) >>> 0),
    t / 4294967296
  );
}
function makePile(e) {
  let t = lo(e),
    n = [
      `moth`,
      `star`,
      `gem`,
      `beanbag`,
      `beanbag`,
      `beanbag`,
      `beanbag`,
      `beanbag`,
      `star`,
      `star`,
      `star`,
      `gem`,
      `gem`,
      `gem`,
      `moth`,
      `moth`,
    ];
  for (let e = n.length - 1; e > 0; e--) {
    let r = Math.floor(t() * (e + 1));
    [n[e], n[r]] = [n[r], n[e]];
  }
  return n.map((e, n) => {
    let r = n % 4,
      i = Math.floor(n / 4);
    return {
      kind: e,
      x: 1.09 + r * 1.82 + (t() - 0.5) * 0.11,
      y: 6.19 - i * 1.48,
      angle: (t() - 0.5) * 1.5,
    };
  });
}
function fo(e, t, n = 0, r = 0) {
  return Polygon(
    Array.from({ length: 8 }, (i, a) => {
      let o = (Math.PI * a) / 4;
      return Vec2(n + e * Math.cos(o), r + t * Math.sin(o));
    }),
  );
}
function prizeShapes(t) {
  let { width: n, height: r } = prizes[t],
    i = n / 2,
    a = r / 2;
  switch (t) {
    case `beanbag`:
      return [fo(i, a)];
    case `gem`:
      return [
        Polygon([
          Vec2(-i, -0.15 * r),
          Vec2(-i * 0.55, -a),
          Vec2(i * 0.55, -a),
          Vec2(i, -0.15 * r),
          Vec2(0, a),
        ]),
      ];
    case `moth`:
      return [
        fo(n * 0.2, a),
        fo(n * 0.21, r * 0.3, -n * 0.283, r * 0.106),
        fo(n * 0.21, r * 0.3, n * 0.283, r * 0.106),
      ];
    case `star`: {
      let e = Array.from({ length: 10 }, (e, t) => {
          let n = -Math.PI / 2 + (t * Math.PI) / 5,
            r = t % 2 ? 0.57 : 1;
          return Vec2(Math.cos(n) * i * r, Math.sin(n) * a * r);
        }),
        t = e.filter((e, t) => t % 2);
      return [
        Polygon(t),
        ...t.map((n, r) => Polygon([t[(r + 4) % 5], e[r * 2], n])),
      ];
    }
  }
}
var Machine = class {
    world = new World({ gravity: Vec2(0, 10.5) });
    trolley;
    claw;
    jaws;
    prizes;
    cableLength = ro;
    cableSlack = 0;
    impacts = 0;
    hinges;
    banked = [];
    pinch = null;
    candidateId = ``;
    candidateTicks = 0;
    assisted = !1;
    reelSpeed = 0;
    constructor(e, t = makePile(e)) {
      let n = this.world.createBody();
      (n.createFixture(Box(0.25, 5, Vec2(-0.07, 2.7), 0), so),
        n.createFixture(Box(0.25, 5, Vec2(10.07, 2.7), 0), so),
        n.createFixture(Box(5, 0.2, Vec2(5, 7.3500000000000005), 0), so));
      let r = Za - chute.lip;
      (n.createFixture(
        Box(0.105, r / 2, Vec2(chute.left, chute.lip + r / 2), 0),
        so,
      ),
        n.createFixture(
          Box(
            (10 - chute.left) / 2,
            0.16,
            Vec2((10 + chute.left) / 2, chute.floor + 0.16),
            0,
          ),
          so,
        ),
        (this.trolley = this.world.createKinematicBody(Vec2(eo, to))),
        (this.claw = this.world.createDynamicBody({
          position: Vec2(eo, -0.08000000000000007 - no.y),
          linearDamping: 1.34,
          angularDamping: 2.85,
          bullet: !0,
          allowSleep: !1,
        })),
        this.claw.createFixture(Box(0.73, 0.27, Vec2(0, -0.06), 0), {
          density: 2.4,
          friction: 0.52,
          restitution: 0.12,
          filterGroupIndex: -2,
        }));
      let i = this.makeJaw(1),
        a = this.makeJaw(-1);
      ((this.jaws = [i.body, a.body]),
        (this.hinges = [i.hinge, a.hinge]),
        (this.prizes = t.map((e, t) => this.makePrize(e, t))),
        this.world.on(`post-solve`, (e, t) => {
          (e.getFixtureA().getBody().isDynamic() ||
            e.getFixtureB().getBody().isDynamic()) &&
            (this.impacts = Math.max(this.impacts, ...t.normalImpulses));
        }));
    }
    get gripped() {
      return this.pinch?.prize ?? null;
    }
    get eyelet() {
      return this.claw.getWorldPoint(no);
    }
    get dropAligned() {
      let t = this.gripped;
      if (!t) return !1;
      let { x: n, y: r } = t.body.getPosition(),
        i = prizes[t.kind].width * 0.34;
      return r < chute.lip - 0.1 && n > chute.left + i && n < chute.right - i;
    }
    drainBanks() {
      return this.banked.splice(0);
    }
    step(e) {
      this.impacts = 0;
      let t = this.prizes.map((e) => Vec2.clone(e.body.getPosition()));
      (this.moveTrolley(e.x, e.held),
        this.reel(e.y),
        this.alignHead(),
        this.moveJaws(e.held),
        this.world.step(STEP, 10, 5),
        this.checkGrip(e.held),
        this.checkChute(t));
    }
    moveTrolley(e, t) {
      let n = this.trolley.getPosition().x,
        r = this.trolley.getLinearVelocity().x,
        i = r + co(e * (t ? 2.7 : 3.55) - r, -13 * STEP, 13 * STEP);
      this.trolley.setLinearVelocity(
        Vec2(co(i, (0.82 - n) / STEP, (8.86 - n) / STEP), 0),
      );
    }
    reel(e) {
      let t = this.cableLength;
      ((this.reelSpeed += co(e * 4.25 - this.reelSpeed, -18 * STEP, 18 * STEP)),
        (this.cableLength = co(t + this.reelSpeed * STEP, ro, io)),
        (this.reelSpeed = (this.cableLength - t) / STEP));
      let n = this.eyelet,
        r = Vec2.sub(n, this.trolley.getPosition()),
        i = r.normalize();
      if (
        ((this.cableSlack = Math.max(0, this.cableLength - i)),
        i <= this.cableLength)
      )
        return;
      let a = Vec2.sub(
          this.claw.getLinearVelocityFromWorldPoint(n),
          this.trolley.getLinearVelocity(),
        ),
        o = Vec2.dot(a, r) - (this.cableLength - t) / STEP,
        s =
          this.claw.getMass() +
          this.jaws[0].getMass() +
          this.jaws[1].getMass() +
          (this.gripped?.body.getMass() ?? 0),
        c = co(s * (615 * (i - this.cableLength) + 21 * o), 0, s * 65);
      this.claw.applyForce(Vec2.mul(-c, r), n, !0);
    }
    alignHead() {
      // Damped coupling to the cable. Keep a little give on contact.
      const eye = this.eyelet,
        trolley = this.trolley.getPosition();
      const lean = Math.atan2(
        trolley.x - eye.x,
        Math.max(1, eye.y - trolley.y),
      );
      const target = co(lean, -0.19, 0.19);
      const error = target - this.claw.getAngle();
      this.claw.setAngularVelocity(
        co(0.32 * this.claw.getAngularVelocity() + 14 * error, -5, 5),
      );
    }
    moveJaws(e) {
      (this.hinges.forEach((t, n) => {
        let r = (e ? oo : ao) * (n === 0 ? 1 : -1);
        t.setMotorSpeed(co((r - t.getJointAngle()) * 18, -8.2, 8.2));
      }),
        e ||
          (this.releasePinch(),
          (this.candidateId = ``),
          (this.candidateTicks = 0),
          (this.assisted = !1)));
    }
    checkGrip(held) {
      if (!held) return;
      if (this.pinch) {
        let { prize: e, joint: t } = this.pinch,
          n = t.getReactionForce(1 / STEP).length(),
          r = this.pinch.limit;
        ((this.pinch.overloaded = n > r ? this.pinch.overloaded + 1 : 0),
          this.pinch.overloaded >= 5 && this.releasePinch());
        return;
      }
      if (this.assisted) return;
      let t = [new Map(), new Map()];
      for (let e = this.world.getContactList(); e; e = e.getNext()) {
        if (!e.isTouching()) continue;
        let n = e.getFixtureA().getBody(),
          r = e.getFixtureB().getBody(),
          i =
            this.jaws.indexOf(n) >= 0
              ? this.jaws.indexOf(n)
              : this.jaws.indexOf(r);
        if (i < 0) continue;
        let a = n === this.jaws[i] ? r : n;
        if (!a.getUserData()) continue;
        let o = e.getWorldManifold(null)?.points[0];
        o && t[i].set(a, Vec2.clone(o));
      }
      let n = this.prizes.find(({ body: e, inChute: n }) => {
        let r = t[0].get(e),
          i = t[1].get(e);
        if (!r || !i || n) return !1;
        let a = this.claw.getLocalPoint(e.getWorldCenter()).x;
        return (
          this.claw.getLocalPoint(r).x < a - 0.015 &&
          this.claw.getLocalPoint(i).x > a + 0.015
        );
      });
      if (!n) {
        ((this.candidateId = ``), (this.candidateTicks = 0));
        return;
      }
      if (
        ((this.candidateTicks =
          this.candidateId === n.id ? this.candidateTicks + 1 : 1),
        (this.candidateId = n.id),
        this.candidateTicks < 3)
      )
        return;
      let r = t[0].get(n.body),
        i = t[1].get(n.body),
        a = Vec2((r.x + i.x) / 2, (r.y + i.y) / 2),
        o = new RevoluteJoint(
          {
            collideConnected: !0,
            enableMotor: !0,
            motorSpeed: 0,
            maxMotorTorque: 0.15,
          },
          this.claw,
          n.body,
          a,
        );
      (this.world.createJoint(o),
        (this.pinch = {
          prize: n,
          joint: o,
          overloaded: 0,
          limit: gripLimit(
            prizes[n.kind].friction,
            this.claw.getLocalPoint(n.body.getWorldCenter()).x,
            prizes[n.kind].width,
          ),
        }),
        (this.assisted = !0));
    }
    releasePinch() {
      this.pinch &&= (this.world.destroyJoint(this.pinch.joint), null);
    }
    checkChute(e) {
      for (let t = this.prizes.length - 1; t >= 0; t--) {
        let n = this.prizes[t],
          r = e[t],
          { x: i, y: a } = n.body.getPosition(),
          o = i > chute.left + 0.13 && i < chute.right,
          s = chute.lip - 0.09;
        ((!o || a < s) && (n.inChute = !1),
          o && r.y <= s && a > s && (n.inChute = !0),
          !n.inChute ||
            a < chute.gate ||
            this.gripped === n ||
            (this.banked.push({ id: n.id, kind: n.kind }),
            this.world.destroyBody(n.body),
            this.prizes.splice(t, 1)));
      }
    }
    makePrize({ kind: t, x: n, y: r, angle: i = 0 }, a) {
      let { density: o, friction: s, bounce: c } = prizes[t],
        l = this.world.createDynamicBody({
          position: Vec2(n, r),
          angle: i,
          bullet: !0,
          linearDamping: 0.1,
          angularDamping: 0.16,
        });
      for (let e of prizeShapes(t))
        l.createFixture(e, { density: o, friction: s, restitution: c });
      let u = `toy-` + a;
      return (l.setUserData(u), { id: u, body: l, kind: t, inChute: !1 });
    }
    makeJaw(e) {
      let t = this.claw.getWorldPoint(Vec2(-e * 0.6, 0.07)),
        n = this.world.createDynamicBody({
          position: t,
          bullet: !0,
          allowSleep: !1,
          angularDamping: 0.38,
        }),
        r = {
          density: 0.92,
          friction: 0.97,
          restitution: 0.04,
          filterGroupIndex: -2,
        };
      for (let t = 1; t < $a.length; t++) {
        let i = Vec2($a[t - 1][0] * e, $a[t - 1][1]),
          a = Vec2($a[t][0] * e, $a[t][1]),
          o = Vec2.sub(a, i),
          s = o.length(),
          c = Vec2.mid(i, a);
        (n.createFixture(
          Box(s / 2, t === 3 ? 0.086 : 0.104, c, Math.atan2(o.y, o.x)),
          r,
        ),
          n.createFixture(Circle(a, t === 3 ? 0.087 : 0.102), r));
      }
      let i = new RevoluteJoint(
        {
          enableMotor: !0,
          maxMotorTorque: 3.7,
          enableLimit: !0,
          lowerAngle: e === 1 ? oo : -ao,
          upperAngle: e === 1 ? ao : -oo,
        },
        this.claw,
        n,
        t,
      );
      return (
        this.world.createJoint(i),
        n.setTransform(t, ao * e),
        { body: n, hinge: i }
      );
    }
  },
  ho = -6.65,
  go = (10 - chute.left) / 2.21;
function _o(e, t, n, r, i, a, o, s, c = 0.035) {
  (e.beginPath(),
    e.roundRect(t, n, r, i, a),
    (e.fillStyle = o),
    e.fill(),
    s && ((e.lineWidth = c), (e.strokeStyle = s), e.stroke()));
}
function vo(e, t, n, r, i, a) {
  (e.beginPath(),
    e.ellipse(t, n, r, i, 0, 0, Math.PI * 2),
    (e.fillStyle = a),
    e.fill());
}
function yo(e, t, n, r, i, a, o) {
  (e.beginPath(),
    e.moveTo(t, n),
    e.lineTo(r, i),
    (e.lineWidth = o),
    (e.strokeStyle = a),
    e.stroke());
}
function bo(e, t, n, r, i) {
  (e.beginPath(),
    e.moveTo(t, n - r),
    e.quadraticCurveTo(t + r * 0.18, n - r * 0.18, t + r, n),
    e.quadraticCurveTo(t + r * 0.18, n + r * 0.18, t, n + r),
    e.quadraticCurveTo(t - r * 0.18, n + r * 0.18, t - r, n),
    e.quadraticCurveTo(t - r * 0.18, n - r * 0.18, t, n - r),
    (e.fillStyle = i),
    e.fill());
}
function xo(e, t, n, r) {
  (vo(e, t, n, r, r, `#77543d`),
    vo(e, t, n - 0.012, r * 0.78, r * 0.77, `#ffd568`),
    yo(e, t - r * 0.39, n, t + r * 0.39, n, `#d18b36`, 0.032),
    yo(e, t, n - r * 0.37, t, n + r * 0.37, `#d18b36`, 0.032));
}
function So(e, t, n, r) {
  let i = e.createLinearGradient(0, t, 0, n);
  return (r.forEach((e, t) => i.addColorStop(t / (r.length - 1), e)), i);
}
function Co(e, t, n, r) {
  (e.beginPath(),
    t.forEach(([t, n], r) => (r === 0 ? e.moveTo(t, n) : e.lineTo(t, n))),
    (e.lineWidth = r),
    (e.strokeStyle = n),
    e.stroke());
}
function wo(e) {
  (e.save(),
    e.translate(chute.left, 0),
    e.scale(go, 1),
    _o(
      e,
      0.06,
      chute.lip + 0.07,
      2.12,
      7.31 - chute.lip,
      0.2,
      So(e, chute.lip, 7.3, [`#8edfca`, `#65c4ad`]),
      `#4aa98f`,
      0.055,
    ),
    _o(
      e,
      0.3,
      chute.lip + 0.35,
      1.48,
      6.37 - chute.lip,
      0.2,
      So(e, chute.lip + 0.35, 6.72, [`#58b8a3`, `#6ac7b5`]),
      `#439c83`,
      0.043,
    ),
    e.save(),
    e.beginPath(),
    e.roundRect(0.32, chute.lip + 0.37, 1.44, 6.33 - chute.lip, 0.18),
    e.clip());
  for (let t = -5; t < 12; t++) {
    let n = 0 + t * 0.24;
    yo(e, n, 6.8, n + 1.45, chute.lip + 0.37, `#c6ffee3c`, 0.091);
  }
  (e.restore(),
    _o(
      e,
      -0.105,
      chute.lip,
      0.21,
      7.41 - chute.lip,
      0.087,
      So(e, chute.lip, 7.42, [`#a8f2cf`, `#7be1b5`, `#4ab891`]),
      `#39866c`,
      0.051,
    ),
    yo(e, -0.06, chute.lip + 0.13, -0.06, 7.27, `#deffdb`, 0.024),
    _o(
      e,
      -0.17,
      chute.lip - 0.035,
      0.37,
      0.14,
      0.055,
      `#cff8b4`,
      `#63ad78`,
      0.03,
    ),
    _o(e, 0.21, 6.57, 1.69, 0.4, 0.145, `#dcfba9`, `#4e9173`, 0.037),
    (e.font = `700 .16px "Space Mono", monospace`),
    (e.textAlign = `center`),
    (e.textBaseline = `middle`),
    (e.fillStyle = `#296652`),
    e.fillText(`DROP HERE`, 1.055, 6.77));
  for (let t of [0.75, 1.05, 1.35])
    Co(
      e,
      [
        [0 + t - 0.083, chute.lip + 0.78],
        [0 + t, chute.lip + 0.88],
        [0 + t + 0.083, chute.lip + 0.78],
      ],
      `#eeffae`,
      0.056,
    );
  e.restore();
}
function To(e) {
  [
    { x: -0.8, y: 0.35, w: 1.6, peak: 0.45 },
    { x: 1.03, y: 0.58, w: 1.63, peak: 0.76 },
    { x: 2.69, y: 2.09, w: 1.5, peak: 0.41 },
    { x: 4.1, y: 1.31, w: 1.94, peak: 0.64 },
    { x: 6.03, y: 0.95, w: 1.56, peak: 0.74 },
    { x: 7.45, y: 1.95, w: 1.27, peak: 0.3 },
    { x: 8.45, y: -0.22, w: 2.08, peak: 0.74 },
  ].forEach(({ x: t, y: n, w: r, peak: i }, a) => {
    let o = a % 2 ? `#59c7c01a` : `#45b8ae1b`;
    (_o(e, t + 0.11, n, r - 0.22, Za - n, 0.03, o),
      (e.fillStyle = o),
      e.beginPath(),
      a % 3 == 0
        ? (e.moveTo(t, n), e.quadraticCurveTo(t + r / 2, n - i * 1.8, t + r, n))
        : a % 3 == 1
          ? (e.moveTo(t, n), e.lineTo(t + r * 0.5, n - i), e.lineTo(t + r, n))
          : (e.moveTo(t, n),
            e.lineTo(t + 0.18, n - i),
            e.lineTo(t + r - 0.18, n - i),
            e.lineTo(t + r, n)),
      e.closePath(),
      e.fill());
    for (let i of [0.56, 1.4, 2.24, 3.08])
      (_o(e, t + r * 0.3, n + i, 0.2, 0.32, 0.04, `#effff42a`),
        _o(e, t + r * 0.59, n + i, 0.2, 0.32, 0.04, `#effff42a`));
  });
}
function Eo(e) {
  let t = Xa - e,
    n = document.createElement(`canvas`);
  ((n.width = 1080), (n.height = Math.round((n.width / 10) * t)));
  let r = n.getContext(`2d`),
    i = n.width / 10;
  (r.setTransform(i, 0, 0, i, 0, -e * i),
    (r.lineCap = `round`),
    (r.lineJoin = `round`),
    (r.fillStyle = So(r, e, Xa, [`#c4fff0`, `#b5fff1`, `#a4f3e1`, `#8ee5d4`])),
    r.fillRect(0, e, 10, t),
    To(r),
    r.beginPath(),
    r.moveTo(-0.2, e + 0.35),
    r.quadraticCurveTo(4.5, e + 2.03, 10.1, e + 0.62),
    (r.lineWidth = 0.044),
    (r.strokeStyle = `#5ccfc445`),
    r.stroke());
  for (let [t, n] of [0.12, 1.61, 3.05, 4.48, 5.94, 7.43, 8.91].entries()) {
    let i = e + 0.42 + 0.82 * Math.sin((n / 10) * Math.PI),
      a = e + 0.42 + 0.82 * Math.sin(((n + 1.13) / 10) * Math.PI);
    (r.beginPath(),
      r.moveTo(n, i),
      r.lineTo(n + 1.11, a),
      t % 2
        ? (r.lineTo(n + 0.94, a + 0.78), r.lineTo(n + 0.13, i + 0.7))
        : r.lineTo(n + 0.54, Math.max(i, a) + 0.75),
      r.closePath(),
      (r.fillStyle = t % 2 ? `#70dcbf52` : `#50c6c237`),
      r.fill());
  }
  let a = 83;
  for (let n = 0; n < 2500; n++) {
    a = (Math.imul(a, 1664525) + 0x3c6ef35f) >>> 0;
    let i = (a % 1e4) / 1e3;
    a = (Math.imul(a, 1664525) + 0x3c6ef35f) >>> 0;
    let o = e + (a / 4294967296) * t;
    ((r.fillStyle = n % 2 ? `#effff42c` : `#2f9f9113`),
      r.fillRect(i, o, 0.013, 0.015));
  }
  for (let [e, t, n] of [
    [0.52, -1.38, 0.14],
    [5.96, -2.3, 0.11],
    [8.15, -1.03, 0.19],
    [9.35, 0.21, 0.17],
    [1.32, 1.06, 0.12],
    [5.81, 2.52, 0.13],
    [8.86, 3.74, 0.15],
  ])
    bo(r, e, t, n, `#eefff0aa`);
  (bo(r, 8.6, e + t * 0.21, 0.17, `#eefff0c0`),
    bo(r, 2, e + t * 0.34, 0.13, `#eefff09b`));
  for (let e of [0, 1])
    (r.save(),
      e && (r.translate(10, 0), r.scale(-1, 1)),
      r.beginPath(),
      r.moveTo(-0.04, 0.21),
      r.quadraticCurveTo(0.23, 0.47, 0.23, 1.21),
      r.lineTo(0.23, 7.3),
      r.lineTo(-0.04, 7.3),
      r.closePath(),
      (r.fillStyle = `#8fe4ba`),
      r.fill(),
      (r.strokeStyle = `#6ac7a4`),
      (r.lineWidth = 0.038),
      r.stroke(),
      r.beginPath(),
      r.moveTo(-0.05, 3.67),
      r.quadraticCurveTo(0.34, 3.91, 0.34, 4.65),
      r.lineTo(0.34, 7.27),
      r.lineTo(-0.05, 7.27),
      r.closePath(),
      (r.fillStyle = `#69d4b0`),
      r.fill(),
      (r.strokeStyle = `#57c3a1`),
      r.stroke(),
      r.restore());
  return (
    wo(r),
    (r.fillStyle = So(r, Za, Xa, [`#31ae83`, `#74d497`])),
    r.fillRect(0, Za, 10, Xa - Za),
    yo(r, 0, Za + 0.055, 10, Za + 0.055, `#2c9d79`, 0.062),
    yo(r, 0, Za + 0.132, 10, Za + 0.132, `#a1e9a9`, 0.026),
    n
  );
}
var Renderer = class {
    canvas;
    ctx;
    budget = new RenderBudget();
    viewTop = ho;
    backdrop = Eo(ho);
    flash = 0;
    sprites;
    constructor(e) {
      ((this.canvas = e),
        (this.ctx = e.getContext(`2d`, { alpha: !1 })),
        new ResizeObserver(() => this.resize()).observe(e),
        this.resize());
    }
    resize() {
      let e = this.canvas.getBoundingClientRect();
      if (e.width === 0 || e.height === 0) return;
      let t = Math.min(this.budget.cap, window.devicePixelRatio || 1),
        n = Math.round(e.width * t),
        r = Math.round(e.height * t),
        i = Xa - (r / n) * 10;
      (Math.abs(i - this.viewTop) > 0.02 &&
        ((this.viewTop = i), (this.backdrop = Eo(i))),
        (this.canvas.width !== n || this.canvas.height !== r) &&
          ((this.canvas.width = n), (this.canvas.height = r)));
    }
    bursts = [];
    caught(prize) {
      const { x, y } = prize.body.getPosition();
      this.bursts.push({ x, y, age: 0, duration: 0.44, points: 0 });
    }
    bank(points) {
      this.flash = 0.62;
      this.bursts.push({
        x: (chute.left + chute.right) / 2,
        y: chute.lip,
        age: 0,
        duration: 1.15,
        points,
      });
    }
    reset() {
      this.flash = 0;
      this.bursts.length = 0;
    }
    drawFeedback(dt, reduced) {
      const ctx = this.ctx;
      for (let index = this.bursts.length - 1; index >= 0; index--) {
        const burst = this.bursts[index];
        burst.age += dt;
        const progress = burst.age / burst.duration;
        if (progress >= 1) {
          this.bursts.splice(index, 1);
          continue;
        }
        const scoring = burst.points > 0;
        ctx.save();
        ctx.translate(burst.x, burst.y);
        ctx.globalAlpha = Math.min(1, (1 - progress) * 4);
        if (!reduced) {
          const count = scoring ? 22 : 10;
          for (let j = 0; j < count; j++) {
            const angle = j * 2.4;
            const distance =
              (0.65 + progress * (scoring ? 2.3 : 1)) * (1 + 0.14 * (j % 3));
            ctx.save();
            ctx.translate(
              Math.cos(angle) * distance,
              Math.sin(angle) * distance * (scoring ? 0.65 : 1) +
                (scoring ? progress * (progress * 4 - 5) : 0),
            );
            ctx.rotate(angle + progress * 4);
            ctx.fillStyle = ["#fffef0", "#ffca35", "#ff7774", "#86ffce"][j % 4];
            ctx.strokeStyle = "#78522399";
            ctx.lineWidth = 0.024;
            ctx.beginPath();
            if (scoring && j % 2) ctx.rect(-0.055, -0.12, 0.11, 0.24);
            else
              for (let k = 0; k < 8; k++) {
                const radius = k % 2 ? 0.045 : 0.165;
                ctx.lineTo(
                  radius * Math.cos((k * Math.PI) / 4),
                  radius * Math.sin((k * Math.PI) / 4),
                );
              }
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.restore();
          }
        }
        if (scoring) {
          ctx.translate(0, -0.65 - (reduced ? 0 : progress * 1.15));
          ctx.font = '800 .84px "DM Sans", sans-serif';
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.lineJoin = "round";
          ctx.lineWidth = 0.145;
          ctx.strokeStyle = "#184337";
          ctx.fillStyle = "#ffef72";
          const label = "+" + burst.points;
          ctx.strokeText(label, 0, 0);
          ctx.fillText(label, 0, 0);
        }
        ctx.restore();
      }
    }
    render(t, n, r) {
      if (this.budget.update(n)) this.resize();
      let i = this.ctx,
        a = this.canvas.width / 10;
      (i.setTransform(a, 0, 0, a, 0, -this.viewTop * a),
        (i.lineCap = `round`),
        (i.lineJoin = `round`),
        i.drawImage(this.backdrop, 0, this.viewTop, 10, Xa - this.viewTop),
        t.gripped && this.drawDropTarget(t.dropAligned),
        this.drawCable(t));
      let o = [...t.prizes].sort(
        (e, t) => e.body.getPosition().y - t.body.getPosition().y,
      );
      for (let t of o) {
        let { x: n, y: r } = t.body.getPosition(),
          { width: a, height: o } = prizes[t.kind];
        (i.save(),
          i.translate(n, r),
          i.rotate(t.body.getAngle()),
          (i.shadowOffsetY = 2),
          (i.shadowColor = `#2a67545c`),
          this.drawPrize(t.kind, a, o),
          i.restore());
      }
      (this.drawJaws(t),
        this.drawClaw(t),
        this.drawGlass(),
        this.drawChuteFlash(n, r));
      this.drawFeedback(n, r);
    }
    drawPrize(t, n, r) {
      let i = this.ctx,
        a = this.sprites?.[t];
      a
        ? i.drawImage(a, -n / 2, -r / 2, n, r)
        : (_o(
            i,
            -n / 2,
            -r / 2,
            n,
            r,
            r * 0.42,
            prizes[t].color,
            `#624f41`,
            0.048,
          ),
          bo(i, 0, 0, r * 0.25, `#fff4cd`));
    }
    drawCable(e) {
      let t = this.ctx,
        n = e.trolley.getPosition(),
        r = e.eyelet,
        i = { x: n.x, y: this.viewTop - 0.13 },
        a = Math.min(0.46, e.cableSlack * 0.46),
        o = (i.x + r.x) / 2 + a,
        s = (i.y + r.y) / 2 + a * 0.21;
      for (let [e, n] of [
        [0.214, `#556d59`],
        [0.133, `#a59e78`],
        [0.034, `#e3d6a784`],
      ])
        (t.beginPath(),
          t.moveTo(i.x, i.y),
          t.quadraticCurveTo(o, s, r.x, r.y),
          (t.lineWidth = e),
          (t.strokeStyle = n),
          t.stroke());
      let c = Math.floor(Math.hypot(i.x - r.x, i.y - r.y) / 0.16);
      for (let e = 1; e < c; e++) {
        let n = e / c,
          a = (1 - n) ** 2,
          l = 2 * (1 - n) * n,
          u = n ** 2,
          d = a * i.x + l * o + u * r.x,
          f = a * i.y + l * s + u * r.y;
        yo(t, d - 0.051, f + 0.021, d + 0.048, f - 0.02, `#66695479`, 0.014);
      }
    }
    drawJaws(e) {
      let t = this.ctx;
      e.jaws.forEach((e, n) => {
        let { x: r, y: i } = e.getPosition(),
          a = n === 0 ? 1 : -1;
        (t.save(),
          t.translate(r, i),
          t.rotate(e.getAngle()),
          t.scale(a, 1),
          Co(t, $a, `#59483e`, 0.29),
          Co(t, $a, `#b5c5bd`, 0.223));
        let o = $a.map(([e, t]) => [e - 0.055, t - 0.014]);
        (Co(t, o, `#eff9d9`, 0.043), Co(t, [$a[2], $a[3]], `#9faea4`, 0.163));
        for (let [e, n] of [
          [-0.229, 0.754],
          [-0.111, 0.827],
          [0.01, 0.9],
        ])
          yo(t, e - 0.039, n + 0.023, e + 0.037, n - 0.039, `#d4e1ce`, 0.023);
        t.restore();
      });
    }
    drawClaw(e) {
      let t = this.ctx,
        { x: n, y: r } = e.claw.getPosition();
      (t.save(),
        t.translate(n, r),
        t.rotate(e.claw.getAngle()),
        t.scale(1.54, 1.17),
        _o(
          t,
          -0.205,
          -0.69,
          0.41,
          0.375,
          0.078,
          So(t, -0.69, -0.315, [`#8bc5c4`, `#5a9e97`, `#4e7f78`]),
          `#4e584b`,
          0.054,
        ),
        yo(t, -0.131, -0.618, -0.131, -0.405, `#d7ebcda0`, 0.034),
        _o(t, -0.426, -0.363, 0.852, 0.197, 0.088, `#f88943`, `#784c35`, 0.048),
        t.beginPath(),
        t.moveTo(-0.58, -0.24),
        t.quadraticCurveTo(-0.65, -0.21, -0.62, -0.084),
        t.lineTo(-0.48, 0.264),
        t.quadraticCurveTo(-0.45, 0.365, -0.33, 0.372),
        t.lineTo(0.34, 0.372),
        t.quadraticCurveTo(0.45, 0.365, 0.48, 0.247),
        t.lineTo(0.63, -0.091),
        t.quadraticCurveTo(0.66, -0.23, 0.54, -0.253),
        t.closePath(),
        (t.fillStyle = So(t, -0.24, 0.37, [`#ffe28a`, `#ffd15a`, `#f9b742`])),
        t.fill(),
        (t.lineWidth = 0.053),
        (t.strokeStyle = `#77543d`),
        t.stroke(),
        yo(t, -0.35, 0.28, 0.35, 0.28, `#fff29b99`, 0.026));
      for (let e of [-0.57, 0.57]) xo(t, e, 0.058, 0.145);
      for (let n of [-0.301, 0.301])
        (vo(t, n, -0.057, 0.22, 0.224, `#694a3b`),
          vo(t, n, -0.057, 0.183, 0.185, `#fff9e2`),
          e.gripped || this.flash > 0.2
            ? Co(
                t,
                [
                  [n - 0.086, -0.035],
                  [n, -0.108],
                  [n + 0.086, -0.035],
                ],
                `#533f35`,
                0.045,
              )
            : (vo(t, n + 0.022, -0.031, 0.114, 0.124, `#543c31`),
              vo(t, n - 0.011, -0.077, 0.034, 0.036, `#fff3df`)),
          vo(t, n, 0.163, 0.069, 0.026, `#fb976a`));
      (t.beginPath(),
        t.moveTo(-0.07, 0.126),
        t.quadraticCurveTo(0, 0.237, 0.07, 0.126),
        (t.lineWidth = 0.039),
        (t.strokeStyle = `#784936`),
        t.stroke(),
        t.restore());
    }
    drawGlass() {
      let e = this.ctx;
      ((e.fillStyle = `#f0fff327`),
        e.beginPath(),
        e.moveTo(7.82, -3.31),
        e.lineTo(8.6, -3.48),
        e.lineTo(5.27, 7.12),
        e.lineTo(4.79, 7.12),
        e.closePath(),
        e.fill(),
        yo(e, 0.098, -1.65, 0.098, 3.24, `#f4fff2a3`, 0.035),
        yo(e, 9.901, -1.25, 9.901, 3.24, `#f4fff2a3`, 0.035));
    }
    drawDropTarget(e) {
      let t = this.ctx,
        n = (chute.left + chute.right) / 2,
        r = chute.lip - 0.08,
        i = e ? `#fff6ad` : `#e7ffcdcb`;
      (_o(
        t,
        chute.left + 0.19,
        r - 0.83,
        chute.right - chute.left - 0.32,
        0.78,
        0.18,
        e ? `#fff59b91` : `#ebffcf38`,
        i,
        0.045,
      ),
        Co(
          t,
          [
            [n - 0.17, r - 0.58],
            [n, r - 0.4],
            [n + 0.17, r - 0.58],
          ],
          `#36795b`,
          0.065,
        ),
        e &&
          (bo(t, chute.left + 0.2, r - 0.99, 0.12, `#fff6ad`),
          bo(t, chute.right - 0.17, r - 0.94, 0.09, `#fff6ad`)));
    }
    drawChuteFlash(e, t) {
      let n = this.ctx;
      if (((this.flash = Math.max(0, this.flash - e)), this.flash && !t)) {
        let e = Math.round(this.flash * 90)
          .toString(16)
          .padStart(2, `0`);
        _o(
          n,
          chute.left + 0.21 * go,
          6.57,
          1.69 * go,
          0.4,
          0.145,
          `#fff5a8` + e,
        );
      }
    }
  },
  Oo = 160,
  ko = `claw-club.progress.v1`,
  Round = class {
    attempts = 3;
    score = 0;
    held = !1;
    finished = !1;
    discovered = new Set();
    awards = [];
    banked = new Set();
    settling = 0;
    press() {
      return this.held || this.attempts <= 0
        ? !1
        : ((this.held = !0), this.attempts--, !0);
    }
    release(e = !1) {
      return this.held
        ? ((this.held = !1),
          this.attempts === 0 && (this.settling = e ? Oo : 90),
          !0)
        : !1;
    }
    bank(t, n) {
      if (this.finished || this.attempts === 3 || this.banked.has(t)) return 0;
      let r = prizes[n].points;
      return (
        this.banked.add(t),
        this.discovered.add(n),
        this.awards.push(n),
        (this.score += r),
        r
      );
    }
    advance(e = 1) {
      return (
        this.settling !== 0 &&
        ((this.settling = Math.max(0, this.settling - e)),
        (this.finished = this.settling === 0),
        this.finished)
      );
    }
  };
function jo(e) {
  try {
    let t = JSON.parse(e?.getItem(ko) ?? `{}`);
    return {
      best: Number.isSafeInteger(t?.best) && t.best >= 0 ? t.best : 0,
      discovered: Array.isArray(t?.discovered)
        ? [...new Set(t.discovered.filter(n))]
        : [],
      muted: t?.muted === !0,
    };
  } catch {
    return { best: 0, discovered: [], muted: !1 };
  }
}
function Mo(e, t) {
  try {
    e?.setItem(ko, JSON.stringify(t));
  } catch {}
}
var Sound = class {
  context;
  motor;
  quiet = !1;
  lastImpact = 0;
  lastMotor = 0;
  set muted(e) {
    ((this.quiet = e),
      e &&
        this.context &&
        this.motor &&
        (this.motor.gain.cancelScheduledValues(this.context.currentTime),
        this.motor.gain.setValueAtTime(0, this.context.currentTime),
        (this.lastMotor = 0)));
  }
  enable() {
    if (!this.quiet && `AudioContext` in window)
      try {
        if (!this.context) {
          let e = new AudioContext(),
            t = e.createOscillator(),
            n = e.createGain();
          ((t.type = `triangle`),
            (t.frequency.value = 83),
            (n.gain.value = 0),
            t.connect(n).connect(e.destination),
            t.start(),
            (this.motor = n),
            (this.context = e));
        }
        this.context.state === `suspended` &&
          this.context.resume().catch(() => void 0);
      } catch {}
  }
  move(e, t) {
    let n = this.context;
    if (!n || !this.motor || this.quiet) return;
    let r = Math.min(0.022, Math.hypot(e, t) * 0.022);
    Math.abs(r - this.lastMotor) < 0.001 ||
      ((this.lastMotor = r),
      this.motor.gain.setTargetAtTime(r, n.currentTime, 0.065));
  }
  pinch() {
    this.note(156, 86, 0.095, 0.1, `triangle`);
  }
  release() {
    this.note(130, 181, 0.07, 0.047, `triangle`);
  }
  impact(e) {
    let t = this.context?.currentTime ?? 0;
    e < 1.65 ||
      t - this.lastImpact < 0.105 ||
      ((this.lastImpact = t),
      this.note(95, 54, 0.069, Math.min(0.09, e * 0.015), `sine`));
  }
  caught() {
    this.note(660, 880, 0.11, 0.075, "sine");
    this.note(988, 1175, 0.14, 0.065, "sine", 0.059);
  }
  score() {
    for (let [e, t] of [523.25, 659.25, 783.99].entries())
      this.note(t, t * 1.01, 0.19, 0.07, `triangle`, e * 0.069);
  }
  note(e, t, n, r, i, a = 0) {
    let o = this.context;
    if (this.quiet || !o || o.state !== `running`) return;
    let s = o.currentTime + a,
      c = o.createOscillator(),
      l = o.createGain();
    ((c.type = i),
      c.frequency.setValueAtTime(e, s),
      c.frequency.exponentialRampToValueAtTime(t, s + n),
      l.gain.setValueAtTime(1e-4, s),
      l.gain.exponentialRampToValueAtTime(r, s + 0.009),
      l.gain.exponentialRampToValueAtTime(1e-4, s + n),
      c.connect(l).connect(o.destination),
      c.start(s),
      c.stop(s + n + 0.018));
  }
};
function Q(e) {
  return document.getElementById(e);
}
var Po = Q(`playfield`),
  Fo = Q(`grab`),
  Io = Q(`attempts`),
  Lo = Q(`deck-instruction`),
  Ro = Q(`deck-action`),
  zo = Q(`deck-detail`),
  Bo = Q(`score`),
  Vo = [...Io.querySelectorAll(`i`)],
  Ho = Q(`help`),
  Uo = Q(`status`),
  Wo = Q(`replay`),
  Go = Q(`results`),
  Ko = Q(`sound`),
  renderer = new Renderer(Po),
  sound = new Sound(),
  Yo = window.matchMedia(`(prefers-reduced-motion: reduce)`),
  Xo = (() => {
    try {
      return window.localStorage;
    } catch {
      return;
    }
  })(),
  settings = jo(Xo),
  newMachine = () => new Machine(Math.floor(Math.random() * 4294967296)),
  $o = newMachine(),
  $ = new Round(),
  es = 0,
  ts = 0,
  ns = (e) => String(e).padStart(3, `0`);
function rs() {
  ((Bo.textContent = ns($.score)),
    (Q(`best`).textContent = ns(settings.best)),
    Io.setAttribute(
      `aria-label`,
      $.attempts + ($.attempts === 1 ? ` grab left` : ` grabs left`),
    ),
    Vo.forEach((e, t) => e.classList.toggle(`spent`, t >= $.attempts)),
    Fo.setAttribute(`aria-pressed`, String($.held)),
    (Fo.disabled = $.attempts === 0 && !$.held));
}
function is() {
  (Q(`prize-list`).replaceChildren(
    ...t.map((t) => {
      let n = prizes[t],
        r = document.createElement(`li`);
      ((r.className = `prize-row`), r.style.setProperty(`--prize`, n.color));
      let i = document.createElement(`span`);
      ((i.className = `prize-icon`), i.append(o(t, renderer.sprites)));
      let a = document.createElement(`span`);
      if (
        ((a.className = `prize-name`),
        (a.textContent = n.name),
        settings.discovered.includes(t))
      ) {
        let e = document.createElement(`span`);
        ((e.className = `prize-mark`),
          (e.textContent = `✓`),
          e.setAttribute(`aria-label`, `Collected`),
          a.append(e));
      }
      let s = document.createElement(`span`);
      return (
        (s.className = `prize-points`),
        (s.textContent = n.points + ` pts`),
        r.append(i, a, s),
        r
      );
    }),
  ),
    (Q(`collection`).textContent =
      settings.discovered.length + ` / ` + t.length + ` collected`));
}
function as() {
  ((sound.muted = settings.muted),
    Ko.setAttribute(`aria-pressed`, String(!settings.muted)),
    (Ko.title = settings.muted ? `Sound off` : `Sound on`));
}
function os() {
  return document.hidden || Ho.open;
}
function ss() {
  return os() || !$.press()
    ? !1
    : (rs(),
      sound.pinch(),
      (Uo.textContent =
        `Claw closed. ` +
        $.attempts +
        ($.attempts === 1 ? ` grab left.` : ` grabs left.`)),
      !0);
}
function cs() {
  $.release($o.dropAligned) &&
    (rs(), sound.release(), (Uo.textContent = `Claw opened.`));
}
var controls = new Controls(
    Q(`joystick`),
    Q(`thumb-guide`),
    Fo,
    () => !os() && !$.finished && ($.attempts > 0 || $.held),
    ss,
    cs,
    () => sound.enable(),
  ),
  us = {
    aim: [`Aim & lower`, `Then hold grab`],
    grip: [`Claw closed`, `Lift while holding`],
    carry: [`Lift & steer →`, `Keep holding grab`],
    drop: [`Release!`, `Drop here`],
    settling: [`Last drop`, `Watch the chute`],
    finished: [`Round complete`, ``],
  };
function showInstructions() {
  let e = $.finished
    ? `finished`
    : $.held
      ? $o.dropAligned
        ? `drop`
        : $o.gripped
          ? `carry`
          : `grip`
      : $.attempts === 0
        ? `settling`
        : `aim`;
  Lo.dataset.state !== e &&
    ((Lo.dataset.state = e),
    ([Ro.textContent, zo.textContent] = us[e]),
    e === `carry` &&
      (Uo.textContent = `Prize held. Keep holding and steer over the chute.`),
    e === `drop` && (Uo.textContent = `Over the chute. Release!`));
}
function fs() {
  (controls.clear(), sound.move(0, 0), (ts = 0), (es = 0));
}
(Q(`help-open`).addEventListener(`click`, () => {
  (fs(), Ho.showModal());
}),
  Q(`help-close`).addEventListener(`click`, () => Ho.close()),
  Q(`help-done`).addEventListener(`click`, () => Ho.close()),
  Ho.addEventListener(`close`, () => {
    es = performance.now();
  }),
  Ko.addEventListener(`click`, () => {
    ((settings.muted = !settings.muted),
      as(),
      settings.muted || sound.enable(),
      Mo(Xo, settings));
  }),
  window.addEventListener(`blur`, fs),
  document.addEventListener(`visibilitychange`, fs),
  Wo.addEventListener(`click`, () => {
    (fs(),
      ($ = new Round()),
      ($o = newMachine()),
      renderer.reset(),
      (Go.hidden = !0),
      rs(),
      (Uo.textContent = `New round. Three grabs left.`),
      Q(`joystick`).focus({ preventScroll: !0 }));
  }));
function ps() {
  fs();
  let t = $.score > settings.best;
  (t && (settings.best = $.score), Mo(Xo, settings), rs());
  let n = $.awards.length;
  ((Q(`result-title`).textContent = t ? `New best!` : `Round complete`),
    (Q(`result-copy`).textContent =
      n === 0
        ? `No prizes this round. Try a fresh pile!`
        : $.score + ` points from ` + n + (n === 1 ? ` prize.` : ` prizes.`)));
  let r = $.awards.reduce(
    (t, n) => (!t || prizes[n].points > prizes[t].points ? n : t),
    void 0,
  );
  (Q(`result-prize`).replaceChildren(...(r ? [o(r, renderer.sprites)] : [])),
    (Go.hidden = !1),
    Wo.focus({ preventScroll: !0 }));
}
function tick(t) {
  let n = es ? Math.max(0, Math.min((t - es) / 1e3, 0.1)) : 0;
  es = t;
  let r = os();
  if (!r && !$.finished) {
    let t = controls.read();
    for (
      sound.move(t.x, t.y), ts = Math.min(ts + n, STEP * 6);
      ts >= STEP;
      ts -= STEP
    ) {
      const previousGrip = $o.gripped;
      $o.step(t);
      sound.impact($o.impacts);
      if (!previousGrip && $o.gripped) {
        renderer.caught($o.gripped);
        sound.caught();
      }
      for (let t of $o.drainBanks()) {
        let n = $.bank(t.id, t.kind);
        n &&
          (renderer.bank(n),
          Yo.matches ||
            Bo.animate(
              [
                { transform: `scale(1)` },
                { transform: `scale(1.19)`, offset: 0.4 },
                { transform: `scale(1)` },
              ],
              { duration: 265 },
            ),
          sound.score(),
          settings.discovered.includes(t.kind) ||
            (settings.discovered.push(t.kind), Mo(Xo, settings), is()),
          rs(),
          (Uo.textContent =
            prizes[t.kind].name + ` banked. ` + n + ` points.`));
      }
      if ($.advance()) {
        ps();
        break;
      }
    }
  }
  (showInstructions(), renderer.render($o, r ? 0 : n, Yo.matches));
}
function frame(e) {
  (tick(e), requestAnimationFrame(frame));
}
(as(),
  rs(),
  is(),
  a()
    .then((e) => {
      ((renderer.sprites = e), is(), renderer.render($o, 0, Yo.matches));
    })
    .catch(() => void 0),
  renderer.render($o, 0, Yo.matches),
  requestAnimationFrame(frame),
  window.setInterval(() => {
    let e = performance.now();
    !document.hidden && e - es > 44 && tick(e);
  }, 24));
