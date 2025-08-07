"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function printStaffInfo(staff) {
    console.log(`${staff.name}(${staff.age} tuoi), Ma nhan vien:${staff.employeeld} - Phong: ${staff.department}`);
}
const member = {
    name: "Nguyen Van A",
    age: 28,
    employeeld: "EMP001",
    department: "Ke Toan",
};
printStaffInfo(member);
//# sourceMappingURL=bai5.js.map