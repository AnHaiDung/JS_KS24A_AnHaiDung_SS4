"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function check(index) {
    if (typeof index === "number") {
        if (index % 2 === 0) {
            console.log("so chan");
        }
        else {
            console.log("so le");
        }
    }
    if (typeof index === "string") {
        console.log(`${index.length} ky tu`);
    }
}
check("hai dung");
check(123);
//# sourceMappingURL=bai4.js.map