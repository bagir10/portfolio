/**
 * Shown before the JavaScript arrives. It copies the hero layout, so nothing jumps
 * when React takes over. Everything is inline: no request is needed to draw it.
 */
export const bootCss = `
body{margin:0;background:#050506}
.bs{position:relative;box-sizing:border-box;max-width:1440px;min-height:100svh;margin:0 auto;padding:0 20px;overflow:hidden}
.bs *{box-sizing:border-box}
.bs i{display:block;border-radius:6px;background:linear-gradient(100deg,#0d0d0f 30%,#19191c 48%,#0d0d0f 66%) 0 0/300% 100%;animation:bs 1.9s ease-in-out infinite}
.bs-top{display:flex;align-items:center;justify-content:space-between;height:64px}
.bs-top i{height:18px}
.bs .bs-face{width:min(320px,80vw);aspect-ratio:1/1;margin:12px auto 0;border-radius:46% 46% 0 0;-webkit-mask-image:linear-gradient(#000 50%,transparent 96%);mask-image:linear-gradient(#000 50%,transparent 96%)}
.bs-name{position:relative;height:52px;margin-top:-36px;width:52%}
.bs-name+.bs-name{margin-top:8px;width:96%}
.bs-line{height:18px;margin-top:22px;width:86%}
.bs-line+.bs-line{margin-top:10px;width:58%}
.bs-row{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;margin-top:28px}
.bs-row i{height:72px;border-radius:0}
@media(min-width:768px){
.bs{padding:0 48px;display:flex;flex-direction:column}
.bs-top{height:72px}
.bs .bs-face{position:absolute;top:84px;right:12%;width:min(600px,50vw);margin:0}
.bs-line{order:1;width:34%;margin-top:clamp(120px,24svh,260px);height:26px}
.bs-line+.bs-line{width:26%;margin-top:14px}
.bs-name{order:2;height:clamp(64px,9.2vw,132px);margin-top:clamp(40px,10svh,120px);width:100%}
.bs-name+.bs-name{display:none}
.bs-row{order:3;grid-template-columns:repeat(6,1fr);margin-top:32px}
}
@keyframes bs{from{background-position:120% 0}to{background-position:-60% 0}}
@media(prefers-reduced-motion:reduce){.bs i{animation:none;background:#0d0d0f}}
`

export const bootHtml = `<div class="bs" aria-hidden="true">
      <div class="bs-top"><i style="width:190px"></i><i style="width:96px"></i></div>
      <i class="bs-face"></i>
      <i class="bs-name"></i><i class="bs-name"></i>
      <i class="bs-line"></i><i class="bs-line"></i>
      <div class="bs-row"><i></i><i></i><i></i><i></i><i></i><i></i></div>
    </div>`
