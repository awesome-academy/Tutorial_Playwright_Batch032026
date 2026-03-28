class Counter {
  // Định nghĩa thuộc tính count với giá trị mặc định là 0
  count: number = 0;

  // Method tăng giá trị
  increment(): void {
    this.count++; // 'this' trỏ tới instance đang gọi hàm này
    console.log(`Count is now: ${this.count}`);
  }

  // Method reset giá trị về 0
  reset(): void {
    this.count = 0;
    console.log("Counter reset.");
  }
}

// --- Thực thi và Quan sát ---

// Tạo 1 instance cụ thể từ khuôn mẫu Counter
const counter = new Counter();

// Gọi liên tiếp để quan sát sự thay đổi của 'this.count'
counter.increment(); // Output: Count is now: 1
counter.increment(); // Output: Count is now: 2
counter.reset();     // Output: Counter reset.