interface Person {
    name: string;
    age: number;
}

interface Employee{
    employeeld: string;
    department: string;
}

type StaffMember = Person & Employee;

function printStaffInfo(staff: StaffMember): void {
    console.log(`${staff.name}(${staff.age} tuoi), Ma nhan vien:${staff.employeeld} - Phong: ${staff.department}`);
}

const member: StaffMember={
    name:"Nguyen Van A",
    age: 28,
    employeeld: "EMP001",
    department: "Ke Toan",
}

printStaffInfo(member);