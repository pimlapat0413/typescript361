class Course {
  courseName: string;
  grade: number;

  constructor(courseName: string, grade: number) {
    this.courseName = courseName;
    this.grade = grade;
  }
}

class Student {
  studentID: number;
  name: string;
  courses: Course[];

  constructor(studentID: number, name: string) {
    this.studentID = studentID;
    this.name = name;
    this.courses = [];
  }

  addCourse(course: Course): void {
    this.courses.push(course);
  }

  getAverage(): number {
    if (this.courses.length === 0) return 0;
    const total = this.courses.reduce((sum, c) => sum + c.grade, 0);
    return total / this.courses.length;
  }

  printInfo(): void {
    console.log(`รหัส: ${this.studentID}, ชื่อ: ${this.name}`);
    this.courses.forEach(c => {
      console.log(`  - ${c.courseName}: เกรด ${c.grade}`);
    });
    console.log(`  เกรดเฉลี่ย: ${this.getAverage().toFixed(2)}\n`);
  }
}

// สร้างข้อมูลนักศึกษา 3 คน คนละ 4 รายวิชา
const students: Student[] = [
  new Student(101, "สมปอง"),
  new Student(102, "สมศรี"),
  new Student(103, "สมชาย")
];

students[0].addCourse(new Course("คณิตศาสตร์", 3.5));
students[0].addCourse(new Course("วิทยาศาสตร์", 4.0));
students[0].addCourse(new Course("ภาษาไทย", 3.0));
students[0].addCourse(new Course("อังกฤษ", 3.8));

students[1].addCourse(new Course("คณิตศาสตร์", 2.8));
students[1].addCourse(new Course("วิทยาศาสตร์", 3.2));
students[1].addCourse(new Course("ภาษาไทย", 3.5));
students[1].addCourse(new Course("อังกฤษ", 2.9));

students[2].addCourse(new Course("คณิตศาสตร์", 4.0));
students[2].addCourse(new Course("วิทยาศาสตร์", 3.7));
students[2].addCourse(new Course("ภาษาไทย", 3.9));
students[2].addCourse(new Course("อังกฤษ", 4.0));

// แสดงผลข้อมูลนักศึกษาทุกคน พร้อมเกรดเฉลี่ย
console.log("ข้อมูลนักศึกษาทุกคน (ก่อนเพิ่มรายวิชา):");
students.forEach(s => s.printInfo());

// เพิ่มรายวิชาและเกรด คนละ 1 รายวิชา
students[0].addCourse(new Course("ศิลปะ", 3.6));
students[1].addCourse(new Course("ศิลปะ", 3.0));
students[2].addCourse(new Course("ศิลปะ", 4.0));

// แสดงผลข้อมูลนักศึกษาทุกคน พร้อมเกรดเฉลี่ย (หลังเพิ่มรายวิชา)
console.log("ข้อมูลนักศึกษาทุกคน (หลังเพิ่มรายวิชา):");
students.forEach(s => s.printInfo());