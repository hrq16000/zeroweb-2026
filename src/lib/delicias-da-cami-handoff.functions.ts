import { getRequest } from "@tanstack/react-start/server";
import {createServerFn} from "@tanstack/react-start";
import type {DeliciasHandoffInput} from "./delicias-da-cami-order";
export const prepareDeliciasOrder=createServerFn({method:"POST"})
  .inputValidator((data:DeliciasHandoffInput)=>data)
  .handler(async({data})=>{
    const {buildDeliciasHandoff}=await import("./delicias-da-cami-handoff.server");
    const result=await buildDeliciasHandoff(data, new URL(getRequest().url).origin);
    const target=new URL(result.redirect);
    if(target.protocol!=="https:"||target.hostname!=="wa.me")throw new Error("Destino de atendimento inválido.");
    return {...result,redirect:target.href};
  });
