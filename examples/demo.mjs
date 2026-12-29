import {compareVariants,formatCopy} from "../src/chords.js";
for(const v of ["original","maj9","ii9","vi","sus"]) console.log(formatCopy("C",v));
console.log(compareVariants("C","original","maj9"));
