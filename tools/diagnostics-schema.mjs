import {z} from "zod";
import {diagnosticSchema,frameworkReportSchema} from "../lib/diagnostic-schema.ts";
import {readFile,writeFile,mkdir} from "node:fs/promises";
for(const [file,source] of [["1.json",diagnosticSchema],["framework-1.json",frameworkReportSchema]]){
  const output=new URL("../api/diagnostics/"+file,import.meta.url);
  const serialized=JSON.stringify({...z.toJSONSchema(source),$id:"https://github.com/DooDesch/Support/blob/main/api/diagnostics/"+file},null,2)+"\n";
  if(process.argv.includes("--check")){
    if(await readFile(output,"utf8")!==serialized){console.error("Diagnostic JSON schema "+file+" is stale. Run node --experimental-strip-types tools/diagnostics-schema.mjs");process.exitCode=1;}
  }else{await mkdir(new URL("../api/diagnostics/",import.meta.url),{recursive:true});await writeFile(output,serialized);}
}
