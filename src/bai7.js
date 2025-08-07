"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function processInput(input) {
    if (typeof input === "string") {
        if (/^\d+$/.test(input)) {
            let num = Number(input);
            console.log(num * num);
        }
        else {
            let counnt = 0;
            for (let char of input) {
                if ((char >= 'a' && char <= 'z') || (char >= 'A' && char <= 'Z')) {
                    counnt++;
                }
            }
            console.log(`${counnt} ky tu`);
        }
    }
    if (typeof input === "number") {
        if (!Number.isInteger(input)) {
            console.log("khong phai so nguyen to");
            return;
        }
        if (input < 2) {
            console.log("khong phai so nguyen to");
            return;
        }
        for (let i = 2; i < Math.sqrt(input); i++) {
            if (input % i === 0) {
                console.log("khong phai so nguyen to");
                return;
            }
        }
        console.log("la so nguyen to");
    }
    if (typeof input === "boolean") {
        if (input) {
            console.log("Giá trị là true - tiến hành xử lý");
        }
        else {
            console.log("Giá trị là false - dừng xử lý");
        }
    }
}
processInput("123");
processInput("abc123!");
processInput(123);
processInput(true);
//# sourceMappingURL=bai7.js.map