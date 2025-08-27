interface Employee {
  id: number;
  name: string;
  position: string;
  salary: number;
}

const employees: Employee[] = [
  { id: 1, name: "สมชาย", position: "โปรแกรมเมอร์", salary: 35000 },
  { id: 2, name: "สมหญิง", position: "นักออกแบบ", salary: 32000 },
  { id: 3, name: "อนันต์", position: "ผู้จัดการ", salary: 45000 }
];

function findEmployeeByName(name: string): Employee | undefined {
  return employees.find(emp => emp.name === name);
}

// แสดงผลข้อมูลพนักงานทั้งหมด
console.log("ข้อมูลพนักงานทั้งหมด:");
employees.forEach(emp => {
  console.log(`ID: ${emp.id}, ชื่อ: ${emp.name}, ตำแหน่ง: ${emp.position}, เงินเดือน: ${emp.salary}`);
});

// แสดงผลการค้นหาพนักงาน
const searchName = "สมชาย";
const found = findEmployeeByName(searchName);
console.log(`\nผลการค้นหาพนักงานชื่อ "${searchName}":`);
if (found) {
  console.log(`ID: ${found.id}, ชื่อ: ${found.name}, ตำแหน่ง: ${found.position}, เงินเดือน: ${found.salary}`);
} else {
  console.log("ไม่พบพนักงานที่ค้นหา");
}