import { describe, expect, test } from "bun:test";
import {
  compositionCoverage, nativePublicCandidates, publicIndexable, validateNewNativeComposition
} from "../../scripts/portfolio-native-composition-coverage.mjs";

import { FINGERPRINT_FIELDS } from "../../scripts/portfolio-project-uniqueness.mjs";

const native = {slug:"native-new",clientKey:"native-new",title:"Negócio",summary:"Conteúdo factual específico para a página individual, com contexto comercial verificável e descrição adequada.",status:"draft",live:true,indexable:true};
describe("cobertura do contrato de composição dos nativos", () => {
  test("draft comercial com live + indexable entra no gate, sem confundir com rascunho privado", () => {
    expect(publicIndexable(native)).toBe(true);
    expect(publicIndexable({...native,live:false})).toBe(false);
    expect(nativePublicCandidates([], [native])).toEqual(["native-new"]);
    expect(nativePublicCandidates([{...native,live:false}], [native])).toEqual(["native-new"]);
    expect(nativePublicCandidates([native], [{...native,title:"edicao existente"}])).toEqual([]);
  });
  test("não declara PASS para nativo omitido do manifesto", () => {
    const rows=compositionCoverage([], [native], {projects:{}});
    expect(rows).toEqual([{slug:"native-new",source:"native",covered:false,status:"UNCOVERED"}]);
  });
  test("permite composição própria com todos os campos, NO-BRAND e evidências reais declaradas", () => {
    const complete={...native,compositionContract:2,
      compositionFingerprint:Object.fromEntries(FINGERPRINT_FIELDS.map((field,i)=>[field,field==="contentOrder"?["orientação","consulta","prova"]:"narrativa autoral "+i])),
      contentFacts:{ownSourcedContent:true},
      perceptualReview:{noBrandTest:"PASS",comparedWith:["referencia"],screenshots:{"390":"docs/portfolio/qa/native-new/390.png","768":"docs/portfolio/qa/native-new/768.png","1440":"docs/portfolio/qa/native-new/1440.png"}}
    };
    expect(validateNewNativeComposition("native-new",[complete],{projects:{}},()=>true)).toEqual([]);
    expect(validateNewNativeComposition("native-new",[{...complete,perceptualReview:{...complete.perceptualReview,screenshots:{...complete.perceptualReview.screenshots,"768":"../../fake.png"}}}],{projects:{}},()=>true)).toContain("evidência visual versionada ausente: 768");
  });
  test("novo nativo sem fingerprint, brief ou capturas reais é bloqueado", () => {
    const errors=validateNewNativeComposition("native-new",[native],{projects:{}},()=>false);
    expect(errors).toContain("contrato de composição v2 ausente no registro nativo");
    expect(errors).toContain("brief criativo individual ausente");
    expect(errors.filter((e:string)=>e.startsWith("evidência visual versionada ausente"))).toHaveLength(3);
    expect(errors.some((e:string)=>e.includes("PROJECT_UNIQUENESS_GATE"))).toBe(true);
  });
});
