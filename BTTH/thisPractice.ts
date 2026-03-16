class Counter {
    count: number =0;
    increment() {
        this.count++;
        console.log(`Count is now: ${this.count}`);
    }
    reset() {
        this.count = 0;
        console.log(`Count reset: ${this.count}`);
    }   
}
const count = new Counter();
count.increment(); 
count.increment();
count.reset();