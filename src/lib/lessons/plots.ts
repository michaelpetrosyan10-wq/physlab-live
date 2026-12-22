/** Live graphs for the lessons. Each is a formula, a few sliders and a readout. */
import type { ColorRole } from "@/lib/lab/modules";

type P = Record<string, number>;
export interface PlotSpec {
  x: [label: string, min: number, max: number];
  y: [label: string, min: number, max: number];
  sliders: [key: string, label: string, min: number, max: number, step: number, initial: number, unit: string][];
  curves: [name: string, color: ColorRole | "ink", f: (x: number, p: P) => number][];
  readout?: (p: P) => [label: string, value: string][];
}

const { PI, sin, cos, exp, sqrt, abs } = Math;
const f = (n: number, digits = 2) => n.toFixed(digits).replace(/^-/, "\u2212");
/** Total light from n slits, scaled so the brightest point is 1. */
export const slits = (n: number, phase: number) => (abs(sin(phase / 2)) < 1e-6 ? 1 : (sin((n * phase) / 2) / (n * sin(phase / 2))) ** 2);
export const response = (r: number, damping: number) => 1 / sqrt((1 - r * r) ** 2 + (damping * r) ** 2);

export const PLOTS = {
  spiral: {
    x: ["Time", 0, 10], y: ["Value", -3, 3],
    sliders: [["w", "Turning speed", 0.5, 5, 0.5, 2, ""], ["g", "Growth or decay", -0.5, 0.1, 0.05, -0.2, ""]],
    curves: [["Real part", "motion", (x, p) => 2 * exp(p.g * x) * cos(p.w * x)], ["Imaginary part", "stored", (x, p) => 2 * exp(p.g * x) * sin(p.w * x)]],
  },
  resonance: {
    x: ["Pushing frequency ÷ natural frequency", 0, 2.5], y: ["Size of swing", 0, 10],
    sliders: [["d", "Damping", 0.1, 1, 0.05, 0.2, ""]],
    curves: [["Swing", "motion", (x, p) => response(x, p.d)]],
    readout: (p) => [["Swing at resonance", `${f(response(1, p.d), 1)}×`], ["Swing for a slow push", "1.0×"]],
  },
  transient: {
    x: ["Time", 0, 40], y: ["Swing", -1.2, 1.2],
    sliders: [["g", "Damping", 0.05, 0.6, 0.05, 0.1, ""]],
    curves: [["Pushed from rest", "motion", (x, p) => (1 - exp(-p.g * x)) * sin(2 * x)], ["Left alone", "heat", (x, p) => exp(-p.g * x) * cos(2 * x)]],
    readout: (p) => [["Settling time", f(1 / p.g, 1)]],
  },
  superpose: {
    x: ["Time", 0, 12], y: ["Displacement", -3, 3],
    sliders: [["a", "First wave, size", 0, 1.5, 0.1, 1, ""], ["b", "Second wave, size", 0, 1.5, 0.1, 1, ""], ["s", "Shift of second wave", 0, 360, 10, 0, "°"]],
    curves: [["First", "motion", (x, p) => p.a * sin(2 * x)], ["Second", "stored", (x, p) => p.b * sin(2 * x + (p.s * PI) / 180)], ["Together", "heat", (x, p) => p.a * sin(2 * x) + p.b * sin(2 * x + (p.s * PI) / 180)]],
  },
  leasttime: {
    x: ["Where you enter the water, m along the shore", 0, 100], y: ["Total time, s", 20, 120],
    sliders: [["r", "Running speed", 2, 8, 0.5, 6, "m/s"], ["s", "Swimming speed", 0.5, 3, 0.1, 1.5, "m/s"]],
    curves: [["Time to reach the swimmer", "motion", (x, p) => sqrt(x * x + 900) / p.r + sqrt((100 - x) ** 2 + 900) / p.s]],
    readout: (p) => {
      let best = 0;
      const t = (x: number) => sqrt(x * x + 900) / p.r + sqrt((100 - x) ** 2 + 900) / p.s;
      for (let x = 0; x <= 100; x += 0.1) if (t(x) < t(best)) best = x;
      return [["Quickest entry point", `${f(best, 0)} m`], ["Quickest time", `${f(t(best), 1)} s`], ["Straight line", `${f(t(50), 1)} s`]];
    },
  },
  nearfar: {
    x: ["Distance", 1, 10], y: ["Field strength", 0, 1],
    sliders: [["a", "Share that is radiation", 0.02, 0.3, 0.02, 0.1, ""]],
    curves: [["Ordinary field, 1/r²", "stored", (x, p) => (1 - p.a) / (x * x)], ["Radiation, 1/r", "heat", (x, p) => p.a / x]],
    readout: (p) => [["Radiation wins beyond", f((1 - p.a) / p.a, 1)]],
  },
  twoslit: {
    x: ["Angle, degrees", -90, 90], y: ["Brightness", 0, 1.05],
    sliders: [["d", "Distance between sources", 0.25, 5, 0.25, 2, "wavelengths"]],
    curves: [["Two sources", "motion", (x, p) => cos(PI * p.d * sin((x * PI) / 180)) ** 2]],
  },
  grating: {
    x: ["Angle, degrees", -60, 60], y: ["Brightness", 0, 1.05],
    sliders: [["n", "Number of slits", 2, 20, 1, 2, ""], ["d", "Spacing", 1, 4, 0.25, 2, "wavelengths"]],
    curves: [["Pattern", "motion", (x, p) => slits(p.n, 2 * PI * p.d * sin((x * PI) / 180))]],
  },
  scatter: {
    x: ["Wavelength, nanometers (violet 400, red 700)", 380, 720], y: ["Light scattered", 0, 1.1],
    sliders: [["t", "Thickness of air", 0.1, 5, 0.1, 0.3, ""]],
    curves: [["Scattered sideways", "motion", (x) => (400 / x) ** 4], ["Left in the direct beam", "heat", (x, p) => exp(-p.t * (400 / x) ** 4)]],
  },
  malus: {
    x: ["Angle between the two filters, degrees", 0, 180], y: ["Light getting through", 0, 1.05],
    sliders: [["m", "Angle to read off", 0, 180, 5, 45, "°"]],
    curves: [["Two filters", "motion", (x) => cos((x * PI) / 180) ** 2]],
    readout: (p) => [["At this angle", `${f(100 * cos((p.m * PI) / 180) ** 2, 0)}%`]],
  },
  doppler: {
    x: ["Speed toward you, as a share of light speed", -0.9, 0.9], y: ["Frequency you see ÷ frequency sent", 0, 5],
    sliders: [["v", "Speed to read off", -0.9, 0.9, 0.05, 0.5, "c"]],
    curves: [["Light", "motion", (x) => sqrt((1 + x) / (1 - x))]],
    readout: (p) => [["Frequency changes by", `${f(sqrt((1 + p.v) / (1 - p.v)))}×`]],
  },
  packet: {
    x: ["Position", -10, 10], y: ["Wave", -1.1, 1.1],
    sliders: [["w", "Length of the wave train", 0.5, 6, 0.25, 2, ""]],
    curves: [["Wave", "motion", (x, p) => exp(-((x / p.w) ** 2) / 4) * cos(4 * x)]],
    readout: (p) => [["Spread in position", f(p.w)], ["Smallest spread in momentum", f(1 / (2 * p.w))], ["Product", "0.50"]],
  },
  barometer: {
    x: ["Height, km", 0, 40], y: ["Air pressure, share of sea level", 0, 1.05],
    sliders: [["t", "Temperature", 150, 400, 10, 280, "K"]],
    curves: [["Air", "motion", (x, p) => exp(-(4.8e-26 * 9.8 * x * 1000) / (1.38e-23 * p.t))]],
    readout: (p) => [["Pressure halves every", `${f((Math.LN2 * 1.38e-23 * p.t) / (4.8e-26 * 9.8) / 1000, 1)} km`]],
  },
  arrhenius: {
    x: ["Temperature, °C", 0, 100], y: ["Share able to escape, compared with 100 °C", 0, 1.05],
    sliders: [["w", "Energy needed to escape", 0.1, 1, 0.05, 0.4, "eV"]],
    curves: [["Molecules with enough energy", "heat", (x, p) => exp((-p.w / 8.617e-5) * (1 / (x + 273.15) - 1 / 373.15))]],
  },
  diffuse: {
    x: ["Position", -10, 10], y: ["Amount", 0, 1.05],
    sliders: [["t", "Time", 0.2, 20, 0.2, 0.5, ""]],
    curves: [["Ink in still water", "motion", (x, p) => exp((-x * x) / (4 * p.t * 0.5)) / sqrt(p.t / 0.2)]],
    readout: (p) => [["Typical spread", f(sqrt(2 * 0.5 * p.t))]],
  },
  carnot: {
    x: ["Hot side temperature, K", 300, 1500], y: ["Best possible efficiency", 0, 1],
    sliders: [["c", "Cold side", 200, 300, 10, 300, "K"], ["h", "Hot side to read off", 300, 1500, 50, 600, "K"]],
    curves: [["Limit", "motion", (x, p) => 1 - p.c / x]],
    readout: (p) => [["At most", `${f(100 * (1 - p.c / p.h), 0)}% becomes work`]],
  },
  travel: {
    x: ["Distance, m", 0, 10], y: ["Pressure change", -1.2, 1.2],
    sliders: [["h", "Frequency", 50, 500, 10, 170, "Hz"], ["t", "Time", 0, 30, 0.5, 0, "ms"]],
    curves: [["Sound", "motion", (x, p) => sin(2 * PI * p.h * (x / 340 - p.t / 1000))]],
    readout: (p) => [["Wavelength", `${f(340 / p.h)} m`]],
  },
  beats: {
    x: ["Time, s", 0, 2], y: ["Sound", -2.2, 2.2],
    sliders: [["a", "First note", 10, 30, 1, 20, "Hz"], ["b", "Second note", 10, 30, 1, 22, "Hz"]],
    curves: [["Both together", "motion", (x, p) => cos(2 * PI * p.a * x) + cos(2 * PI * p.b * x)]],
    readout: (p) => [["Beats", `${abs(p.a - p.b)} a second`]],
  },
  fourier: {
    x: ["Time", 0, 2], y: ["Value", -1.4, 1.4],
    sliders: [["n", "Pure tones added", 1, 25, 1, 1, ""]],
    curves: [["Goal", "stored", (x) => (x % 1 < 0.5 ? 1 : -1)], ["Sum", "motion", (x, p) => {
      let total = 0;
      for (let k = 0; k < p.n; k++) total += sin(2 * PI * (2 * k + 1) * x) / (2 * k + 1);
      return (4 / PI) * total;
    }]],
  },
  mach: {
    x: ["Speed ÷ speed of sound", 1, 5], y: ["Half-angle of the cone, degrees", 0, 95],
    sliders: [["v", "Speed to read off", 1, 5, 0.1, 2, "× sound"]],
    curves: [["Shock cone", "motion", (x) => (Math.asin(1 / x) * 180) / PI]],
    readout: (p) => [["Cone angle", `${f((Math.asin(1 / p.v) * 180) / PI, 0)}°`]],
  },
} satisfies Record<string, PlotSpec>;

export type PlotId = keyof typeof PLOTS;
