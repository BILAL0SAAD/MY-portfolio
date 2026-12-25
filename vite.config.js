import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // Vite preloads every known chunk from index.html by default, which would
    // pull three.js down on phones that never mount a 3D scene — defeating the
    // lazy import. Keep the preload hints for everything else, drop that one.
    modulePreload: {
      resolveDependencies: (_filename, deps) =>
        deps.filter((d) => !d.includes("three-vendor")),
    },
    // three.js and its helpers are only ever reached through a lazily imported
    // scene. Pinning them to their own chunk keeps them out of the entry file,
    // so first paint doesn't wait on a renderer the page may never use.
    rollupOptions: {
      output: {
        manualChunks(id) {
          // Vite's own __vitePreload helper is a virtual module, so it fails
          // the node_modules test below and Rollup parks it in whichever manual
          // chunk it likes — it chose three-vendor, and the entry then imported
          // that 1.1 MB chunk statically just to reach a one-line helper.
          if (id.includes("vite/preload-helper")) return "react-vendor";
          if (!id.includes("node_modules")) return;
          // React must be claimed FIRST. Left unassigned, Rollup folds it into
          // whichever manual chunk reaches it first — which was three-vendor,
          // forcing the entry to import that chunk on every page load.
          if (
            /[\\/]node_modules[\\/](react|react-dom|scheduler|use-sync-external-store|react-responsive|matchmediaquery)[\\/]/.test(
              id
            )
          ) {
            return "react-vendor";
          }
          if (
            // Only packages reachable *solely* through a 3D scene. Shared
            // runtime deps (scheduler, use-sync-external-store, zustand) must
            // stay out: putting them here makes the entry chunk statically
            // import this one, and then it downloads on every device.
            /[\\/]node_modules[\\/](three|three-stdlib|@react-three|postprocessing|maath|its-fine|suspend-react|react-reconciler|camera-controls|meshline|troika|webgl-sdf-generator|bidi-js|detect-gpu|glsl-noise|n8ao|@mediapipe|@monogrid|potpack|stats\.js|tunnel-rat)[\\/]/.test(
              id
            )
          ) {
            return "three-vendor";
          }
          if (/[\\/]node_modules[\\/](gsap|@gsap)/.test(id)) return "gsap";
        },
      },
    },
    chunkSizeWarningLimit: 900,
  },
});
