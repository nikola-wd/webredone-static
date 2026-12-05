declare module 'perlin.js' {
  interface Perlin {
    seed(value: number): void;
    simplex2(x: number, y: number): number;
    simplex3(x: number, y: number, z: number): number;
    perlin2(x: number, y: number): number;
    perlin3(x: number, y: number, z: number): number;
  }
  const noise: Perlin;
  export default noise;
}
