// thisPractice.ts

class Counter {
  count: number = 0;

  increment(): void {
    this.count++; 
    console.log(`Count is now: ${this.count}`);
  }

  reset(): void {
    this.count = 0; 
    console.log("Counter reset");
  }
}

// Create instance 
const counter = new Counter();

// call method
counter.increment();
counter.increment();
counter.reset();