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
  hill: {
    x: ["Distance along the ground, km", 0, 10], y: ["Height and steepness", -1.2, 1.6],
    sliders: [["h", "Height of the hill", 0.2, 1.4, 0.1, 1, ""], ["w", "Width", 0.8, 2.5, 0.1, 1.5, ""]],
    curves: [["Height", "stored", (x, p) => p.h * exp(-(((x - 5) / p.w) ** 2))], ["Steepness", "heat", (x, p) => (-2 * (x - 5) * p.h * exp(-(((x - 5) / p.w) ** 2))) / p.w ** 2]],
  },
  sphere: {
    x: ["Distance from the center", 0, 5], y: ["Electric field", 0, 1.05],
    sliders: [["a", "Radius of the ball", 0.5, 3, 0.25, 1.5, ""]],
    curves: [["Charge spread through the ball", "motion", (x, p) => (x < p.a ? x / p.a : (p.a / x) ** 2)], ["Charge only on the surface", "heat", (x, p) => (x < p.a ? 0 : (p.a / x) ** 2)]],
  },
  shapes: {
    x: ["Distance", 1, 10], y: ["Electric field, compared with distance 1", 0, 1.05],
    sliders: [["d", "Distance to read off", 1, 10, 0.5, 2, ""]],
    curves: [["Point", "motion", (x) => 1 / x ** 2], ["Long wire", "stored", (x) => 1 / x], ["Large flat sheet", "heat", () => 1]],
    readout: (p) => [["Point", f(1 / p.d ** 2, 3)], ["Wire", f(1 / p.d, 3)], ["Sheet", "1.000"]],
  },
  dipole: {
    x: ["Distance, in units of the gap between the charges", 2, 12], y: ["Field, compared with a single charge at 2", 0, 1.05],
    sliders: [["d", "Distance to read off", 2, 12, 0.5, 4, ""]],
    curves: [["Single charge", "motion", (x) => (2 / x) ** 2], ["Opposite pair", "heat", (x) => 4 * (1 / (x - 0.5) ** 2 - 1 / (x + 0.5) ** 2)]],
    readout: (p) => [["Single", f((2 / p.d) ** 2, 3)], ["Pair", f(4 * (1 / (p.d - 0.5) ** 2 - 1 / (p.d + 0.5) ** 2), 3)]],
  },
  capacitor: {
    x: ["Voltage, V", 0, 12], y: ["Stored energy, millijoules", 0, 80],
    sliders: [["c", "Capacitance", 100, 1000, 50, 500, "µF"], ["v", "Voltage to read off", 0, 12, 0.5, 6, "V"]],
    curves: [["Energy", "stored", (x, p) => 0.5 * p.c * 1e-3 * x * x]],
    readout: (p) => [["Charge", `${f(p.c * p.v * 1e-3, 1)} mC`], ["Energy", `${f(0.5 * p.c * 1e-3 * p.v ** 2, 1)} mJ`]],
  },
  align: {
    x: ["Strength of the field", 0, 10], y: ["How well the molecules line up", 0, 1.05],
    sliders: [["t", "Temperature", 0.5, 4, 0.25, 1, ""]],
    curves: [["Alignment", "motion", (x, p) => (x < 1e-6 ? 0 : 1 / Math.tanh(x / p.t) - p.t / x)]],
  },
  wire: {
    x: ["Distance from the wire, cm", 0.5, 10], y: ["Magnetic field, microtesla", 0, 200],
    sliders: [["i", "Current", 0.5, 5, 0.5, 3, "A"]],
    curves: [["Wire", "motion", (x, p) => (20 * p.i) / x], ["The Earth's field", "stored", () => 50]],
    readout: (p) => [["Beats the Earth's field out to", `${f((20 * p.i) / 50, 1)} cm`]],
  },
  generator: {
    x: ["Time, s", 0, 0.1], y: ["Voltage", -20, 20],
    sliders: [["n", "Turns of the coil each second", 10, 60, 5, 30, ""]],
    curves: [["Generator", "motion", (x, p) => 0.3 * p.n * sin(2 * PI * p.n * x)]],
    readout: (p) => [["Peak voltage", `${f(0.3 * p.n, 1)} V`]],
  },
  inductor: {
    x: ["Time, ms", 0, 20], y: ["Current, share of final value", 0, 1.05],
    sliders: [["l", "Inductance", 5, 100, 5, 30, "mH"], ["r", "Resistance", 5, 20, 1, 10, "Ω"]],
    curves: [["Current", "motion", (x, p) => 1 - exp((-x * p.r) / p.l)]],
    readout: (p) => [["Time to reach 63%", `${f(p.l / p.r, 1)} ms`]],
  },
  action: {
    x: ["Height of the path's middle, m", -5, 25], y: ["Action, J·s", -120, 200],
    sliders: [["t", "Time allowed", 1, 3, 0.25, 2, "s"]],
    // 1 kg thrown up and caught at the same height after time t, along a parabola of height x.
    curves: [["Action of that path", "motion", (x, p) => (8 * x * x) / (3 * p.t) - (2 / 3) * 9.8 * x * p.t]],
    readout: (p) => [["Lowest action at", `${f((9.8 * p.t * p.t) / 8)} m`], ["A real ball rises", `${f((9.8 * p.t * p.t) / 8)} m`]],
  },
  emwave: {
    x: ["Distance, meters", 0, 12], y: ["Field", -1.2, 1.2],
    sliders: [["m", "Frequency", 50, 200, 10, 100, "MHz"], ["t", "Time", 0, 20, 0.5, 0, "ns"]],
    curves: [["Electric", "heat", (x, p) => sin(2 * PI * ((p.m * x) / 300 - (p.m * p.t) / 1000))], ["Magnetic, scaled", "motion", (x, p) => 0.6 * sin(2 * PI * ((p.m * x) / 300 - (p.m * p.t) / 1000))]],
    readout: (p) => [["Wavelength", `${f(300 / p.m)} m`]],
  },
  impedance: {
    x: ["Frequency, Hz", 20, 2000], y: ["Resistance to the current, Ω", 0, 100],
    sliders: [["l", "Coil", 1, 20, 1, 8, "mH"], ["c", "Capacitor", 5, 100, 5, 20, "µF"]],
    curves: [["Coil", "motion", (x, p) => 2 * PI * x * p.l * 1e-3], ["Capacitor", "stored", (x, p) => 1 / (2 * PI * x * p.c * 1e-6)], ["Both in a row", "heat", (x, p) => abs(2 * PI * x * p.l * 1e-3 - 1 / (2 * PI * x * p.c * 1e-6))]],
    readout: (p) => [["They cancel at", `${f(1 / (2 * PI * sqrt(p.l * 1e-3 * p.c * 1e-6)), 0)} Hz`]],
  },
  guide: {
    x: ["Frequency, GHz", 0, 20], y: ["Speed of the signal, share of light speed", 0, 1.05],
    sliders: [["w", "Width of the pipe", 1, 6, 0.5, 3, "cm"]],
    curves: [["Signal", "motion", (x, p) => (x > 15 / p.w ? sqrt(1 - (15 / p.w / x) ** 2) : 0)]],
    readout: (p) => [["Nothing passes below", `${f(15 / p.w, 1)} GHz`]],
  },
  flatten: {
    x: ["Direction, degrees from the motion", 0, 180], y: ["Electric field, compared with a charge at rest", 0, 4],
    sliders: [["v", "Speed", 0, 0.95, 0.05, 0.8, "c"]],
    curves: [["Moving charge", "motion", (x, p) => (1 - p.v ** 2) / (1 - (p.v * sin((x * PI) / 180)) ** 2) ** 1.5]],
    readout: (p) => [["Ahead", f(1 - p.v ** 2)], ["To the side", f(1 / sqrt(1 - p.v ** 2))]],
  },
  selfenergy: {
    x: ["Radius of the ball of charge", 0.1, 3], y: ["Energy in its field", 0, 10],
    sliders: [["q", "Charge", 0.5, 2, 0.1, 1, ""]],
    curves: [["Energy", "heat", (x, p) => (0.5 * p.q ** 2) / x]],
  },
  cyclotron: {
    x: ["Magnetic field, tesla", 0.1, 2], y: ["Radius of the circle, cm", 0, 100],
    sliders: [["v", "Speed of the proton", 1, 10, 0.5, 5, "million m/s"]],
    curves: [["Proton", "motion", (x, p) => (1.0436 * p.v) / x]],
    readout: () => [["Time around in 1 tesla", "65.6 ns, at any speed"]],
  },
  skin: {
    x: ["Depth into copper, mm", 0, 20], y: ["Wave remaining", 0, 1.05],
    sliders: [["h", "Frequency", 50, 5000, 50, 50, "Hz"]],
    curves: [["Field", "motion", (x, p) => exp(-x / (66.1 / sqrt(p.h)))]],
    readout: (p) => [["Falls to a third in about", `${f(66.1 / sqrt(p.h), 1)} mm`]],
  },
  fresnel: {
    x: ["Angle of the light, degrees", 0, 90], y: ["Share reflected", 0, 1.05],
    sliders: [["n", "Refractive index", 1.1, 2.4, 0.05, 1.5, ""]],
    curves: [["Shaking level with the surface", "motion", (x, p) => {
      const a = (x * PI) / 180, c = cos(a), t = sqrt(1 - (sin(a) / p.n) ** 2);
      return ((c - p.n * t) / (c + p.n * t)) ** 2;
    }], ["The other way", "heat", (x, p) => {
      const a = (x * PI) / 180, c = cos(a), t = sqrt(1 - (sin(a) / p.n) ** 2);
      return ((p.n * c - t) / (p.n * c + t)) ** 2;
    }]],
    readout: (p) => [["No glare at", `${f((Math.atan(p.n) * 180) / PI, 0)}°`], ["Straight on", `${f(100 * ((p.n - 1) / (p.n + 1)) ** 2, 1)}% reflected`]],
  },
  curie: {
    x: ["Temperature ÷ Curie temperature", 0.02, 1.6], y: ["Magnetization", 0, 1.05],
    sliders: [["b", "Outside field", 0, 0.3, 0.02, 0, ""]],
    curves: [["Iron", "motion", (x, p) => {
      let m = 1;
      for (let i = 0; i < 300; i++) m = Math.tanh((m + p.b) / x);
      return m;
    }]],
  },
  beam: {
    x: ["Length of the shelf, m", 0.2, 2], y: ["Sag, mm", 0, 40],
    sliders: [["h", "Thickness", 10, 40, 2, 18, "mm"], ["m", "Load in the middle", 5, 50, 5, 20, "kg"]],
    // Simply supported wooden board, 25 cm wide, E = 10 GPa.
    curves: [["Sag", "motion", (x, p) => (1000 * p.m * 9.8 * x ** 3) / (48 * 1e10 * ((0.25 * (p.h / 1000) ** 3) / 12))]],
    readout: (p) => [["Sag at 1 m", `${f((1000 * p.m * 9.8) / (48 * 1e10 * ((0.25 * (p.h / 1000) ** 3) / 12)), 1)} mm`]],
  },
  bernoulli: {
    x: ["Width of the narrow part, share of the pipe", 0.4, 1], y: ["Pressure in the narrow part, kPa", 0, 105],
    sliders: [["v", "Speed in the wide part", 0.5, 2, 0.1, 1, "m/s"]],
    curves: [["Water", "motion", (x, p) => 100 - 0.5 * p.v ** 2 * (1 / x ** 4 - 1)]],
    readout: (p) => [["Speed at half width", `${f(4 * p.v, 1)} m/s`], ["Pressure there", `${f(100 - 7.5 * p.v ** 2, 1)} kPa`]],
  },
  pipe: {
    x: ["Position across the pipe, mm", -5, 5], y: ["Speed of the liquid", 0, 1.05],
    sliders: [["r", "Radius of the pipe", 1, 5, 0.25, 4, "mm"]],
    curves: [["Flow", "motion", (x, p) => (abs(x) < p.r ? (p.r ** 2 - x ** 2) / 25 : 0)]],
    readout: (p) => [["Amount delivered", `${f(100 * (p.r / 5) ** 4, 1)}% of a 5 mm pipe`]],
  },
  gravclock: {
    x: ["Height above the ground, thousand km", 0, 36], y: ["Gained each day, microseconds", 0, 60],
    sliders: [["h", "Height to read off", 0, 36, 1, 20, "thousand km"]],
    curves: [["Clock held at that height", "motion", (x) => 60.1 * (1 - 6.371 / (6.371 + x))]],
    readout: (p) => [["Gains", `${f(60.1 * (1 - 6.371 / (6.371 + p.h)), 0)} µs a day`]],
  },
} satisfies Record<string, PlotSpec>;

export type PlotId = keyof typeof PLOTS;
