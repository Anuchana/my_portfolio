// Static named re-exports let the bundler tree-shake the shader package down
// to just the liquid-metal shader. Loaded via dynamic import from
// `liquid-metal-button.tsx` only when a button nears the viewport.
export { liquidMetalFragmentShader, ShaderMount } from "@paper-design/shaders";
