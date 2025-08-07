function check(index:number|string) {
    if (typeof index === "number") {
        if (index%2===0) {
            console.log("so chan");
        }else{
            console.log("so le");
        }
    }
    if (typeof index === "string") {
        console.log(`${index.length} ky tu`)
    }
}

check("hai dung");
check(123);