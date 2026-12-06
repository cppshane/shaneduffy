#version 300 es
precision highp float;

uniform vec2 uResolution;

layout(location = 0) out vec4 outPos;
layout(location = 1) out vec4 outVel;
layout(location = 2) out vec4 outExtra;

float rand(vec2 seed) {
  return fract(sin(dot(seed.xy, vec2(12.9898, 78.233))) * 43758.5453);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution.xy;

  vec3 pos = vec3(uv.x - 0.5, -uv.y, rand(uv));
  vec3 vel = vec3(-2.0, 0.0, 0.0);
  vec4 col = vec4(1.0, 0.3, 0.1, 0.5);

  outPos = vec4(pos, 1.0);
  outVel = vec4(vel, 1.0);
  outExtra = col;
}
