#!/usr/bin/env python3
"""© 2026 Robert Potau Nuñez. src/ + ../_campus -> index.html (un sol fitxer).  Us: py tools/build.py"""
import base64,pathlib
R=pathlib.Path(__file__).resolve().parent.parent; S=R/"src"; C=R.parent/"_campus"; r=lambda p:p.read_text(encoding="utf-8")
VER="v1.0.0 — 2026-12-22"
font='@font-face{font-family:Nunito;font-weight:200 900;font-display:swap;src:url(data:font/woff2;base64,'+base64.b64encode((C/"nunito-400.woff2").read_bytes()).decode()+') format("woff2")}'
js="\n".join([r(C/"avatar.js"),r(C/"campus.js"),r(S/"joc.js")])
out=r(S/"plantilla.html").replace("/*@@CSS@@*/",font+r(C/"campus.css")+r(S/"joc.css")).replace("/*@@JS@@*/",js.replace("</script","<\\/script")).replace("@@VER@@",VER)
(R/"index.html").write_text(out,encoding="utf-8",newline="\n"); print("index.html",len(out)//1024,"KB",VER)
# copia del nucli compartit dins del repositori del joc, perque es pugui recuperar sencer
(S / "campus-copia").mkdir(exist_ok=True)
for n in ("campus.js", "campus.css", "avatar.js"):
    (S / "campus-copia" / n).write_text(r(C / n), encoding="utf-8", newline="\n")
