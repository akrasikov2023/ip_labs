function readPositiveInt(message) {
    while (true) {
        const input = prompt(message);
        if (input === null) {
            return null;
        }
        const n = Number(input);
        if (Number.isInteger(n) && n > 0) {
            return n;
        }
        alert("Введіть натуральне число!");
    }
}

function task1() {
    console.log("Завдання 1: ромб із цифр");
    const n = readPositiveInt("Завдання 1. Введіть розмір ромба n:");
    if (n === null) {
        return;
    }

    for (let i = 1; i <= 2 * n - 1; i++) {
        const row = i <= n ? i : 2 * n - i;
        let line = " ".repeat(n - row);
        for (let j = 1; j <= row; j++) {
            line += j % 10;
        }
        for (let j = row - 1; j >= 1; j--) {
            line += j % 10;
        }
        console.log(line);
    }
}

function task2() {
    console.log("Завдання 2: ряд S = 1 + 1/2 + 1/3 + ... + 1/n");
    const n = readPositiveInt("Завдання 2. Введіть n:");
    if (n === null) {
        return;
    }

    let sum = 0;
    const terms = [];
    for (let i = 1; i <= n; i++) {
        sum += 1 / i;
        terms.push(i === 1 ? "1" : "1/" + i);
    }
    console.log("Ряд: " + terms.join(" + "));
    console.log("Сума S = " + sum.toFixed(6));
}

function task3() {
    console.log("Завдання 3: гра «Вгадай число»");
    const secret = Math.floor(Math.random() * 20) + 1;
    let attempts = 0;
    let guess;

    do {
        const input = prompt("Завдання 3. Вгадайте число від 1 до 20:");
        if (input === null) {
            console.log("Гру перервано. Загадане число: " + secret);
            return;
        }
        guess = Number(input);
        if (!Number.isInteger(guess) || guess < 1 || guess > 20) {
            alert("Введіть ціле число від 1 до 20!");
            continue;
        }
        attempts++;
        if (guess < secret) {
            alert("Більше!");
        } else if (guess > secret) {
            alert("Менше!");
        }
    } while (guess !== secret);

    alert("Вітаю! Ви вгадали число " + secret + " за " + attempts + " спроб(и).");
    console.log("Число " + secret + " вгадано за " + attempts + " спроб(и).");
}

task1();
task2();
task3();
