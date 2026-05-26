import { c as createComponent } from './astro-component_Cij6TzSV.mjs';
import 'piccolore';
import { j as addAttribute, q as renderHead, s as renderSlot, t as renderTemplate, o as maybeRenderHead, p as renderComponent } from './entrypoint_DqvA5CqG.mjs';
import 'clsx';

const $$Layout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$Layout;
  const {
    title = "Cerber — placeholder title",
    description = "Cerber website — placeholder description"
  } = Astro2.props;
  return renderTemplate`<html lang="pl" data-theme="light"> <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="description"${addAttribute(description, "content")}><meta name="generator"${addAttribute(Astro2.generator, "content")}><title>${title}</title><link rel="icon" type="image/svg+xml" href="/favicon.svg">${renderHead()}</head> <body> ${renderSlot($$result, $$slots["default"])} </body></html>`;
}, "/Users/krzysztofkocot/Desktop/projects/websites/cerber-website/src/layouts/Layout.astro", void 0);

const $$Navbar = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`<!-- Navbar placeholder -->${maybeRenderHead()}<nav class="navbar bg-base-100 shadow-sm"> <div class="container mx-auto px-4"> <!-- TODO: Add Logo, links and CTA --> <span class="text-sm text-base-content/40">Navbar — TODO</span> </div> </nav>`;
}, "/Users/krzysztofkocot/Desktop/projects/websites/cerber-website/src/sections/Navbar.astro", void 0);

const $$Hero = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`<!-- Hero placeholder -->${maybeRenderHead()}<section class="hero min-h-screen bg-base-200"> <div class="hero-content text-center"> <!-- TODO: Add headline, subheadline, CTA buttons --> <span class="text-sm text-base-content/40">Hero — TODO</span> </div> </section>`;
}, "/Users/krzysztofkocot/Desktop/projects/websites/cerber-website/src/sections/Hero.astro", void 0);

const $$Problem = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`<!-- Problem placeholder -->${maybeRenderHead()}<section class="py-24 bg-base-100"> <div class="container mx-auto px-4"> <!-- TODO: Add problem statement, pain points --> <span class="text-sm text-base-content/40">Problem — TODO</span> </div> </section>`;
}, "/Users/krzysztofkocot/Desktop/projects/websites/cerber-website/src/sections/Problem.astro", void 0);

const $$Features = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`<!-- Features placeholder -->${maybeRenderHead()}<section class="py-24 bg-base-200"> <div class="container mx-auto px-4"> <!-- TODO: Add feature cards grid --> <span class="text-sm text-base-content/40">Features — TODO</span> </div> </section>`;
}, "/Users/krzysztofkocot/Desktop/projects/websites/cerber-website/src/sections/Features.astro", void 0);

const $$Comparison = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`<!-- Comparison placeholder -->${maybeRenderHead()}<section class="py-24 bg-base-100"> <div class="container mx-auto px-4"> <!-- TODO: Add comparison table --> <span class="text-sm text-base-content/40">Comparison — TODO</span> </div> </section>`;
}, "/Users/krzysztofkocot/Desktop/projects/websites/cerber-website/src/sections/Comparison.astro", void 0);

const $$Integration = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`<!-- Integration placeholder -->${maybeRenderHead()}<section class="py-24 bg-base-200"> <div class="container mx-auto px-4"> <!-- TODO: Add integration steps and code examples --> <span class="text-sm text-base-content/40">Integration — TODO</span> </div> </section>`;
}, "/Users/krzysztofkocot/Desktop/projects/websites/cerber-website/src/sections/Integration.astro", void 0);

const $$Pricing = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`<!-- Pricing placeholder -->${maybeRenderHead()}<section class="py-24 bg-base-100"> <div class="container mx-auto px-4"> <!-- TODO: Add pricing cards --> <span class="text-sm text-base-content/40">Pricing — TODO</span> </div> </section>`;
}, "/Users/krzysztofkocot/Desktop/projects/websites/cerber-website/src/sections/Pricing.astro", void 0);

const $$Faq = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`<!-- FAQ placeholder -->${maybeRenderHead()}<section class="py-24 bg-base-200"> <div class="container mx-auto px-4"> <!-- TODO: Add FAQ accordion items --> <span class="text-sm text-base-content/40">FAQ — TODO</span> </div> </section>`;
}, "/Users/krzysztofkocot/Desktop/projects/websites/cerber-website/src/sections/Faq.astro", void 0);

const $$Cta = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`<!-- CTA placeholder -->${maybeRenderHead()}<section class="py-24 bg-primary"> <div class="container mx-auto px-4 text-center"> <!-- TODO: Add CTA headline and button --> <span class="text-sm text-primary-content/40">CTA — TODO</span> </div> </section>`;
}, "/Users/krzysztofkocot/Desktop/projects/websites/cerber-website/src/sections/Cta.astro", void 0);

const $$Footer = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`<!-- Footer placeholder -->${maybeRenderHead()}<footer class="footer footer-center bg-base-300 text-base-content p-10"> <!-- TODO: Add footer columns, links and copyright --> <span class="text-sm text-base-content/40">Footer — TODO</span> </footer>`;
}, "/Users/krzysztofkocot/Desktop/projects/websites/cerber-website/src/sections/Footer.astro", void 0);

const $$Index = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Cerber", "description": "Cerber — placeholder description" }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "Navbar", $$Navbar, {})} ${maybeRenderHead()}<main> ${renderComponent($$result2, "Hero", $$Hero, {})} ${renderComponent($$result2, "Problem", $$Problem, {})} ${renderComponent($$result2, "Features", $$Features, {})} ${renderComponent($$result2, "Comparison", $$Comparison, {})} ${renderComponent($$result2, "Integration", $$Integration, {})} ${renderComponent($$result2, "Pricing", $$Pricing, {})} ${renderComponent($$result2, "Faq", $$Faq, {})} ${renderComponent($$result2, "Cta", $$Cta, {})} </main> ${renderComponent($$result2, "Footer", $$Footer, {})} ` })}`;
}, "/Users/krzysztofkocot/Desktop/projects/websites/cerber-website/src/pages/index.astro", void 0);

const $$file = "/Users/krzysztofkocot/Desktop/projects/websites/cerber-website/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
