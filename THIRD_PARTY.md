# Component and asset attribution

The interactive clothing rail is adapted from **Product Rail Gallery** by **dhxwhy**, supplied by the user from [21st.dev](https://21st.dev/?preview=%2F%40dhxwhy%2Fcomponents%2Fproduct-rail-gallery).

Source: `mern/client/src/components/ui/product-rail-gallery.tsx`.
The ten rail garments and their front/back/side images are the supplied component demonstration, presented as an interactive lookbook. They are separate from the existing purchasable product catalog. Image copies are in `assets/rail/` so the gallery does not depend on third-party image requests at runtime. Original image URLs are recorded in `assets/rail/sources.json`.

The repository's existing product and editorial images were retained. No new claims of brand affiliation, ratings, or reviews were added.

The H1CCUP wordmark was traced from the user-supplied screenshot. The winter mountain backdrop was generated for this storefront, and the garment stills are rendered from its Three.js model. The supporting [Manrope](https://github.com/google/fonts/tree/main/ofl/manrope) typeface is bundled with its [SIL Open Font License](assets/winter/manrope-OFL.txt). The bundled [Three.js](https://threejs.org/) runtime is provided under its [MIT license](assets/winter/three-LICENSE.txt).
