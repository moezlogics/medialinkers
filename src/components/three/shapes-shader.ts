/**
 * Basic 3D solids (sphere, cube, cone, cylinder, torus, capsule, pyramid, dome) shaded as
 * pearl / brushed silver. Each solid can slowly morph into another. Ray-marched in one small
 * fragment shader: no downloads, and it compiles in a few milliseconds.
 */

export const MAX_SHAPES = 6;
/** Shape ids used by the layouts */
export const SHAPE = { sphere: 0, cube: 1, cone: 2, cylinder: 3, torus: 4, capsule: 5, pyramid: 6, dome: 7 } as const;

export const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

export const FRAG = `
precision highp float;

uniform vec2 uRes;
uniform vec4 uS[${MAX_SHAPES * 3}];   // per shape: (x,y,z,scale) (rx,ry,rz,morph) (typeA,typeB,-,-)
uniform float uN;
uniform float uDark;
uniform float uShadow;

mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }

float sdRoundBox(vec3 p, vec3 b, float r) { vec3 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0) - r; }
float sdCylinder(vec3 p, float r, float h) { vec2 d = abs(vec2(length(p.xz), p.y)) - vec2(r, h); return min(max(d.x, d.y), 0.0) + length(max(d, 0.0)); }
float sdCone(vec3 p, float h, float r) {
  // Exact cone: base disc of radius r at y = 0, tip at y = h
  vec2 q = vec2(length(p.xz), p.y);
  vec2 k = vec2(-r, h);
  vec2 w = q - vec2(r, 0.0);
  vec2 a = w - k * clamp(dot(w, k) / dot(k, k), 0.0, 1.0);
  vec2 b = vec2(q.x - min(q.x, r), q.y);
  float s = (q.y > 0.0 && q.x * h + q.y * r < r * h) ? -1.0 : 1.0;
  return sqrt(min(dot(a, a), dot(b, b))) * s;
}
float sdPyramid(vec3 p, float h) {
  float m2 = h * h + 0.25;
  p.xz = abs(p.xz);
  p.xz = (p.z > p.x) ? p.zx : p.xz;
  p.xz -= 0.5;
  vec3 q = vec3(p.z, h * p.y - 0.5 * p.x, h * p.x + 0.5 * p.y);
  float s = max(-q.x, 0.0);
  float t = clamp((q.y - 0.5 * p.z) / (m2 + 0.25), 0.0, 1.0);
  float a = m2 * (q.x + s) * (q.x + s) + q.y * q.y;
  float b = m2 * (q.x + 0.5 * t) * (q.x + 0.5 * t) + (q.y - m2 * t) * (q.y - m2 * t);
  float d2 = min(q.y, -q.x * m2 - q.y * 0.5) > 0.0 ? 0.0 : min(a, b);
  return sqrt((d2 + q.z * q.z) / m2) * sign(max(q.z, -p.y));
}

// Solids roughly 1.5 units across, slightly rounded so the silver catches soft highlights
float solid(float type, vec3 p) {
  if (type < 0.5) return length(p) - 0.78;                                            // sphere
  if (type < 1.5) return sdRoundBox(p, vec3(0.56), 0.12);                             // cube
  if (type < 2.5) return sdCone(p + vec3(0.0, 0.7, 0.0), 1.4, 0.74) - 0.04;          // cone
  if (type < 3.5) return sdCylinder(p, 0.56, 0.6) - 0.08;                             // cylinder
  if (type < 4.5) { vec2 q = vec2(length(p.xz) - 0.56, p.y); return length(q) - 0.25; } // torus
  if (type < 5.5) { vec3 q = p; q.x -= clamp(q.x, -0.5, 0.5); return length(q) - 0.36; } // capsule
  if (type < 6.5) return sdPyramid((p + vec3(0.0, 0.6, 0.0)) / 1.4, 0.95) * 1.4 - 0.03; // pyramid
  return max(length(p + vec3(0.0, 0.3, 0.0)) - 0.86, -(p.y + 0.3)) - 0.02;              // dome
}

float sdShape(vec3 p, vec4 A, vec4 B, vec4 C) {
  vec3 q = p - A.xyz;
  q.xz = rot(B.y) * q.xz;
  q.yz = rot(B.x) * q.yz;
  q.xy = rot(B.z) * q.xy;
  q /= A.w;
  return mix(solid(C.x, q), solid(C.y, q), B.w) * A.w;
}

float map(vec3 p) {
  float d = 1e5;
  for (int i = 0; i < ${MAX_SHAPES}; i++) {
    if (float(i) >= uN) break;
    d = min(d, sdShape(p, uS[i * 3], uS[i * 3 + 1], uS[i * 3 + 2]));
  }
  return d;
}

vec3 calcNormal(vec3 p) {
  const vec2 e = vec2(0.0015, -0.0015);
  return normalize(
    e.xyy * map(p + e.xyy) + e.yyx * map(p + e.yyx) +
    e.yxy * map(p + e.yxy) + e.xxx * map(p + e.xxx));
}

// Soft studio reflections
vec3 env(vec3 r) {
  float y = r.y;
  vec3 c = mix(vec3(0.72, 0.73, 0.76), vec3(0.99, 0.99, 1.0), smoothstep(-0.3, 0.9, y));
  c = mix(c, mix(vec3(0.16, 0.16, 0.19), vec3(0.55, 0.56, 0.6), smoothstep(-0.3, 0.9, y)), uDark);
  c += 0.65 * smoothstep(0.82, 0.98, dot(r, normalize(vec3(-0.55, 0.6, 0.6))));
  c += 0.4 * smoothstep(0.88, 0.99, dot(r, normalize(vec3(0.7, -0.1, 0.7))));
  return c;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / (0.5 * uRes.y);
  float px = 2.0 / uRes.y;

  // 2D pass: skip empty pixels early and draw a soft oval floor shadow under each solid
  float near = 1e5;
  float shadow = 0.0;
  for (int i = 0; i < ${MAX_SHAPES}; i++) {
    if (float(i) >= uN) break;
    vec4 A = uS[i * 3];
    near = min(near, length(uv - A.xy) - A.w * 1.25);
    if (uShadow > 0.0) {
      vec2 q = (uv - A.xy - vec2(0.04, -0.95) * A.w) / (A.w * vec2(0.95, 0.28));
      shadow = max(shadow, uShadow * (1.0 - smoothstep(0.1, 1.0, length(q))));
    }
  }
  if (near > 0.02) {
    gl_FragColor = vec4(0.0, 0.0, 0.0, shadow);
    return;
  }

  vec3 ro = vec3(uv, 3.0);
  vec3 rd = vec3(0.0, 0.0, -1.0);
  float t = 0.0, d = 1.0, md = 1e5;
  for (int i = 0; i < 56; i++) {
    d = map(ro + rd * t);
    md = min(md, d);
    if (d < 0.001 || t > 6.0) break;
    t += d * 0.9;
  }
  float alpha = d < 0.001 ? 1.0 : 1.0 - smoothstep(0.0, px * 1.4, md);
  if (alpha <= 0.0) {
    gl_FragColor = vec4(0.0, 0.0, 0.0, shadow);
    return;
  }

  vec3 p = ro + rd * t;
  vec3 n = calcNormal(p);
  vec3 L = normalize(vec3(-0.45, 0.7, 0.6));
  float diff = clamp(dot(n, L), 0.0, 1.0);
  float wrap = clamp(dot(n, normalize(vec3(0.6, -0.3, 0.7))) * 0.5 + 0.5, 0.0, 1.0);
  vec3 base = mix(vec3(0.93, 0.935, 0.95), vec3(0.78, 0.79, 0.82), uDark);
  vec3 c = base * (0.34 + 0.52 * diff + 0.18 * wrap);         // satin body
  c = mix(c, env(reflect(rd, n)), 0.42);                      // silver reflections
  float fres = pow(1.0 - max(n.z, 0.0), 3.0);
  c += fres * 0.1;
  c *= mix(vec3(1.0), vec3(0.975, 0.985, 1.02), fres);        // faint pearl edge
  c = clamp(c, 0.0, 1.0);

  float a = alpha + shadow * (1.0 - alpha);
  gl_FragColor = vec4(c * alpha, a);
}
`;
