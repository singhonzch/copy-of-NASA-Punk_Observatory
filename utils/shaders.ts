// Common Noise Function (Simplex-like)
export const noiseChunk = `
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;
    const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i  = floor(v + dot(v, C.yyy) );
    vec3 x0 = v - i + dot(i, C.xxx) ;
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min( g.xyz, l.zxy );
    vec3 i2 = max( g.xyz, l.zxy );
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy; 
    vec3 x3 = x0 - D.yyy;      
    i = mod289(i);
    vec4 p = permute( permute( permute( 
              i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0 )) 
            + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));
    float n_ = 0.142857142857; 
    vec3  ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z); 
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_ );   
    vec4 x = x_ *ns.x + ns.yyyy;
    vec4 y = y_ *ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4( x.xy, y.xy );
    vec4 b1 = vec4( x.zw, y.zw );
    vec4 s0 = floor(b0)*2.0 + 1.0;
    vec4 s1 = floor(b1)*2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
    vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;
    vec3 p0 = vec3(a0.xy,h.x);
    vec3 p1 = vec3(a0.zw,h.y);
    vec3 p2 = vec3(a1.xy,h.z);
    vec3 p3 = vec3(a1.zw,h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
    p0 *= norm.x;
    p1 *= norm.y;
    p2 *= norm.z;
    p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1), 
                                  dot(p2,x2), dot(p3,x3) ) );
  }
`;

export const vertexShader = `
  varying vec3 vPosition;
  varying vec3 vNormal;
  varying vec2 vUv;
  void main() {
    vPosition = position;
    vNormal = normal;
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = 2.0;
  }
`;

export const terrestrialFragment = `
  uniform float uTime;
  uniform vec3 uColorA; // Deep Sea / Lowlands
  uniform vec3 uColorB; // Land / High
  uniform vec3 uColorC; // Mountains / Peaks
  uniform float uCloudCover;
  
  varying vec3 vPosition;
  
  ${noiseChunk}

  void main() {
    // Multi-fractal noise
    float n1 = snoise(vPosition * 1.5);
    float n2 = snoise(vPosition * 5.0 + uTime * 0.05) * 0.2;
    float h = n1 + n2;
    
    vec3 col = uColorA;
    if (h > 0.05) col = mix(uColorA, uColorB, 0.5); // Coast
    if (h > 0.15) col = uColorB; // Land
    if (h > 0.5) col = mix(uColorB, uColorC, (h - 0.5) * 2.0); // Mountain

    // Scanline / Radar effect
    float scan = smoothstep(0.4, 0.5, sin(vPosition.y * 40.0 + uTime * 2.0));
    col += scan * 0.05;

    // Rim lighting
    float rim = 1.0 - max(dot(normalize(cameraPosition), normalize(vPosition)), 0.0);
    col += rim * uColorC * 0.5;

    gl_FragColor = vec4(col, 1.0);
  }
`;

export const cloudFragment = `
  uniform float uTime;
  varying vec3 vPosition;
  
  ${noiseChunk}

  void main() {
    float n = snoise(vPosition * 2.5 + vec3(uTime * 0.05));
    float alpha = smoothstep(0.3, 0.6, n);
    if(alpha < 0.1) discard;
    gl_FragColor = vec4(1.0, 1.0, 1.0, alpha * 0.4);
  }
`;

export const gasGiantFragment = `
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying vec3 vPosition;
  
  ${noiseChunk}

  void main() {
    // Bands
    float bands = sin(vPosition.y * 12.0 + snoise(vPosition * 2.0) * 2.0);
    float storms = snoise(vPosition * 3.0 + vec3(uTime * 0.1));
    
    float mixFactor = smoothstep(-0.5, 0.5, bands + storms * 0.5);
    vec3 finalColor = mix(uColorA, uColorB, mixFactor);
    
    // LIDAR Scan effect
    float scan = step(0.95, fract(vPosition.x * 30.0 + uTime * 0.5));
    
    gl_FragColor = vec4(finalColor + vec3(scan * 0.1), 0.9);
  }
`;

export const starFragment = `
  uniform float uTime;
  uniform vec3 uColorA;
  varying vec3 vPosition;
  
  ${noiseChunk}

  void main() {
    float n = snoise(vPosition * 4.0 + vec3(uTime * 0.2));
    float glow = 1.0 - length(vPosition) / 2.0; 
    
    float intensity = smoothstep(0.0, 1.0, n + glow);
    vec3 hot = vec3(1.0, 1.0, 0.8);
    vec3 core = mix(uColorA, hot, intensity);
    
    gl_FragColor = vec4(core, 1.0);
  }
`;