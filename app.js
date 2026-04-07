const els={inputText:document.getElementById('input-text'),outputText:document.getElementById('output-text'),cleanBtn:document.getElementById('clean-btn'),copyBtn:document.getElementById('copy-btn')};

function cleanText(text){let cleaned=text;try{const parser=new DOMParser();const doc=parser.parseFromString(`<div>${cleaned}</div>`,'text/html');cleaned=doc.body.textContent||doc.documentElement.textContent||'';}catch(err){console.warn('fallback to text');}cleaned=cleaned.replace(/\u00A0/g,' ').replace(/\s{2,}/g,' ').replace(/(\r\n|\r|\n){3,}/g,'\n\n').trim();return cleaned;}

els.cleanBtn.addEventListener('click',()=>{const input=els.inputText.value;const output=cleanText(input);els.outputText.value=output;});

els.copyBtn.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(els.outputText.value);const original=els.copyBtn.textContent;els.copyBtn.textContent='✓ Copiado';setTimeout(()=>{els.copyBtn.textContent=original;},2e3);}catch(err){alert('Error al copiar');}});