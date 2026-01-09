varying vec2 vUv;
varying float vElevation;
uniform float uColorChange;

void main() {
  vec4 c1 = vec4(1.0, 0.7686, 0.8471, 1.0);
  vec4 c2 = vec4(1.0, 0.7529, 0.8353, 1.0);

  vec4 c3 = vec4(1.0, 0.9216, 0.8588, 1.0);
  vec4 c4 = vec4(1.0, 0.9686, 0.9451, 1.0);

  float v= smoothstep(-0.14, 0.14, vElevation);
  vec4 colorred = mix(c1, c2, v);
  vec4 colorgreen = mix(c3, c4, v);

  vec4 final = mix(colorred, colorgreen, uColorChange);
  gl_FragColor = final;
}
